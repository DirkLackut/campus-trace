const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const context=vm.createContext({});
for(const file of ["muestra.js","perfiles.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"diseno",file),"utf8"),context);
module.exports=JSON.parse(vm.runInContext("JSON.stringify(muestraCampus)",context));
