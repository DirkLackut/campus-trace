# Ejecución nominal real · 10 de diciembre de 2026

El historial de VS Code muestra Maestro Automate y la ejecución #4 completada. El intervalo del proceso fue 18:23:00–18:24:33 de Guatemala (92,389 segundos). Se observaron diez ejecuciones de lectura, diez de evaluar y conciliar completado. El modelo configurado es GPT-4.1 mini básico.

Se exportó la traza original a tmp/maestro-pr01-2026-12-10-automate-trace.json, excluida de Git porque contiene identificadores de cuenta y ejecución. El lote adaptado sintético se conserva en evidencia/lote-automate.json.

## Método y alcance

La exportación de spans contiene respuestas reales del agente pero no valores de salida de los scripts. El adaptador QA ordena las diez respuestas por tiempo, coherente con el Loop secuencial, y vuelve a ejecutar las reglas locales del mismo Flow. Comprueba terminación, diez lecturas, diez evaluaciones y conciliación, luego compara IDs y estados con referencia.json. Este lote es una reconstrucción a partir de lecturas reales; no es una exportación directa de la variable resultados. El historial mostró resultados con diez elementos. Una comprobación futura debe comparar también todos los valores de esa variable con el lote adaptado.

Comandos desde campus-trace-qa:

```powershell
npm run verificar:traza -- ../tmp/maestro-pr01-2026-12-10-automate-trace.json ../tmp/maestro-pr01-2026-12-10-automate-lote.json
npm run verificar -- ../tmp/maestro-pr01-2026-12-10-automate-lote.json
npm test
```

Resultado: diez IDs únicos, citas literales verificadas, 6 preselecciones, 2 revisiones, 2 fuera, cero diferencias; 17 pruebas aprobadas, cero fallidas y cero omitidas.

Revisión semántica: TC-004 no acredita SQL y va a revisión; TC-008 solo acompaña una migración y sigue ambiguo; TC-009 declara una tarea propia con consultas SQL y se preselecciona; TC-010 conserva promedio insuficiente y SQL ausente. La primera corrida clasificó TC-009 ambiguo. Se aclaró RF-03 y el prompt; dos corridas posteriores dieron el balance esperado, la última en Automate.

La prueba usa resúmenes sintéticos breves. No acredita análisis de PDF completo o arbitrario, recuperación ante fallo, conversación contextual ni precisión general del modelo. Tampoco mide créditos consumidos. Es depuración Cloud, no despliegue de producción. El diseñador migró el formato del Flow y generó archivos de configuración predeterminados; se conserva el marcador Automate y el perfil Lite.

## Recuperación · bloque siguiente

Se añadieron rutas de error por expediente, registro de incidencias, segunda pasada solo de IDs pendientes y guardado idempotente. Prueba inicial de QA falló por ausencia de recuperación; tras el cambio, 19 pruebas aprobadas, cero fallidas u omitidas. La CLI comprobó la fuente sin diagnósticos, merge generó 20 nodos y 26 conexiones y validate dio Valid. El control de handles de check indicó que no había tenant CLI conectado; la ejecución se comprobó mediante la sesión de VS Code. Los avisos de Node sobre TypeScript y tipo de módulo no son diagnósticos del Flow.

Cloud #5: 78,562 segundos, fallo sintético en comprobarServicio para TC-007; manejador completado; nueve lecturas iniciales y una en lecturaReintento para TC-007. Conciliación completada, balance adaptado 6/2/2 sin diferencias. El fallo se produjo antes de invocar el agente, no fue una interrupción real del proveedor. Las rutas de error de lectura y evaluar están conectadas y verificadas estructuralmente; no se provocó un fallo real en ellas. Persistencia entre ejecuciones canceladas pendiente.

QA ahora asocia cada respuesta con el ID del iterator incluido en el input del AgentRun, compara sus campos con el candidato original y rechaza asociaciones ausentes o repetidas. Así admite TC-007 al final sin atribuirle la respuesta de otro candidato. Se mantiene el límite: reconstruye reglas, no exporta directamente resultados de ScriptTask. No admite trazas con varias respuestas del agente para el mismo ID.

Evidencia original local: tmp/maestro-recuperacion-trace.json. Lote adaptado y resumen sin identificadores de cuenta en docs/evidencia. falloDemo se restauró a false antes de la verificación nominal final.

Verificación final Cloud #6: 71,067 segundos, diez lecturas iniciales, cero pasos de incidencia o lecturaReintento ejecutados y balance adaptado 6/2/2 sin diferencias. Se comprobó falloDemo=false. Después de esa prueba, npm test volvió a dar 19 aprobadas, cero fallidas u omitidas. Traza original: tmp/maestro-nominal-final-trace.json.
