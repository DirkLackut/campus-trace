const {randomUUID}=require('node:crypto');
const {validarAnalisis,validarConsulta,confirmarFicha}=require('./ia-documental.cjs');
const candidates=require('./candidatos.cjs');
const {ejecutar}=require('./uipath-local.cjs');
async function body(req){
 let text='';for await(const c of req){text+=c;if(Buffer.byteLength(text)>32000)throw Error('Solicitud demasiado larga.');}
 return JSON.parse(text);
}
function servicioDocumental(runner=ejecutar){
 const docs=new Map(),jobs=new Map();let running=false;
 function registrar(doc){
  for(const [id,d]of docs)if(Date.now()-d.created>3600000)docs.delete(id);
  if(docs.size>=100)throw Error('Se alcanzó el límite local de documentos. Reinicia la sesión para cargar más.');
  const id=randomUUID();docs.set(id,{...doc,id,created:Date.now(),history:[]});return id;
 }
 function documento(input){
  if(input.documentoId){const d=docs.get(input.documentoId);if(!d)throw Error('El documento ya no está disponible. Vuelve a cargarlo.');return d;}
  const c=candidates.find(c=>c.id===input.candidatoId);if(!c)throw Error('Selecciona un expediente válido.');
  const en=input.lang==='en',key=c.id+'-'+(en?'en':'es');
  if(!docs.has(key)){const texto=(en?c.en:c).cvTexto;docs.set(key,{id:key,paginas:[{pagina:1,texto}],texto,created:Date.now(),history:[]});}
  return docs.get(key);
 }
 async function handle(req,res,url,json){
  if(!url.pathname.startsWith('/api/ia/')&&url.pathname!=='/api/documentos/confirmar')return false;
  try{
   for(const [id,d]of docs)if(Date.now()-d.created>3600000)docs.delete(id);
   for(const [id,j]of jobs)if(j.estado!=='en_curso'&&Date.now()-j.created>3600000)jobs.delete(id);
   if(req.method==='POST'&&url.pathname==='/api/ia/jobs'){
    if(running){json(res,409,{error:'Ya hay una consulta en curso. Espera su resultado.'});return true;}
    const input=await body(req);
    if(input.ficticio!==true)throw Error('Confirma que utilizas datos ficticios.');
    if(!['analizar','consultar'].includes(input.accion))throw Error('Acción no válida.');
    const doc=documento(input),pregunta=input.pregunta||'';
    if(doc.texto.trim().length<30)throw Error('El PDF requiere OCR antes del análisis.');
    if(doc.texto.length>80000)throw Error('El texto excede el límite de análisis de 80 000 caracteres.');
    if(input.accion==='consultar'&&(typeof pregunta!=='string'||!pregunta.trim()||pregunta.length>1200))throw Error('Escribe una consulta de hasta 1200 caracteres.');
    const id=randomUUID(),job={estado:'en_curso',created:Date.now()};jobs.set(id,job);running=true;
    const solicitud={accion:input.accion,idioma:input.lang==='en'?'en':'es',paginas:doc.paginas,pregunta:pregunta||(input.lang==='en'?'Analyze the full résumé and propose fields supported by quotes. Respond in English.':'Analiza el CV completo y propone campos con citas.'),historial:doc.history.slice(-6),criterios:{promedioMinimo:80,egreso:2026,habilidad:'SQL con uso personal'},fichaConfirmada:doc.ficha??null};
    Promise.resolve().then(()=>runner(solicitud)).then(raw=>{
     if(input.accion==='analizar'){doc.analisis=validarAnalisis(raw,doc);job.resultado=doc.analisis;}
     else{job.resultado=validarConsulta(raw,doc,{exigirAlcance:true,idioma:solicitud.idioma});if(!job.resultado.fueraDeAlcance){doc.history.push({rol:'usuario',texto:pregunta},{rol:'asistente',texto:job.resultado.respuesta});doc.history=doc.history.slice(-6);}}
     job.estado='completado';job.proveedor='UiPath · GPT-4.1 mini';
    }).catch(e=>{job.estado='error';job.error=e.message;}).finally(()=>{running=false;});
    json(res,202,{jobId:id});return true;
   }
   if(req.method==='GET'&&/^\/api\/ia\/jobs\/[\w-]+$/.test(url.pathname)){
    const j=jobs.get(url.pathname.split('/').pop());json(res,j?200:404,j||{error:'Consulta no encontrada.'});return true;
   }
   if(req.method==='POST'&&url.pathname==='/api/documentos/confirmar'){
    const input=await body(req),doc=docs.get(input.documentoId);
    if(!doc?.analisis||input.revisionId!==doc.analisis.revisionId)throw Error('Analiza el documento y confirma la revisión vigente.');
    doc.ficha=confirmarFicha(doc,doc.analisis,input,'PDF-'+doc.id.slice(0,8).toUpperCase());
    json(res,200,doc.ficha);return true;
   }
   json(res,405,{error:'Método no permitido.'});return true;
  }catch(e){json(res,400,{error:e.message});return true;}
 }
 return {registrar,handle,ficha:id=>docs.get(id)?.ficha};
}
module.exports={servicioDocumental};
