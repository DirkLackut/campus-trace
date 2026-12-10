// Estado transitorio del recorrido de diseño. Recargar vuelve al inicio.
const S={page:"lotes",lang:typeof location!=="undefined"&&new URLSearchParams(location.search).get("lang")==="en"?"en":"es",rows:[],created:false,finished:false,scenario:"normal",error:"",index:0,back:"registro",sent:new Set()};
const tr=(es,en)=>S.lang==="es"?es:en;
const labels={preseleccion:["Preselección","Shortlisted"],revision:["Por revisar","Needs review"],fuera:["Fuera de criterio","Outside criteria"],pendiente:["Pendiente","Pending"]};
const label=k=>tr(...labels[k]);
const btn=(op,title)=>'<button data-op="'+op+'">'+title+'</button>';
const box=(title,content,cls="")=>'<div class="panel '+cls+'"><h2>'+title+'</h2>'+content+'</div>';
const actions=(...buttons)=>'<div class="actions">'+buttons.join("")+'</div>';
const split=(main,side)=>'<div class="split"><div>'+main+'</div><aside>'+side+'</aside></div>';
const ids=()=>muestraCampus.map(x=>x.id);
function audit(){
 const counts=new Map();
 for(const r of S.rows)counts.set(r.id,(counts.get(r.id)||0)+1);
 const missing=ids().filter(id=>!counts.has(id));
 const duplicates=[...counts].filter(([,count])=>count>1).map(([id])=>id);
 const unexpected=[...counts.keys()].filter(id=>!ids().includes(id));
 return {missing,duplicates,unexpected,ok:!missing.length&&!duplicates.length&&!unexpected.length&&!S.error};
}
function stateOf(id){return S.rows.find(r=>r.id===id)?.estado||"pendiente";}
function candidateLink(i){return btn("ficha/"+i,muestraCampus[i].id);}
function table(indices){
 return '<table><thead><tr><th>ID</th><th>'+tr("Resultado","Outcome")+'</th><th>'+tr("Seguimiento","Follow-up")+'</th></tr></thead><tbody>'+indices.map(i=>{
 const id=muestraCampus[i].id, state=stateOf(id);
 return '<tr><td>'+candidateLink(i)+'</td><td>'+label(state)+'</td><td>'+(S.sent.has(id)?tr("Derivado","Referred"):state==="revision"?tr("Requiere lectura","Read evidence"):"—")+'</td></tr>';
 }).join("")+'</tbody></table>';
}
function counters(){
 const by=k=>S.rows.filter(r=>r.estado===k).length;
 return box(tr("Balance de la muestra","Sample balance"),'<p>'+label("preseleccion")+' · '+by("preseleccion")+'<br>'+label("revision")+' · '+by("revision")+'<br>'+label("fuera")+' · '+by("fuera")+'</p>');
}
function page(){
 const all=muestraCampus.map((_,i)=>i);
 const criteria=box(tr("Criterios de la muestra","Sample criteria"),tr("Egreso 2026 · Promedio mínimo 80/100 · SQL obligatorio.","Graduation in 2026 · Minimum average 80/100 · SQL required."));
 const result=S.rows.length>0;
 if(S.page==="lotes")return [tr("Lotes de preselección","Screening batches"),S.created?tr("Continúa con la muestra de prácticas.","Continue with the internship sample."):tr("Tu primera vacante es una práctica en análisis de datos.","Your first opening is a data analytics internship."), split(box(S.created?"PR-01":tr("Sin lotes","No batches"),S.created?tr("Prácticas de datos · 10 expedientes","Data internship · 10 records"):tr("Carga una muestra para verificar su cobertura desde el primer expediente.","Load a sample to track coverage from the first record.")),criteria)+actions(btn(S.created?"resume":"prepare",S.created?tr("Abrir PR-01","Open PR-01"):tr("Preparar lote","Prepare batch")))];
 if(S.page==="entrada")return [tr("Verificar entrada","Verify input"),tr("Revisa los datos y los criterios antes de iniciar el Loop.","Check the input and criteria before starting the Loop."),split('<table><thead><tr><th>ID</th><th>'+tr("Promedio","Average")+'</th><th>'+tr("Egreso","Graduation")+'</th></tr></thead><tbody>'+muestraCampus.map((c,i)=>'<tr><td><code>'+(S.scenario==="invalid"&&i===6?"TC-004":c.id)+'</code></td><td>'+c.promedio+'/100</td><td>'+c.egreso+'</td></tr>').join("")+'</tbody></table>',criteria+box(tr("Entrada sintética","Synthetic input"),tr("10 resúmenes de currículo. El agente extraerá evidencia por candidato.","10 résumé summaries. The agent will extract evidence per candidate.")))+(S.scenario==="invalid"?box(tr("Identificador repetido","Duplicate identifier"),tr("Las filas 4 y 7 comparten TC-004. Corrige la segunda contra la fuente.","Rows 4 and 7 both contain TC-004. Check the second against the source."),"alert")+actions(btn("correct",tr("Aplicar corrección de muestra","Apply sample correction"))):actions(btn("start",tr("Ejecutar muestra","Run sample"))))];
 if(S.page==="ejecucion"){
 const m=audit(),fault=Boolean(S.error)||S.rows.length===10&&!m.ok;
 const grid='<div class="tiles">'+muestraCampus.map((c,i)=>{
 const state=stateOf(c.id),bad=fault&&(m.missing.includes(c.id)||m.duplicates.includes(c.id));
 return '<button class="tile '+(bad?"failed":state==="revision"?"review":state==="pendiente"?"":"done")+'" data-op="ficha/'+i+'"><b>'+c.id+'</b><small>'+(bad?tr("Incidencia","Incident"):label(state))+'</small></button>';
 }).join("")+'</div>';
 const side=fault?box(tr("Cierre bloqueado","Closure blocked"),S.error?tr("El agente no devolvió un resultado para TC-007. Los otros nueve se conservan.","The agent returned no result for TC-007. The other nine are retained."):tr("Falta TC-007. TC-004 aparece dos veces. Hay diez filas, pero nueve IDs distintos.","TC-007 is missing. TC-004 appears twice. Ten rows contain nine distinct IDs."),"alert"):box(tr("Expedientes contabilizados","Records accounted for"),'<div class="meter">'+new Set(S.rows.map(x=>x.id)).size+' / 10</div>');
 return [tr("Mapa del lote","Batch map"),tr("Abre una posición para inspeccionar su expediente.","Open a tile to inspect its record."),split(grid,side)+actions(fault?btn("recover",tr("Simular reparación y verificar","Simulate repair and verify")):m.ok?btn("balance",tr("Ver preselección","View shortlist")):btn("next",tr("Procesar siguiente tramo","Process next group")))];
 }
 if(S.page==="ficha"){
 const c=muestraCampus[S.index],estado=stateOf(c.id), read=result&&estado!=="pendiente";
 const motivos=S.rows.find(r=>r.id===c.id)?.motivos||[];
 const why=!read?tr("Lectura pendiente.","Awaiting processing."):motivos.length?motivos.map(k=>tr(...motivoTexto[k])).join(" "):tr("La cita acredita SQL y los datos académicos cumplen.","The quotation supports SQL and academic criteria are met.");
 return [c.id+" · "+tr("Expediente","Record"),tr("Prácticas de datos","Data internship"),split((c.nombre?'<p><strong>'+c.nombre+'</strong> · '+c.carrera+'</p><p><a href="documentos.html?id='+c.id+'&lang='+S.lang+'">'+tr("Abrir currículo completo","Open full résumé")+' →</a></p>':"")+'<blockquote lang="es">«'+c.resumen+'»</blockquote>'+box(tr("Datos de entrada","Input"),tr("Promedio","Average")+' '+c.promedio+'/100 · '+tr("Egreso","Graduation")+' '+c.egreso),box(label(estado),why,estado==="revision"?"amber":"")+box(tr("Seguimiento","Follow-up"),S.sent.has(c.id)?tr("Derivado a revisión humana.","Referred for human review."):tr("Muestra académica.","Academic sample.")))+actions(...(estado==="revision"&&!S.sent.has(c.id)?[btn("refer",tr("Derivar a revisión","Refer for review"))]:[]),btn("return",tr("Volver a la vista anterior","Return to previous view")))];
 }
 if(S.page==="registro"||S.page==="revision"){
 const isReview=S.page==="revision";
 return [isReview?tr("Cola de revisión","Review queue"):tr("Registro de control","Control register"),tr("Cada expediente conserva su ID, resultado y seguimiento.","Each record retains its ID, outcome and follow-up."),split(table(isReview?all.filter(i=>stateOf(ids()[i])==="revision"):all),counters())+actions(btn(S.finished?"balance":"resume",S.finished?tr("Consultar preselección","View shortlist"):tr("Volver a ejecución","Back to run")))];
 }
 if(S.page==="balance")return [tr("Preselección de prácticas","Internship shortlist"),tr("Procesamiento cerrado · Dos expedientes conservan su revisión humana.","Processing closed · Two records remain under human review."),split(table(all.filter(i=>stateOf(ids()[i])==="preseleccion")),box(tr("Integridad verificada","Integrity verified"),'<div class="meter">10 / 10</div>'+tr("Mismos identificadores. Un resultado por expediente.","Matching identifiers. One outcome per record."))+counters())+actions(btn("revision",tr("Abrir revisión","Open review queue")),btn("registro",tr("Ver todos los resultados","View all results")))];
 const err={p404:["404",tr("Página no encontrada","Page not found"),tr("Regresa al listado para localizar el lote.","Return to the batch list to locate the record.")],p503:["503",tr("Servicio no disponible","Service unavailable"),tr("Falló la lectura del estado. Actualizar la consulta conserva la ejecución.","Could not read status. Refreshing does not restart the run.")],offline:["↯",tr("Sin conexión","Offline"),tr("La vista actual requiere conexión. Recupera el estado antes de actuar.","This view requires a connection. Refresh status before continuing.")] }[S.page];
 return [err[0]+" · "+err[1],err[2],actions(btn(S.page==="p404"?"lotes":"resume",S.page==="p404"?tr("Ir a lotes","Go to batches"):tr("Recuperar vista","Restore view")))];
}
function draw(){
 document.querySelector("#homeLink").href="inicio.html?lang="+S.lang; document.documentElement.lang=S.lang; document.querySelector("#logo").src="estudio/marca/"+S.lang+"-principal.svg";
 document.querySelector("#logo").alt=tr("Traza Campus","Campus Trace");document.querySelector("#language").innerHTML=tr("<strong>ES</strong> / EN","ES / <strong>EN</strong>");
 document.querySelector("#language").ariaLabel=tr("Idioma actual español. Cambiar a inglés.","Current language English. Switch to Spanish.");
 document.querySelector("#language").title=tr("Cambiar a inglés","Switch to Spanish");
 document.querySelector("#language").lang=S.lang;
 document.querySelector("#demo").textContent=tr("Prototipo · Datos sintéticos","Prototype · Synthetic data");
 document.querySelector("#scenarioName").textContent=tr("Probar escenario","Test scenario");
 const scenarios=[["normal","Normal","Normal"],["invalid","Entrada duplicada","Duplicate input"],["dup","Desfase de IDs","ID mismatch"],["api","Fallo del agente","Agent failure"],["p404","404","404"],["p503","503","503"],["offline","Sin conexión","Offline"]];
 document.querySelector("#scenario").innerHTML=scenarios.map(([k,es,en])=>'<option value="'+k+'" '+(k===S.scenario?"selected":"")+'>'+tr(es,en)+'</option>').join("");
 const nav=[["lotes",tr("Lotes","Batches")],...(S.created?[["resume",tr("Ejecución","Run")],["registro",tr("Registro","Register")],["revision",tr("Revisión","Review")]]:[]),...(S.finished?[["balance",tr("Preselección","Shortlist")]]:[])];
 document.querySelector("#flow").innerHTML=nav.map(([k,n])=>'<button class="'+(S.page===k||k==="resume"&&S.page==="ejecucion"?"active":"")+'" data-op="'+k+'">'+n+'</button>').join("");
 const [title,desc,content]=page();
 document.querySelector("#vista").innerHTML='<div class="mast"><span class="key">'+(S.created?'PR-01':'CAMPUS TRACE')+'</span><h1 tabindex="-1">'+title+'</h1><p>'+desc+'</p></div><div class="body">'+content+'</div>';
}
function advance(op){
 if(op.startsWith("ficha/")){S.back=S.page;S.index=Number(op.slice(6));S.page="ficha";}
 else if(op==="prepare"||op==="correct"){S.page="entrada";if(op==="correct")S.scenario="normal";}
 else if(op==="start"){S.created=true;S.page="ejecucion";S.rows=salidaMuestra().slice(0,3);}
 else if(op==="next"){
  S.rows=salidaMuestra().slice(0,S.rows.length<6?6:10);
  if(S.rows.length===10&&S.scenario==="dup")S.rows[6]={...S.rows[3]};
  if(S.rows.length===10&&S.scenario==="api"){S.rows.splice(6,1);S.error="TC-007";}
 }else if(op==="recover"){
  const {missing,duplicates}=audit();
  for(const id of duplicates){
   const first=S.rows.find(r=>r.id===id);
   S.rows=S.rows.filter(r=>r.id!==id||r===first);
  }
  for(const id of missing){
   const c=muestraCampus.find(r=>r.id===id);
   S.rows.push(evaluarExpediente(c));
  }
  S.error="";S.scenario="normal";
 }
 else if(op==="balance"){if(audit().ok){S.finished=true;S.page="balance";}else S.page="ejecucion";}
 else if(op==="return")S.page=S.back;
 else if(op==="refer")S.sent.add(muestraCampus[S.index].id);
 else if(op==="resume"){S.page=S.created?"ejecucion":"lotes";if(["offline","p503","p404"].includes(S.scenario))S.scenario="normal";}
 else {S.page=op;if(op==="lotes"&&S.scenario==="p404")S.scenario="normal";}
 draw();
}
document.body.addEventListener("click",e=>{const button=e.target.closest("button[data-op]");if(button){advance(button.dataset.op);document.querySelector("h1").focus();}});
document.querySelector("#language").onclick=()=>{S.lang=S.lang==="es"?"en":"es";draw();};
document.querySelector("#scenario").onchange=e=>{
 S.scenario=e.target.value;
 if(["p404","p503","offline"].includes(S.scenario))S.page=S.scenario;
 else{S.page="entrada";S.created=false;S.finished=false;S.rows=[];S.error="";S.sent.clear();}
 draw();
};
draw();
