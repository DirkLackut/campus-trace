const pick = id => document.getElementById(id);
const trans = {
  documents:"Explore the ten résumés", receive:"Receive the résumé", receiveText:"Read the full document and review the text extracted from the PDF.", evidence:"Read the evidence", evidenceText:"Connect each skill to a résumé quotation and the vacancy criteria.", review:"Keep every outcome", reviewText:"Uncertain cases retain their record for human review.", office:"INTERNSHIP OFFICE", headline:"Every record counts.",
  dek:"Follow an internship batch from the first résumé to the shortlist. Every outcome keeps its rationale.",
  enter:"Enter workspace →", access:"Access", batch:"PR-01 / DATA INTERNSHIP", reader:"Evidence desk",
  sample:"Simulation with fictional résumés", record:"Record", average:"Average", year:"Graduation", read:"Show agent reading",
  welcome:"WORKSPACE GREETING", replay:"Replay greeting", accessTitle:"Workspace access",
  role:"Enter as an internship coordinator to explore the sample batch.",
  demo:"Open demo session →", privacy:"Local demo access. No credentials required."
};
const copy = [...document.querySelectorAll("[data-i]")].map(el=>({el,es:el.textContent,en:trans[el.dataset.i]}));
let english = new URLSearchParams(location.search).get("lang")==="en";
const choose = (es,en) => english?en:es;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let typing,reading,showReport=false;
function greeting(){
  clearInterval(typing);
  const phrase=choose("Buenos días. Tu lote está listo.","Good morning. Your batch is ready.");
  const line=pick("escrito");
  pick("completo").textContent=phrase;
  line.classList.toggle("writing",!reduced.matches);
  line.textContent=reduced.matches?phrase:"";
  if(reduced.matches)return;
  let count=0;
  typing=setInterval(()=>{
    line.textContent=phrase.slice(0,++count);
    if(count>=phrase.length){clearInterval(typing);line.classList.remove("writing");}
  },36);
}
function renderRecord(){
  clearTimeout(reading);
  const c=muestraCampus[Number(pick("caso").value)];
  pick("persona").textContent=c.nombre; pick("degree").textContent=c.carrera; pick("cita").textContent="«"+c.resumen+"»";
  pick("promedio").textContent=c.promedio+"/100";
  pick("egreso").textContent=c.egreso;
  const out=pick("informe");
  out.replaceChildren();
  if(!showReport)return;
  const r=evaluarExpediente(c);
  const names={fuera:choose("Fuera de criterio","Outside criteria"),revision:choose("Por revisar","Needs review"),preseleccion:choose("Preselección","Shortlisted")};
  const title=document.createElement("strong");
  title.textContent=names[r.estado];
  out.append(title);
  const notes=r.motivos.length?r.motivos.map(k=>choose(...motivoTexto[k])):[choose("La cita acredita SQL y cumple los criterios académicos.","The quotation supports SQL and the academic criteria are met.")];
  for(const note of notes){const p=document.createElement("p");p.textContent=note;out.append(p);}
  title.classList.add("revealed");
}
function localize(){
  document.documentElement.lang=choose("es","en");
  document.title=choose("Traza Campus · Inicio","Campus Trace · Home");
  for(const item of copy)item.el.textContent=english?item.en:item.es;
  pick("marca").src="estudio/marca/"+choose("es","en")+"-principal.svg";
  pick("marca").alt=choose("Traza Campus","Campus Trace");
  pick("idioma").innerHTML=english?"ES / <strong>EN</strong>":"<strong>ES</strong> / EN";
  pick("idioma").setAttribute("aria-label",choose("Idioma actual español. Cambiar a inglés.","Current language English. Switch to Spanish."));
  pick("idioma").title=choose("Cambiar a inglés","Switch to Spanish");
  pick("cerrar").setAttribute("aria-label",choose("Cerrar","Close"));
  pick("documents").href="documentos.html?lang="+choose("es","en"); pick("demoLink").href="recorrido.html?lang="+choose("es","en");
  greeting();renderRecord();
}
pick("caso").onchange=()=>{showReport=false;renderRecord();};
pick("leer").onclick=()=>{
  clearTimeout(reading);
  pick("informe").textContent=choose("Leyendo el resumen…","Reading the résumé…");
  showReport=true;reading=setTimeout(renderRecord,reduced.matches?0:420);
};
pick("idioma").onclick=()=>{english=!english;localize();};

reduced.addEventListener("change",greeting);
for(const button of document.querySelectorAll("[data-access]"))button.onclick=()=>pick("acceso").showModal();
localize();
