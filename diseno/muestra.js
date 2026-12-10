// Datos ficticios para revisar la interfaz. Las extracciones del agente están simuladas.
const muestraCampus = [
  [91,2026,"Construí consultas SQL para analizar ventas.","SQL"],
  [86,2026,"Automaticé consultas SQL y reportes semanales.","SQL"],
  [92,2026,"Escribí SQL para agrupar series de tiempo.","SQL"],
  [88,2026,"Preparé reportes de inventario en Excel.",""],
  [95,2025,"Consulté inventarios con SQL.","SQL"],
  [80,2026,"Usé SQL para conciliar movimientos.","SQL"],
  [89,2026,"Validé reportes con consultas SQL.","SQL"],
  [87,2026,"Acompañé al equipo durante una migración SQL.","?"],
  [93,2026,"Desarrollé un tablero con consultas SQL.","SQL"],
  [78,2026,"Preparé hojas de cálculo para control de calidad.",""]
].map(([promedio,egreso,resumen,evidencia],i)=>({id:"TC-"+String(i+1).padStart(3,"0"),promedio,egreso,resumen,evidencia}));
const motivoTexto={
  promedio_insuficiente:["Promedio inferior a 80/100.","Average below 80/100."],
  egreso_fuera:["Egreso fuera de 2026.","Graduation outside 2026."],
  sql_ausente:["Falta evidencia de SQL.","No SQL evidence."],
  sql_ambiguo:["La mención de SQL no acredita uso propio.","SQL is mentioned without evidence of personal use."]
};
function evaluarExpediente(c) {
  const motivos=[];
  if(c.promedio<80) motivos.push("promedio_insuficiente");
  if(c.egreso!==2026) motivos.push("egreso_fuera");
  const fuera=motivos.length>0;
  if(!c.evidencia) motivos.push("sql_ausente");
  if(c.evidencia==="?") motivos.push("sql_ambiguo");
  const estado=fuera?"fuera":motivos.length?"revision":"preseleccion";
  return {id:c.id,estado,motivos,evidencia:c.evidencia==="SQL"?c.resumen:null};
}
function salidaMuestra() {
  return muestraCampus.map(evaluarExpediente);
}
if(typeof module!=="undefined") module.exports={muestraCampus,evaluarExpediente,salidaMuestra};

