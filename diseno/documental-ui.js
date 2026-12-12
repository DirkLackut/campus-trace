(()=>{
 const el=id=>document.getElementById(id),t=(es,en)=>document.documentElement.lang==='en'?en:es;
 let doc=null,analysis=null,ficha=null,busy=false,version=0;
 const histories=new Map();
 const uploaded=()=>el('chatContext').value==='upload';
 const key=()=>uploaded()?'pdf:'+doc?.documentoId:'sample:'+el('candidato').value;
 function copy(){
  const labels={reviewLabel:['REVISIÓN DEL PDF','PDF REVIEW'],revisionTitle:['Del documento a la ficha.','From document to record.'],reviewDescription:['Revisa el análisis, contrasta las citas con el PDF y confirma los campos. El original se conserva durante esta sesión.','Review the analysis, compare quotes with the PDF and confirm the fields. The original stays available during this session.'],analizarPDF:['Analizar con UiPath','Analyze with UiPath'],confirmCopy:['He contrastado los campos y sus fuentes con el PDF original.','I checked the fields and their sources against the original PDF.'],confirmarPDF:['Confirmar ficha','Confirm record'],chatContextLabel:['Documento de la consulta','Query document'],contextSample:['CV completo de la muestra','Full sample résumé'],contextUpload:['PDF cargado','Uploaded PDF'],fictionCopy:['Confirmo que el documento y mis consultas contienen datos ficticios.','I confirm that the document and my questions contain fictional data.'],queryLabel:['Tu consulta sobre este expediente','Your question about this record'],enviarConsulta:['Consultar al agente','Ask the agent'],localGuidance:['Reglas y ayuda local','Rules and local guidance']};
  for(const[id,value]of Object.entries(labels))el(id).textContent=t(...value);
  const small={name:['Nombre','Name'],average:['Promedio /100','Average /100'],graduation:['Egreso','Graduation'],source:['Cita del PDF que respalda el campo','PDF quote supporting this field'],fiction:['Confirmo que este PDF contiene datos ficticios.','I confirm that this PDF contains fictional data.']};
  document.querySelectorAll('[data-copy]').forEach(n=>n.textContent=t(...small[n.dataset.copy]));
  el('consulta').placeholder=t('Por ejemplo: ¿qué evidencia falta y qué debo revisar?','For example: what evidence is missing and what should I review?');
  el('agentContext').textContent=uploaded()?(doc?.nombreArchivo||'PDF'):el('candidato').selectedOptions[0].textContent;
  el('chatAnalyze').hidden=!uploaded();el('chatAnalyze').textContent=t('Analizar este PDF','Analyze this PDF');
  el('chatExcel').hidden=uploaded()&&!ficha;
  el('chatExcel').textContent=uploaded()?t('Exportar Excel de la ficha','Export record as Excel'):t('Exportar Excel de muestra','Export sample Excel');
  el('chatExcel').href='/api/excel?lang='+document.documentElement.lang+(uploaded()&&doc?'&documento='+encodeURIComponent(doc.documentoId):'');
  el('chatExportHint').textContent=uploaded()&&!ficha?t('Analiza y confirma los campos del PDF para habilitar su Excel.','Analyze and confirm the PDF fields to enable its Excel export.'):t('La descarga se genera con los datos y el resultado mostrados.','The download uses the displayed data and result.');
  el('excelPDF').textContent=t('Descargar Excel de esta ficha','Download this record as Excel');
  if(doc)el('excelPDF').href='/api/excel?documento='+encodeURIComponent(doc.documentoId)+'&lang='+document.documentElement.lang;
  if(doc){
   el('texto').value=doc.paginas.map(p=>t('Página ','Page ')+p.pagina+'\n'+p.texto).join('\n\n');
   el('campos').textContent=t('Datos sugeridos — promedio: ','Suggested fields — average: ')+(doc.campos.promedio??t('desconocido','unknown'))+t(' · Egreso: ',' · Graduation: ')+(doc.campos.egreso??t('desconocido','unknown'));
   el('uploadStatus').textContent=doc.estado==='requiere_ocr'?t('Requiere OCR. La capa de texto es insuficiente.','OCR required. Text layer is insufficient.'):t('Texto extraído. Revisa el análisis y sus fuentes.','Text extracted. Review the analysis and its sources.');
   if(ficha)el('analisisStatus').textContent=t('Ficha confirmada. Resultado calculado con los campos revisados.','Record confirmed. Result calculated from reviewed fields.');
  }
  renderHistory();if(ficha)renderFicha();
 }
 function sources(container,items){for(const src of items){const q=document.createElement('blockquote');q.textContent=t('Página ','Page ')+src.pagina+' · '+src.texto;container.append(q);}}
 function renderHistory(){
  const log=el('chatHistory');log.replaceChildren();
  for(const msg of histories.get(key())||[]){const bubble=document.createElement('article');bubble.className='chat-message '+msg.role;const title=document.createElement('strong');title.textContent=msg.role==='user'?t('Tú','You'):'UiPath · GPT-4.1 mini';const p=document.createElement('p');p.textContent=msg.text;bubble.append(title,p);sources(bubble,msg.fuentes||[]);log.append(bubble);}
 }
 function controls(){el('analizarPDF').disabled=busy||!doc||doc.estado==='requiere_ocr';el('enviarConsulta').disabled=busy;el('confirmarPDF').disabled=busy;}
 async function query(input,status){
  if(busy)throw Error(t('Espera a que termine la consulta actual.','Wait for the current query to finish.'));
  const ticket=version;
  busy=true;controls();status.textContent=t('UiPath está procesando el documento… Puedes revisar el PDF mientras esperas.','UiPath is processing the document… You can review the PDF while waiting.');
  try{
   const r=await fetch('/api/ia/jobs',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...input,lang:document.documentElement.lang})});const j=await r.json();if(!r.ok)throw Error(j.error);
   for(let i=0;i<600;i++){
    await new Promise(r=>setTimeout(r,1000));const response=await fetch('/api/ia/jobs/'+j.jobId);const job=await response.json();if(!response.ok)throw Error(job.error);
    if(job.estado==='error')throw Error(job.error);
    if(job.estado==='completado'){if(ticket===version)status.textContent=t('Respuesta recibida de UiPath.','Response received from UiPath.');return job.resultado;}
   }
   throw Error(t('La consulta sigue pendiente. Revisa la instancia en UiPath antes de reenviar.','The query is still pending. Check the UiPath instance before resubmitting.'));
  }finally{busy=false;controls();}
 }
 el('analizarPDF').onclick=async()=>{
  const current=version;
  if(!el('pdfFicticio').checked){el('analisisStatus').textContent=t('Confirma que el PDF es ficticio.','Confirm that the PDF is fictional.');el('pdfFicticio').focus();return;}
  el('revisionForm').hidden=true;el('fichaPDF').hidden=true;el('excelPDF').hidden=true;analysis=null;ficha=null;
  try{
   const result=await query({accion:'analizar',documentoId:doc.documentoId,ficticio:true},el('analisisStatus'));if(current!==version)return;
   analysis=result;el('analisisResumen').replaceChildren();const p=document.createElement('p');p.textContent=result.respuesta;el('analisisResumen').append(p);sources(el('analisisResumen'),result.fuentes);
   if(!result.esCV){el('analisisStatus').textContent=t('El archivo no se identificó como un CV. No se creará una ficha.','The file was not identified as a résumé. No record will be created.');return;}
   for(const [field,suffix]of [['nombre','Nombre'],['promedio','Promedio'],['egreso','Egreso']]){el('rev'+suffix).value=result.campos[field]??'';el('src'+suffix).value=result.fuentesCampos[field]?.texto||'';}
   el('confirmacion').checked=false;el('revisionForm').hidden=false;
  }catch(e){if(current===version)el('analisisStatus').textContent=t('No se pudo completar el análisis: ','Analysis could not be completed: ')+e.message;}
 };
 el('revisionForm').onsubmit=async e=>{
  e.preventDefault();if(!doc||!analysis)return;
  const current=version;
  try{const r=await fetch('/api/documentos/confirmar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({documentoId:doc.documentoId,revisionId:analysis.revisionId,nombre:el('revNombre').value,promedio:Number(el('revPromedio').value),egreso:Number(el('revEgreso').value),confirmado:el('confirmacion').checked,fuentes:{nombre:el('srcNombre').value,promedio:el('srcPromedio').value,egreso:el('srcEgreso').value}})});const data=await r.json();if(current!==version)return;if(!r.ok)throw Error(data.error);ficha=data;renderFicha();el('fichaPDF').hidden=false;el('excelPDF').hidden=false;copy();el('analisisStatus').textContent=t('Ficha confirmada. Resultado calculado con los campos revisados.','Record confirmed. Result calculated from reviewed fields.');}
  catch(e){if(current===version)el('analisisStatus').textContent=e.message;}
 };
 function renderFicha(){
  const article=el('fichaPDF');article.replaceChildren();const label=document.createElement('p');label.className='eyebrow';label.textContent=ficha.id+' · '+t('CV FICTICIO NORMALIZADO','NORMALIZED FICTIONAL RÉSUMÉ');const h=document.createElement('h2');h.textContent=ficha.nombre;const data=document.createElement('p');data.textContent=t('Promedio: ','Average: ')+ficha.promedio+'/100 · '+t('Egreso: ','Graduation: ')+ficha.egreso;const result=document.createElement('h3');result.textContent=({preseleccion:t('Preselección','Shortlisted'),revision:t('Revisión humana','Human review'),fuera:t('Fuera de criterio','Outside criteria')})[ficha.resultado.estado];article.append(label,h,data,result);
  const reasons=document.createElement('p');reasons.textContent=ficha.resultado.motivos.map(k=>t(...motivoTexto[k])).join(' ');article.append(reasons);sources(article,Object.values(ficha.fuentes));if(analysis?.sql.evidencia)sources(article,[analysis.sql.evidencia]);
 }
 el('chatForm').onsubmit=async e=>{
  e.preventDefault();if(busy)return;
  if(!el('datosFicticios').checked){el('chatStatus').textContent=t('Confirma el uso de datos ficticios.','Confirm the use of fictional data.');el('datosFicticios').focus();return;}
  const current=version,k=key(),pregunta=el('consulta').value.trim();if(!pregunta)return;
  const history=histories.get(k)||[];history.push({role:'user',text:pregunta});histories.set(k,history);renderHistory();el('consulta').value='';
  try{const result=await query({accion:'consultar',...(uploaded()?{documentoId:doc.documentoId}:{candidatoId:el('candidato').value}),pregunta,ficticio:true},el('chatStatus'));history.push({role:'assistant',text:result.respuesta,fuentes:result.fuentes});if(current===version)renderHistory();}
  catch(e){if(current===version)el('chatStatus').textContent=t('La consulta falló: ','Query failed: ')+e.message;}
 };
 el('chatAnalyze').onclick=()=>{el('revisionPDF').scrollIntoView({block:'start'});el('pdfFicticio').focus();};
 window.addEventListener('campus:pdf-reset',()=>{version++;doc=null;analysis=null;ficha=null;el('revisionPDF').hidden=true;el('contextUpload').disabled=true;el('chatContext').value='sample';el('analisisResumen').replaceChildren();copy();});
 window.addEventListener('campus:pdf',e=>{version++;doc=e.detail;el('revisionPDF').hidden=false;el('revisionForm').hidden=true;el('fichaPDF').hidden=true;el('excelPDF').hidden=true;el('analisisStatus').textContent='';el('contextUpload').disabled=false;el('chatContext').value='upload';el('pdfFicticio').checked=false;el('datosFicticios').checked=false;controls();copy();});
 window.addEventListener('campus:candidato',()=>{version++;el('chatContext').value='sample';copy();});
 window.addEventListener('campus:idioma',copy);
 el('chatContext').onchange=()=>{version++;copy();};
 copy();controls();
})();
