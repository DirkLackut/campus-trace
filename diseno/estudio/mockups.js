// Navegación local de las láminas. Todos los expedientes y resultados son ficticios.
const routeSelect = document.querySelector("#route");
const stageSelect = document.querySelector("#stage");
const screen = document.querySelector("#screen");
const scenes = {
  inicio: "Inicio · Sin lotes", entrada: "Preparar lote", invalid: "Validación de entrada",
  marcha: "Ejecución", revision: "Cola de revisión", ficha: "Expediente y evidencia",
  cierre: "Preselección y balance", desfase: "Incidencia de integridad",
  api: "Agente sin respuesta", offline: "Sin conexión", perdida: "Página 404", servicio: "Servicio 503"
};
for (const [id, label] of Object.entries(scenes)) stageSelect.add(new Option(label, id));
let english = false;
const t = (es, en) => english ? en : es;
const id = n => "TC-" + String(n).padStart(3,"0");
function table(headers, rows) {
  return "<table><thead><tr>" + headers.map(h=>"<th>"+h+"</th>").join("") + "</tr></thead><tbody>" +
    rows.map(row=>"<tr>"+row.map((v,i)=>'<td data-label="'+headers[i]+'">'+v+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
}
const slip = (title, body) => '<div class="slip"><strong>'+title+'</strong><p>'+body+'</p></div>';
const note = (msg, bad=false) => '<p class="note '+(bad?"bad":"")+'">'+msg+"</p>";
const big = s => '<p class="big">'+s+"</p>";
const quote = s => '<blockquote class="book" lang="es">'+s+"</blockquote>";
const action = (target, es, en) => '<button data-go="'+target+'">'+t(es,en)+'</button>';
function states(n,scene) {
  if (scene==="entrada") return ["wait",t("Recibido","Received")];
  if (scene==="marcha" && n>6) return ["wait",t("En cola","Queued")];
  if (scene==="desfase" && n===7) return ["fail",t("Falta","Missing")];
  if (scene==="desfase" && n===4) return ["fail",t("Duplicado","Duplicate")];
  if (scene==="api" && n===7) return ["fail",t("Incidencia","Error")];
  if ([4,8].includes(n)) return ["queue",t("Por revisar","To review")];
  if ([5,10].includes(n)) return ["wait",t("Fuera de criterio","Outside criteria")];
  return ["ready",t("Preselección","Shortlisted")];
}
function list(scene, indices) {
  const route=routeSelect.value;
  if(route==="map") return '<div class="tiles">'+indices.map(n=>{
    const [cls,state]=states(n,scene);
    return '<div class="tile '+cls+'"><b>'+id(n)+'</b><small>'+state+'</small></div>';
  }).join("")+'</div>';
  const reason = n => {
    const state=states(n,scene)[0];
    if(scene==="entrada") return t("Resumen disponible","Summary available");
    if(scene==="marcha" && n>6) return t("Pendiente de lectura","Awaiting processing");
    if(state==="fail") return t("Ver incidencia","See incident");
    if(n===4) return t("Falta mención de SQL","SQL not mentioned");
    if(n===8) return t("Uso de SQL ambiguo","Unclear SQL evidence");
    if(n===5) return t("Año de egreso","Graduation year");
    if(n===10) return t("Promedio académico","Grade average");
    return t("Criterios acreditados","Criteria evidenced");
  };
  if(route==="folio") return '<div class="folioGrid">'+indices.map(n=>'<div class="folioCard"><strong>'+id(n)+'</strong><span>'+states(n,scene)[1]+'</span><span>'+reason(n)+'</span></div>').join("")+'</div>';
  return table([t("Expediente","Record"),t("Estado","Status"),t("Detalle","Detail")],indices.map(n=>["<code>"+id(n)+"</code>",states(n,scene)[1],reason(n)]));
}
const all = Array.from({length:10},(_,n)=>n+1);
function contents(s) {
  const criteria = slip(t("Vacante de muestra","Sample opening"),t("Prácticas de datos · Egreso en 2026 · Promedio ≥ 80/100 · SQL obligatorio.","Data internship · Graduation in 2026 · Average ≥ 80/100 · SQL required."));
  const accounting = slip(t("Control del lote","Batch check"),t("Se comparan los identificadores únicos recibidos con los contabilizados. Cada expediente requiere un solo resultado.","Match incoming and accounted-for identifiers. Each record must have exactly one result."));
  const summary = t("6 en preselección · 2 fuera de criterio · 2 por revisar.","6 shortlisted · 2 outside criteria · 2 awaiting review.");
  const toBatch = action("inicio","Ir a lotes","Go to batches");
  switch(s) {
    case "inicio": return [t("Lotes de preselección","Screening batches"),t("Todavía no hay lotes. Prepara la primera muestra para la vacante de prácticas.","No batches yet. Prepare the first sample for the internship."),criteria,accounting,action("entrada","Preparar primer lote","Prepare first batch")];
    case "entrada": return [t("Confirmar la entrada","Confirm input"),t("Lote PR-01 · Diez expedientes sintéticos con identificador, promedio, egreso y resumen.","Batch PR-01 · Ten synthetic records with ID, average, graduation year and summary."),list(s,all),criteria+slip(t("Antes de ejecutar","Before running"),t("10 recibidos · 10 identificadores distintos. El promedio y el año tienen formato válido.","10 received · 10 distinct identifiers. Grade and year formats are valid.")),action("marcha","Ejecutar muestra","Run sample")+action("invalid","Ver entrada inválida","View invalid input")];
    case "invalid": return [t("Corrige el identificador","Correct the identifier"),t("Dos filas de la muestra de entrada comparten un identificador.","Two sample input rows share one identifier."),note(t("Filas 4 y 7 · Ambas contienen TC-004.","Rows 4 and 7 · Both contain TC-004."),true)+table([t("Fila","Row"),"ID"],[["4","TC-004"],["7","TC-004"]]),slip(t("Recuperación","Recovery"),t("Verifica ambas filas contra el origen y corrige la que corresponde. Conserva los demás campos.","Check both rows against the source and correct the affected one. Keep the other fields.")),action("entrada","Ver entrada corregida","View corrected input")];
    case "marcha": return [t("Lectura en curso","Screening in progress"),t("El agente lee cada resumen. El flujo aplica las reglas al expediente que corresponde.","The agent reads each summary. The workflow applies the rules to the matching record."),list(s,all),big(t("6 de 10","6 of 10"))+slip(t("En curso","Current step"),t("TC-007 · Extracción de habilidades. Cuatro resultados pendientes.","TC-007 · Skill extraction. Four results pending.")),action("revision","Ver lote procesado","View processed batch")+action("api","Ver fallo del agente","View agent failure")+action("desfase","Ver desfase","View discrepancy")];
    case "revision": return [t("Expedientes por revisar","Records for review"),t("Los diez identificadores están contabilizados. Dos casos requieren criterio humano.","All ten identifiers are accounted for. Two cases require human judgment."),list(s,[4,8]),slip(t("Regla acordada","Agreed rule"),t("Una habilidad obligatoria ausente o ambigua envía el expediente a revisión.","Missing or ambiguous evidence of a required skill routes the record to review."))+slip(t("Balance","Balance"),summary),action("ficha","Abrir TC-004","Open TC-004")+action("cierre","Ver preselección","View shortlist")];
    case "ficha": return [t("TC-004 · Evidencia de SQL","TC-004 · SQL evidence"),t("Promedio 88/100 · Egreso en 2026 · Revisión por habilidad obligatoria.","Average 88/100 · Graduation in 2026 · Required skill under review."),quote("«Preparé reportes de inventario en Excel y presenté los resultados al equipo.»")+slip(t("Lectura del agente","Agent reading"),t("Habilidad encontrada: Excel. El resumen no menciona SQL.","Skill found: Excel. The summary does not mention SQL.")),slip(t("Motivo del caso","Reason for review"),t("La evidencia disponible no permite determinar si la persona maneja SQL. Se conserva el expediente y la cita original.","The available evidence does not establish SQL proficiency. Keep the record and the original quotation."))+slip(t("Acción humana","Human action"),t("Derivar al responsable. Una respuesta posterior al día de hoy abre otra ejecución.","Refer to the reviewer. A response after today starts a separate run.")),action("cierre","Ver balance con caso derivado","View balance after referral")+action("revision","Volver a revisión","Back to review")];
    case "cierre":return [t("Preselección del lote","Batch shortlist"),t("El procesamiento terminó. La lista recoge seis casos acreditados. Los otros cuatro conservan su resultado individual.","Processing is complete. Six records qualify. The other four retain their individual outcomes."),list(s,[1,2,3,6,7,9]),big(t("10 de 10","10 of 10"))+slip(t("Identificadores conciliados","Identifiers reconciled"),summary)+slip(t("Seguimiento","Follow-up"),t("Los dos casos remitidos siguen abiertos para revisión humana. Cada resolución posterior debe conservar su motivo.","Two referred cases remain open for human review. Each later resolution must retain its rationale.")),action("revision","Ver los dos pendientes","View both referrals")+toBatch];
    case "desfase":return [t("Cierre bloqueado","Batch closure blocked"),t("Hay diez filas de salida, pero solo nueve identificadores distintos. La lista queda bloqueada.","There are ten output rows but only nine distinct identifiers. The shortlist is blocked."),note(t("Falta TC-007 · TC-004 aparece dos veces.","TC-007 missing · TC-004 appears twice."),true)+list(s,[4,7]),slip(t("Corrección selectiva","Targeted recovery"),t("Contrasta ambos casos con el lote original, corrige el duplicado y reprocesa el faltante. Verifica de nuevo el conjunto completo.","Check both against the original batch, correct the duplicate and reprocess the missing record. Reconcile the full set again.")),action("revision","Ver lote reconciliado","View reconciled batch")];
    case "api":return [t("Lectura interrumpida","Agent response unavailable"),t("El agente agotó el tiempo de espera al leer TC-007. Nueve resultados están guardados.","The agent timed out while reading TC-007. Nine results are saved."),note(t("TC-007 · Incidencia técnica pendiente.","TC-007 · Pending technical incident."),true)+list(s,[7]),slip(t("Reintento","Retry"),t("Conserva la clave del lote y expediente. Reanuda solo TC-007 y vuelve a comparar los diez identificadores.","Keep the batch and record key. Resume TC-007 only, then recheck all ten IDs.")),action("revision","Ver reintento resuelto","View resolved retry")];
    case "offline":return [t("Sin conexión","You are offline"),t("La última lectura local de PR-01 fue a las 14:32. El estado actual del lote necesita conexión.","PR-01 was last read at 14:32. Its current status requires a connection."),note(t("Consulta y acciones de revisión suspendidas.","Live lookup and review actions paused.")),slip(t("Al reconectar","On reconnect"),t("Recupera el estado de la ejecución desde el servidor antes de continuar.","Fetch the current run from the server before continuing.")),action("revision","Ver conexión recuperada","View restored connection")];
    case "perdida":return ["404 · "+t("Página no encontrada","Page not found"),t("El enlace no lleva a una página disponible. Abre el listado para localizar el lote por su identificador.","This link does not point to an available page. Open the list and locate the batch by ID."),big("404")+slip(t("Ruta solicitada","Requested route"),"/lotes/PR-99"),slip(t("Referencia","Reference"),t("La dirección que abriste puede estar incompleta o haber cambiado.","The address may be incomplete or may have changed.")),toBatch];
    case "servicio":return ["503 · "+t("Servicio temporalmente indisponible","Service temporarily unavailable"),t("El panel no pudo consultar el lote. Aún se desconoce el estado de la ejecución.","The panel could not fetch the batch. The run status is currently unknown."),note(t("PR-01 · Falló la consulta de estado.","PR-01 · Status lookup failed."),true),slip(t("Reintentar consulta","Retry lookup"),t("Volver a consultar recupera el estado del lote sin lanzar otra ejecución de Maestro.","Refresh the batch status without starting another Maestro run.")),action("revision","Ver consulta recuperada","View restored lookup")+toBatch];
  }
}
function draw() {
  const s=stageSelect.value, route=routeSelect.value;
  const [title,desc,primary,aside,buttons]=contents(s);
  const label={registro:t("Registro de control","Control register"),folio:t("Folio de evidencias","Evidence file"),map:t("Mapa del lote","Batch map")}[route];
  const brand=english?"en":"es";
  const details = route==="folio" ? '<div class="aside">'+aside+'</div><div>'+primary+'</div>' : '<div>'+primary+'</div><div class="aside">'+aside+'</div>';
  const tabs=[["entrada",t("Entrada","Input")],["marcha",t("Ejecución","Run")],["revision",t("Revisión","Review")],["cierre",t("Balance","Balance")]];
  const active=({inicio:"entrada",invalid:"entrada",api:"marcha",desfase:"marcha",ficha:"revision"})[s]||s;
  screen.innerHTML='<article class="frame" lang="'+brand+'" data-route="'+route+'"><div class="top"><img alt="'+t("Traza Campus","Campus Trace")+'" src="marca/'+brand+'-monocroma.svg"><button data-lang aria-label="'+t("Cambiar a inglés","Switch to Spanish")+'">'+(english?"EN → ES":"ES → EN")+'</button></div><div class="body"><div class="eyebrow">'+label+' / PR-01</div><h2>'+title+'</h2><p class="summary">'+desc+'</p><div class="grid">'+details+'</div><div class="actions">'+buttons+'</div></div><div class="steps">'+tabs.map(([k,v])=>'<span class="'+(k===active?"on":"")+'">'+v+'</span>').join(" · ")+'</div></article>';
}
screen.addEventListener("click",e=>{
  const button=e.target.closest("button"); if(!button)return;
  const toggle=button.hasAttribute("data-lang");
  if(toggle)english=!english; else stageSelect.value=button.dataset.go;
  draw();
  if(toggle)screen.querySelector("[data-lang]").focus(); else {const h=screen.querySelector("h2");h.tabIndex=-1;h.focus();}
});
routeSelect.onchange=stageSelect.onchange=draw;
const variants=[["principal","Principal"],["inversa","Inversa"],["monocroma","Una tinta"],["ciruela","Ciruela"]];
document.querySelector("#logos").innerHTML=["es","en"].flatMap(lang=>variants.map(([key,label])=>'<div class="swatchbox '+(key==="inversa"?"reverse":"")+'"><a href="marca/'+lang+'-'+key+'.svg"><img src="marca/'+lang+'-'+key+'.svg" alt="'+lang.toUpperCase()+' · '+label+'"></a><small>'+lang.toUpperCase()+' · '+label+'</small></div>')).join("");
const palette=[["Tinta","#192D43"],["Petróleo","#006D65"],["Marfil","#F8F5ED"],["Ciruela","#5A3455"],["Azul mapa","#214E86"],["Revisión","#855100"],["Incidencia","#A82C36"]];
document.querySelector("#palette").innerHTML=palette.map(([name,c])=>'<div class="chip" style="--c:'+c+'">'+name+'<code>'+c+'</code></div>').join("");
stageSelect.value="marcha";draw();
