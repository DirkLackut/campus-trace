const {randomUUID}=require('node:crypto');
const normal=s=>s.replace(/\s+/g,' ').trim();
function fuente(doc,cita){
 if(typeof cita!=='string'||!cita.trim())return null;
 const q=normal(cita);
 for(const p of doc.paginas){
  const text=normal(p.texto),at=text.indexOf(q);
  if(at>=0)return {pagina:p.pagina,texto:q};
 }
 throw Error('La cita no coincide con una fuente del documento.');
}
function validarConsulta(raw,doc,{exigirAlcance=false,idioma='es'}={}){
 if(exigirAlcance&&typeof raw.fueraDeAlcance!=='boolean')throw Error('El agente no indicó un alcance válido para la consulta.');
 if(exigirAlcance&&raw.fueraDeAlcance)return {
  fueraDeAlcance:true,
  respuesta:idioma==='en'?'I can help with the selected résumé, its evidence and criteria, or PDF and Excel features in Campus Trace. Please ask about one of those topics.':'Puedo ayudarte con el currículo seleccionado, sus evidencias y criterios, o el uso de PDF y Excel en Traza Campus. Hazme una consulta sobre alguno de esos temas.',
  fuentes:[]
 };
 if(typeof raw.respuesta!=='string'||!raw.respuesta.trim()||raw.respuesta.length>8000)throw Error('Respuesta del agente inválida.');
 if(!Array.isArray(raw.fuentes)||raw.fuentes.length>12)throw Error('Fuentes del agente inválidas.');
 return {respuesta:raw.respuesta,fuentes:raw.fuentes.map(s=>fuente(doc,s)).filter(Boolean),...(exigirAlcance?{fueraDeAlcance:false}:{})};
}
function numero(raw,min,max){
 if(raw==='')return null;
 if(typeof raw!=='string'||!/^\d+(?:[.,]\d+)?$/.test(raw))throw Error('Campo numérico del agente inválido.');
 const n=Number(raw.replace(',','.'));if(n<min||n>max)throw Error('Campo fuera de rango.');return n;
}
function validarAnalisis(raw,doc){
 const answer=validarConsulta(raw,doc);
 // Equivalencias cerradas de las claves ES/EN; cualquier otro valor se rechaza.
 const claves={acreditado:'acreditado',ambiguo:'ambiguo',ausente:'ausente',accredited:'acreditado',ambiguous:'ambiguo',absent:'ausente'};
 const nivel=Object.hasOwn(claves,raw.nivel)?claves[raw.nivel]:null;
 if(typeof raw.esCV!=='boolean'||!nivel)throw Error('Análisis del agente inválido.');
 const campos={nombre:typeof raw.nombre==='string'?raw.nombre.trim():'',promedio:numero(raw.promedio,0,100),egreso:numero(raw.egreso,2000,2100)};
 const fuentesCampos={nombre:fuente(doc,raw.fuenteNombre),promedio:fuente(doc,raw.fuentePromedio),egreso:fuente(doc,raw.fuenteEgreso)};
 const evidencia=fuente(doc,raw.cita);
 if(nivel==='ausente'?!!evidencia:!evidencia||!/\bSQL\b/i.test(evidencia.texto))throw Error('Falta cita válida para el nivel de SQL.');
 if(!raw.esCV&&(campos.nombre||campos.promedio!==null||campos.egreso!==null))throw Error('Un documento ajeno no puede aportar campos de candidato.');
 return {...answer,esCV:raw.esCV,campos,fuentesCampos,sql:{nivel,evidencia},revisionId:randomUUID()};
}
function confirmarFicha(doc,analisis,revision,id){
 if(revision.confirmado!==true)throw Error('Confirma la revisión del documento.');
 if(!analisis.esCV)throw Error('El documento no está identificado como CV.');
 const nombre=typeof revision.nombre==='string'?revision.nombre.trim():'';
 const promedio=revision.promedio,egreso=revision.egreso;
 if(!nombre||!Number.isFinite(promedio)||promedio<0||promedio>100||!Number.isInteger(egreso)||egreso<2000||egreso>2100)throw Error('Completa los campos académicos y el nombre.');
 // La corrección humana puede aportar otra cita, pero debe existir en el original.
 const src={};for(const key of ['nombre','promedio','egreso'])src[key]=fuente(doc,revision.fuentes?.[key]??analisis.fuentesCampos[key]?.texto??'');
 if(!src.nombre||!normal(src.nombre.texto).includes(normal(nombre)))throw Error('El nombre necesita una fuente del CV.');
 const m=src.promedio?.texto.match(/(?:promedio|average)\s*[:=]?\s*(\d{1,3}(?:[.,]\d+)?)\s*\/\s*100/i);
 const y=src.egreso?.texto.match(/(?:egreso|graduation)\s*[:=]?\s*(20\d{2})/i);
 if(!m||Number(m[1].replace(',','.'))!==promedio||!y||Number(y[1])!==egreso)throw Error('Cada campo necesita una fuente explícita coincidente; no se infieren valores desconocidos.');
 const motivos=[];if(promedio<80)motivos.push('promedio_insuficiente');if(egreso!==2026)motivos.push('egreso_fuera');
 const fuera=motivos.length>0;
 if(analisis.sql.nivel==='ausente')motivos.push('sql_ausente');if(analisis.sql.nivel==='ambiguo')motivos.push('sql_ambiguo');
 const estado=fuera?'fuera':analisis.sql.nivel==='acreditado'?'preseleccion':'revision';
 return {id,nombre,promedio,egreso,fuentes:src,origen:'PDF revisado · datos ficticios',resultado:{id,estado,motivos,evidencia:analisis.sql.evidencia?.texto??null}};
}
module.exports={validarAnalisis,validarConsulta,confirmarFicha};
