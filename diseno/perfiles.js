const perfilesCampus = [
 ["Valeria Ríos","Ingeniería de Sistemas","Análisis de ventas","Practicante de datos","Limpieza de registros y seguimiento de métricas comerciales.","SQL, Excel, Power BI"],
 ["Mateo Duarte","Ingeniería Industrial","Reportes semanales","Auxiliar de operaciones","Documentación de indicadores y validación de entregas.","SQL, Python, Excel"],
 ["Lucía Pineda","Estadística Aplicada","Series de tiempo","Asistente de investigación","Preparación de conjuntos de datos y visualización de tendencias.","SQL, R, estadística descriptiva"],
 ["Daniela Vega","Administración de Empresas","Inventario de suministros","Auxiliar de inventario","Organización de entradas y salidas mediante hojas de cálculo.","Excel, tablas dinámicas, documentación"],
 ["Andrés Solís","Ingeniería de Sistemas","Inventario de laboratorio","Asistente de laboratorio","Control de activos y elaboración de reportes de disponibilidad.","SQL, Git, Excel"],
 ["Camila Torres","Contabilidad y Finanzas","Conciliación de movimientos","Auxiliar de conciliación","Revisión de movimientos y documentación de diferencias.","SQL, Excel, contabilidad"],
 ["Diego Molina","Ingeniería Industrial","Validación de indicadores","Practicante de calidad","Comprobación de datos y elaboración de listas de control.","SQL, Excel, control de calidad"],
 ["Sofía Castillo","Administración de Empresas","Migración de registros","Asistente de documentación","Registro de acuerdos y seguimiento de actividades del equipo técnico.","Documentación, Excel, coordinación"],
 ["Gabriel Méndez","Ingeniería de Sistemas","Tablero de seguimiento","Desarrollador de proyecto académico","Diseño de indicadores y presentación de resultados al equipo.","SQL, Power BI, Git"],
 ["Elena Vargas","Administración de Empresas","Control de calidad","Auxiliar de control","Registro de incidencias y verificación manual de hojas de cálculo.","Excel, revisión documental, organización"]
];
// Curated translations of the fictional source. They do not add qualifications.
const perfilesCampusEN = [
 ["Systems Engineering","Sales analysis","Data intern","Cleaned records and tracked business metrics.","SQL, Excel, Power BI","I built SQL queries to analyze sales."],
 ["Industrial Engineering","Weekly reports","Operations assistant","Documented indicators and checked deliveries.","SQL, Python, Excel","I automated SQL queries and weekly reports."],
 ["Applied Statistics","Time series","Research assistant","Prepared datasets and visualized trends.","SQL, R, descriptive statistics","I wrote SQL to group time series."],
 ["Business Administration","Supply inventory","Inventory assistant","Organized incoming and outgoing items using spreadsheets.","Excel, pivot tables, documentation","I prepared inventory reports in Excel."],
 ["Systems Engineering","Laboratory inventory","Laboratory assistant","Tracked assets and prepared availability reports.","SQL, Git, Excel","I queried inventories with SQL."],
 ["Accounting and Finance","Transaction reconciliation","Reconciliation assistant","Reviewed transactions and documented discrepancies.","SQL, Excel, accounting","I used SQL to reconcile transactions."],
 ["Industrial Engineering","Indicator validation","Quality intern","Checked data and prepared checklists.","SQL, Excel, quality control","I validated reports using SQL queries."],
 ["Business Administration","Record migration","Documentation assistant","Recorded agreements and tracked the technical team's activities.","Documentation, Excel, coordination","I accompanied the team during an SQL migration."],
 ["Systems Engineering","Monitoring dashboard","Academic project developer","Designed indicators and presented results to the team.","SQL, Power BI, Git","I developed a dashboard using SQL queries."],
 ["Business Administration","Quality control","Control assistant","Logged issues and manually checked spreadsheets.","Excel, document review, organization","I prepared spreadsheets for quality control."]
];
muestraCampus.forEach((c,i)=>{
 const [nombre,carrera,proyecto,puesto,perfil,habilidades]=perfilesCampus[i];
 Object.assign(c,{
  nombre,carrera,proyecto,puesto,perfil,habilidades,
  correo:c.id.toLowerCase()+"@example.org",
  universidad:"Universidad Horizonte · institución ficticia",
  periodo:"Febrero–noviembre "+(c.egreso-1),
  experiencia:perfil+" Elaboré una guía de trabajo para que otra persona pudiera repetir las verificaciones.",
  logro:"Presenté un informe de resultados con incidencias, criterios de revisión y propuestas de seguimiento.",
  cursos:["Análisis de datos aplicado","Comunicación de resultados"],
  idiomas:"Español nativo · Inglés intermedio",
  cvTexto:[nombre,"Contacto: "+c.id.toLowerCase()+"@example.org","Perfil: "+perfil,"Formación: "+carrera,
   "Universidad Horizonte. Promedio: "+c.promedio+"/100. Egreso: "+c.egreso,
   "Experiencia: "+puesto+". "+perfil,"Proyecto: "+proyecto+". "+c.resumen,
   "Habilidades: "+habilidades,"Idiomas: Español nativo; Inglés intermedio"].join("\n")
 });
 const [degree,project,role,profile,skills,quote]=perfilesCampusEN[i];
 c.en={
  carrera:degree,proyecto:project,puesto:role,perfil:profile,habilidades:skills,resumen:quote,
  universidad:"Universidad Horizonte · fictional institution",periodo:"February-November "+(c.egreso-1),
  experiencia:profile+" I wrote a work guide so another person could repeat the checks.",
  logro:"I presented a results report covering issues, review criteria and follow-up proposals.",
  cursos:["Applied data analysis","Communicating results"],idiomas:"Native Spanish · Intermediate English",
  cvTexto:[nombre,"Contact: "+c.correo,"Profile: "+profile,"Education: "+degree,
   "Universidad Horizonte. Average: "+c.promedio+"/100. Graduation: "+c.egreso,
   "Experience: "+role+". "+profile,"Project: "+project+". "+quote,
   "Skills: "+skills,"Languages: Native Spanish; Intermediate English"].join("\n")
 };
});
