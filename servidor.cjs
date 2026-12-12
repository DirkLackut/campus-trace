const http=require("node:http"),fs=require("node:fs/promises"),path=require("node:path");

const candidatos=require("./candidatos.cjs");
const {evaluarExpediente}=require("./diseno/muestra.js");
const root=path.join(__dirname,"diseno");
const MAX_BYTES=10*1024*1024;
function json(res,status,value){res.writeHead(status,{"Content-Type":"application/json; charset=utf-8"});res.end(JSON.stringify(value));}
async function extractPdf(data){
 if(data.length>MAX_BYTES)throw Error("PDF mayor de 10 MB.");
 if(!data.subarray(0,5).equals(Buffer.from("%PDF-")))throw Error("El archivo no es un PDF válido.");
 const {getDocument}=await import("pdfjs-dist/legacy/build/pdf.mjs");
 const task=getDocument({data:new Uint8Array(data),isEvalSupported:false,useSystemFonts:true});
 let pdf;
 try{
  pdf=await task.promise;
  if(pdf.numPages>20)throw Error("Máximo 20 páginas por currículo.");
  const paginas=[];
  for(let i=1;i<=pdf.numPages;i++){
   const content=await (await pdf.getPage(i)).getTextContent();
   paginas.push({pagina:i,texto:content.items.map(item=>item.str+(item.hasEOL?"\n":" ")).join("")});
  }
  const texto=paginas.map(p=>p.texto).join("\n");
  // Only explicitly labelled values are suggested. Missing data stays unknown.
  const averages=[...texto.matchAll(/\b(?:promedio|average)\s*[:=]?\s*(\d{1,3}(?:[.,]\d+)?)\s*\/\s*100/gi)].map(m=>Number(m[1].replace(",",".")));
  const years=[...texto.matchAll(/\b(?:egreso|graduation)\s*[:=]?\s*(20\d{2})/gi)].map(m=>Number(m[1]));
  const unique=values=>[...new Set(values)];
  const promedio=unique(averages),egreso=unique(years);
  return {paginas,texto,estado:texto.trim().length<30?"requiere_ocr":"pendiente_revision",
   campos:{promedio:promedio.length===1&&promedio[0]<=100?promedio[0]:null,egreso:egreso.length===1?egreso[0]:null},
   advertencias:["Revisa el texto extraído. Las propuestas de IA requieren contrastar las fuentes y confirmar los campos."]};
 }finally{await task.destroy();}
}
async function workbook(lang="es",revisada=null){
 const en=lang==="en",t=(es,eng)=>en?eng:es;
 const states={preseleccion:t("Preselección","Shortlisted"),revision:t("Por revisar","Needs review"),fuera:t("Fuera de criterio","Outside criteria")};
 const reasons={promedio_insuficiente:t("Promedio inferior a 80/100.","Average below 80/100."),egreso_fuera:t("Egreso fuera de 2026.","Graduation outside 2026."),sql_ausente:t("Falta evidencia de SQL.","No SQL evidence."),sql_ambiguo:t("La mención de SQL no acredita uso propio.","SQL is mentioned without evidence of personal use.")};
 const {default:writeExcelFile}=await import("write-excel-file/node");
 const styleRow=(values,header=false)=>values.map(value=>({
  value,type:typeof value==="number"?Number:String,
  backgroundColor:header?"#005c56":"#f3f7f3",
  textColor:header?"#ffffff":"#192d43",fontWeight:header?"bold":undefined,
  wrap:true,height:header?28:54,alignVertical:"top"
 }));
 const results=revisada?[{c:revisada,result:revisada.resultado}]:candidatos.map(c=>({c,result:evaluarExpediente(c)}));
 const toRow=({c,result:r})=>[c.id,c.nombre,c.promedio,c.egreso,states[r.estado],r.motivos.map(k=>reasons[k]).join(" "),r.evidencia||"",c.correo||"",...(en?[r.evidencia?c.en?.resumen||"":""]:[])];
 const rows=results.map(toRow),shortlist=results.filter(r=>r.result.estado==="preseleccion").map(toRow);
 const headings=en?["ID","Name","Average /100","Graduation","Simulated result","Reasons","Original CV quote (Spanish)","Fictional email","English translation of quote"]:["ID","Nombre","Promedio /100","Egreso","Resultado simulado","Motivos","Cita original del CV","Correo ficticio"];
 if(revisada){headings[4]=t("Resultado revisado","Reviewed result");headings[6]=t("Cita original del PDF","Original PDF quote");if(en)headings[8]='Translation (if available)';}
 const table=(sheet,items)=>({sheet,data:[styleRow(headings,true),...items.map(r=>styleRow(r))],columns:[14,24,18,12,23,46,58,30,...(en?[58]:[])].map(width=>({width})),stickyRowsCount:1});
 const sheets=[
 {sheet:t("Criterios","Criteria"),data:[
  styleRow([revisada?"Campus Trace · "+revisada.id:"Campus Trace · PR-01",revisada?t("CV ficticio revisado · extracción IA confirmada","Reviewed fictional CV · confirmed AI extraction"):t("Muestra sintética · resultados simulados","Synthetic sample · simulated results")],true),
  styleRow([t("Promedio mínimo","Minimum average"),80]),styleRow([t("Año de egreso","Graduation year"),2026]),styleRow([t("Habilidad","Skill"),t("SQL con evidencia","SQL supported by evidence")])
 ],columns:[{width:32},{width:58}]},
 table(t("Registro","Records"),rows),table(t("Preseleccion","Shortlist"),shortlist)
 ];
 const filters={files:{transform:{
  "xl/worksheets/sheet{id}.xml":{
   transform(xml,options){
    const count=options.sheet===t("Registro","Records")?rows.length:options.sheet===t("Preseleccion","Shortlist")?shortlist.length:0;
    return count?xml.replace("</sheetData>",'</sheetData><autoFilter ref="A1:'+(en?"I":"H")+(count+1)+'"/>'):xml;
   }
  }
 }}};
 return writeExcelFile(sheets,{features:[filters]}).toBuffer();
}
function createServer(options={}){
 const documental=require('./servicio-documental.cjs').servicioDocumental(options.iaRunner);
 return http.createServer(async(req,res)=>{
  try{
   // Local document processing is same-origin and binds only to loopback.
   if(req.headers.origin&&req.headers.origin!=="http://"+req.headers.host)return json(res,403,{error:"Origen no permitido."});
   const url=new URL(req.url,"http://localhost"),pathname=url.pathname;
   if(await documental.handle(req,res,url,json))return;
   if(req.method==="POST"&&pathname==="/api/pdf"){
    const chunks=[];let size=0;
    for await(const chunk of req){size+=chunk.length;if(size>MAX_BYTES){json(res,413,{error:"Máximo 10 MB."});return;}chunks.push(chunk);}
    const doc=await extractPdf(Buffer.concat(chunks));
    return json(res,200,{...doc,documentoId:documental.registrar(doc)});
   }
   if(req.method!=="GET")return json(res,405,{error:"Método no permitido."});
   if(pathname==="/api/excel"){
    const lang=url.searchParams.get("lang")==="en"?"en":"es";
    const id=url.searchParams.get('documento');const ficha=id?documental.ficha(id):null;
    if(id&&!ficha)return json(res,404,{error:'Confirma la ficha antes de exportarla.'});
    const output=await workbook(lang,ficha);
    res.writeHead(200,{"Content-Type":"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","Content-Disposition":'attachment; filename="campus-trace-'+(ficha?ficha.id+'-':'')+lang+'.xlsx"'});
    return res.end(output);
   }
   const relative=decodeURIComponent(pathname==="/"?"/inicio.html":pathname);
   const file=path.resolve(root,"."+relative);
   if(!file.startsWith(root+path.sep))return json(res,404,{error:"Archivo no encontrado."});
   const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".png":"image/png",".pdf":"application/pdf",".wav":"audio/wav"};
   const contents=await fs.readFile(file);
   res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});
   res.end(contents);
  }catch(error){
   if(res.headersSent)return res.end();
   json(res,error.code==="ENOENT"?404:400,{error:error.name==="PasswordException"?"PDF protegido. Carga una copia accesible.":error.message});
  }
 });
}
if(require.main===module)createServer().listen(8122,"127.0.0.1",()=>console.log("Campus Trace · http://127.0.0.1:8122"));
module.exports={createServer,extractPdf,workbook};
