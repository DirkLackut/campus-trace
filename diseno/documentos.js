const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
let en=params.get("lang")==="en",objectUrl;
const t=(es,eng)=>en?eng:es;
const selected=params.get("id");
$("candidato").innerHTML=muestraCampus.map(c=>'<option value="'+c.id+'">'+c.id+' · '+c.nombre+'</option>').join("");
if(muestraCampus.some(c=>c.id===selected))$("candidato").value=selected;
function candidate(){return muestraCampus.find(c=>c.id===$("candidato").value);}
function draw(){
 const c=candidate(),v=en?c.en:c;
 document.documentElement.lang=en?"en":"es";
 $("curriculo").lang=en?"en":"es";
 $("marca").src="estudio/marca/"+(en?"en":"es")+"-principal.svg";
 $("marca").alt=t("Traza Campus","Campus Trace");
 $("inicio").href="inicio.html?lang="+(en?"en":"es");
 $("mesa").href="recorrido.html?lang="+(en?"en":"es");
 $("mesa").textContent=t("Mesa","Workspace");
 $("idioma").innerHTML=en?"ES / <strong>EN</strong>":"<strong>ES</strong> / EN";
 $("idioma").ariaLabel=t("Cambiar a inglés","Switch to Spanish");
 const copy={
  subtitulo:["PR-01 · DOCUMENTOS DE MUESTRA","PR-01 · SAMPLE DOCUMENTS"],
  titulo:["Conoce cada expediente.","Read the whole record."],
  excel:["Descargar Excel de muestra","Download sample Excel"],
  labelCV:["Currículo ficticio","Fictional résumé"],imprimir:["Imprimir / Guardar PDF","Print / Save PDF"],
  uploadTitle:["Cargar un CV ficticio","Upload a fictional résumé"],limits:["PDF con texto · Máx. 10 MB / 20 páginas. Extrae el texto, solicita el análisis de UiPath y revisa las fuentes antes de confirmar una ficha. Los PDF escaneados requieren OCR. Usa datos ficticios.","Text PDF · Up to 10 MB / 20 pages. Extract the text, request UiPath analysis and review sources before confirming a record. Scanned PDFs require OCR. Use fictional data."],
  textLabel:["Texto extraído por página","Extracted page text"],original:["Abrir PDF original","Open original PDF"],
  helpLabel:["ASISTENTE DEL EXPEDIENTE","RECORD ASSISTANT"],helpTitle:["Entiende la evidencia y el siguiente paso.","Understand the evidence and next step."],
  helpMode:["Consulta al agente con el CV completo y los criterios de la muestra. Cada consulta usa tu sesión de UiPath y puede tardar hasta varios minutos.","Ask the agent using the full résumé and sample criteria. Each query uses your UiPath session and may take several minutes."],
  explicar:["Explicar este expediente","Explain this record"],ayuda:["Cómo revisar un PDF","How to review a PDF"]
 };
 for(const [id,labels] of Object.entries(copy))$(id).textContent=t(...labels);
 $("excel").href="/api/excel?lang="+(en?"en":"es");
 $("curriculo").innerHTML='<p class="eyebrow">'+c.id+' · '+t("CURRÍCULO FICTICIO · ORIGINAL EN ESPAÑOL","FICTIONAL RÉSUMÉ · ENGLISH TRANSLATION")+'</p><h2>'+c.nombre+'</h2><p>'+v.carrera+'</p><p class="contact">'+c.correo+' · '+v.universidad+'</p><h3>'+t("Perfil profesional","Professional profile")+'</h3><p>'+v.perfil+'</p><h3>'+t("Formación académica","Education")+'</h3><p>'+v.carrera+'</p><p>'+t("Promedio: ","Average: ")+c.promedio+'/100 · '+t("Egreso: ","Graduation: ")+c.egreso+'</p><h3>'+t("Experiencia","Experience")+'</h3><p><strong>'+v.puesto+'</strong> · '+v.periodo+'</p><p>'+v.experiencia+'</p><h3>'+t("Proyecto destacado","Featured project")+'</h3><p><strong>'+v.proyecto+'</strong></p><blockquote>'+v.resumen+'</blockquote><p>'+v.logro+'</p><h3>'+t("Habilidades","Skills")+'</h3><p>'+v.habilidades+'</p><h3>'+t("Formación complementaria","Additional training")+'</h3><p>'+v.cursos.join(' · ')+'</p><h3>'+t("Idiomas","Languages")+'</h3><p>'+v.idiomas+'</p>';
 $("respuesta").textContent="";
 window.dispatchEvent(new Event('campus:idioma'));
}
$("idioma").onclick=()=>{en=!en;draw();};
$("candidato").onchange=()=>{draw();window.dispatchEvent(new Event('campus:candidato'));};
$("imprimir").onclick=()=>window.print();
$("excel").onclick=e=>{if(location.protocol==="file:"){e.preventDefault();$("uploadStatus").textContent=t("Abre http://127.0.0.1:8122 para usar PDF y Excel.","Open http://127.0.0.1:8122 to use PDF and Excel.");}};
$("explicar").onclick=()=>{
 const c=candidate(),r=evaluarExpediente(c),names={fuera:t("Fuera de criterio","Outside criteria"),revision:t("Revisión humana","Human review"),preseleccion:t("Preselección","Shortlisted")};
 $("respuesta").textContent=c.id+" · "+names[r.estado]+"\n"+t("Criterios: promedio ≥80, egreso 2026 y evidencia de uso de SQL.","Criteria: average ≥80, graduation in 2026 and evidence of SQL use.")+"\n"+
 (r.motivos.length?r.motivos.map(k=>t(...motivoTexto[k])).join(" "):t("Cumple los datos académicos y la cita describe uso personal de SQL.","Academic criteria are met and the quote describes personal SQL use."))+"\n"+
 t("Fuente — Proyecto destacado: ","Source — Featured project: ")+c.resumen+"\n"+
 t("Resultado simulado. Puedes contrastar la explicación con el documento y derivar el expediente desde la mesa.","Simulated result. Check the explanation against the document and refer the record from the workspace.");
};
$("ayuda").onclick=()=>{$("respuesta").textContent=t("Selecciona un PDF ficticio. Revisa el texto de cada página y abre el original para compararlos. Un documento escaneado requiere OCR. Solicita el análisis de UiPath, contrasta las citas y confirma los campos para crear la ficha normalizada. Un archivo ajeno no se incorpora como CV.","Select a fictional PDF. Review each page's text and open the original to compare. Scanned documents require OCR. Request UiPath analysis, compare the quotes and confirm the fields to create the normalized record. Unrelated files are not added as résumés.");};
let uploadVersion=0;
$("pdf").onchange=async()=>{
 const version=++uploadVersion,file=$("pdf").files[0];
 $("extraction").hidden=true;$("uploadStatus").textContent="";
 window.dispatchEvent(new Event('campus:pdf-reset'));
 if(objectUrl){URL.revokeObjectURL(objectUrl);objectUrl=undefined;}
 if(!file)return;
 if(location.protocol==="file:"){$("uploadStatus").textContent=t("Usa http://127.0.0.1:8122 para extraer el PDF.","Use http://127.0.0.1:8122 for PDF extraction.");return;}
 if(file.size>10*1024*1024){$("uploadStatus").textContent=t("Máximo 10 MB.","Maximum 10 MB.");return;}
 $("uploadStatus").textContent=t("Extrayendo texto…","Extracting text…");
 try{
  const response=await fetch("/api/pdf",{method:"POST",headers:{"Content-Type":"application/pdf"},body:file});
  const data=await response.json();if(version!==uploadVersion)return;
  if(!response.ok)throw Error(data.error);
  $("extraction").hidden=false;
  $("texto").value=data.paginas.map(p=>t("Página ","Page ")+p.pagina+"\n"+p.texto).join("\n\n");
  $("campos").textContent=t("Datos sugeridos — promedio: ","Suggested fields — average: ")+(data.campos.promedio??t("desconocido","unknown"))+t(" · Egreso: "," · Graduation: ")+(data.campos.egreso??t("desconocido","unknown"));
  $("uploadStatus").textContent=data.estado==="requiere_ocr"?t("Requiere OCR. La capa de texto es insuficiente.","OCR required. Text layer is insufficient."):t("Texto extraído. Pendiente de revisión y análisis de IA.","Text extracted. Awaiting review and AI analysis.");
  objectUrl=URL.createObjectURL(file);$("original").href=objectUrl;
  window.dispatchEvent(new CustomEvent('campus:pdf',{detail:{...data,nombreArchivo:file.name}}));
 }catch(e){if(version===uploadVersion)$("uploadStatus").textContent=e.message;}
};
draw();
