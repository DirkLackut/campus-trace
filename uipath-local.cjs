const {spawn}=require('node:child_process');
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os');
const {randomUUID}=require('node:crypto');
const solution=path.join(__dirname,'PreseleccionSolution');
const cli=()=>process.env.CAMPUS_UIP_CLI||path.join(process.env.APPDATA||path.join(os.homedir(),'AppData','Roaming'),'npm','node_modules','@uipath','cli','dist','index.js');
function command(args){
 return new Promise((resolve,reject)=>{
  const child=spawn(process.execPath,[cli(),...args],{cwd:solution,shell:false,windowsHide:true,env:{...process.env,UIPATH_CLI_DISABLE_VERSION_SYNC:'1',UIPATH_CLI_DISABLE_AUTOINSTALL:'1'}});
  let output='',stderr='';
  const timer=setTimeout(()=>{child.kill();reject(Error('UiPath tardó más del límite local. Revisa la instancia antes de volver a enviar.'));},600000);
  child.stdout.on('data',c=>{output+=c;if(output.length>4e6)child.kill();});child.stderr.on('data',c=>{stderr=(stderr+c).slice(-16000);});
  child.on('error',()=>{clearTimeout(timer);reject(Error('No se pudo iniciar la CLI local de UiPath.'));});
  child.on('close',code=>{
   clearTimeout(timer);let result;
   try{result=JSON.parse(output);}catch{reject(Error('UiPath no devolvió un resultado válido. Comprueba la sesión local.'));return;}
   if(code!==0||result.Result!=='Success'){reject(Error('La ejecución de UiPath no terminó correctamente. Revisa la sesión y el historial antes de reintentar.'));return;}
   resolve(result.Data);
  });
 });
}
let busy=false;
async function ejecutar(solicitud){
 if(busy)throw Error('Ya hay una consulta de UiPath en curso. Espera su resultado.');
 busy=true;
 const dir=path.join(__dirname,'tmp','ia',randomUUID());
 try{
  await fs.mkdir(dir,{recursive:true});const input=path.join(dir,'entrada.json');
  await fs.writeFile(input,JSON.stringify({solicitud:JSON.stringify(solicitud)}));
  await command(['solution','resources','refresh','--solution-folder',solution,'--output','json']);
  const data=await command(['maestro','flow','debug','AsistenteDocumental','--inputs','@'+input,'--timeout','540','--summary','--output','json']);
  await fs.writeFile(path.join(dir,'resultado.json'),JSON.stringify(data,null,2));
  if(data.finalStatus!=='Completed'||data.failed?.length)throw Error('El agente no completó la consulta. Revisa la instancia de UiPath.');
  const result=data.outputs?.analisis??data.variables?.globals?.analisis;
  if(!result||typeof result!=='object')throw Error('UiPath no devolvió el análisis esperado.');
  return result;
 }finally{busy=false;}
}
module.exports={ejecutar};
