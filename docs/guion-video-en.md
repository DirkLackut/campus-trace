# Guion inglés · versión preparada el 11 de diciembre

Actualización: este es el guion preparatorio de la primera edición. Los textos narrados de las versiones finales de 2:55 están en entrega/Campus-Trace-final-en-guion.txt y entrega/Campus-Trace-final-es-guion.txt; subtítulos incorporados y SRT en cada idioma. Montaje con app/PDF/asistente y transiciones en entrega/videos-finales.md.

Documento preparatorio. El montaje ya realizado y el texto efectivamente narrado se conservan en entrega/montaje.json y entrega/narracion-en.txt; duración final 2:56.02. Se priorizó mostrar completo el Flow real y sus resultados. El extra PDF/Excel no se incluyó en el metraje final.

Guion de trabajo para una grabación real; no constituye evidencia de una toma ya realizada. Objetivo: 2:45–2:58, nunca más de 3:00. Los tiempos se ajustan a la duración de la toma; no montar una animación que suplante la ejecución. La ejecución normal anterior tardó 71 segundos, sin garantizar la duración de la siguiente.

| Tramo | Imagen real | Narración propuesta |
| --- | --- | --- |
| 0:00–0:18 | Nombre de cuenta Community legible y lienzo Maestro Automate; recortar u ocultar correo | “This is Campus Trace, my university internship screening workflow for Challenge Four. I built it with UiPath Maestro Automate Community Edition. All ten candidates and their résumé summaries are fictional.” |
| 0:18–0:35 | Entrada y criterios, antes de iniciar | “The sample vacancy requires an average of at least eighty out of one hundred, graduation in twenty twenty-six, and evidence of personal SQL use. Each candidate has a stable identifier.” |
| 0:35–2:10 | Pulsar Ejecutar depuración y mostrar inicio, Loop, Agent y final de una misma ejecución | “The loop processes each candidate individually. The AI agent reads the résumé summary and returns SQL evidence with an exact quote. Explicit rules check the academic criteria and calculate the outcome. Missing or ambiguous SQL evidence goes to human review when the academic criteria are met. A technical error is recorded by candidate ID; the workflow preserves valid results and retries missing candidates once. Reconciliation prevents closing the batch with missing or duplicate outcomes.” |
| 2:10–2:35 | Estado Completed, salida real y diez resultados; ajustar narración al resultado observado | “This run has ten outcomes. [Confirm the actual counts before recording: six shortlisted, two requiring review, and two outside the criteria.] One candidate has an average of seventy-eight and no SQL evidence, so both reasons are retained. Review cases remain identifiable.” |
| 2:35–2:50 | Breve toma propia del PDF, ficha revisada y Excel; si falta tiempo, omitir este extra | “The local companion app also extracts text from fictional PDFs, asks UiPath for proposed fields and sources, requires human confirmation, and exports a formatted Excel workbook. Its sample workspace is a visual simulation.” |
| 2:50–2:58 | Regreso a salida real y cierre | “Campus Trace keeps an outcome and a reason for every record, while leaving uncertain evidence for human review.” |

El texto entre corchetes es una instrucción de edición, no se lee literalmente ni se da por cierto antes de observar la toma. Si la ejecución produce otro resultado, revisar la discrepancia y actualizar la narración. No reemplazar sus resultados por el balance simulado.

Antes de exportar: nombre de cuenta legible; ejecución completa; datos ficticios explicados; Loop/Agent reconocibles; sonido inteligible si se añade voz; correo recortado u oculto; ninguna contraseña, token ni notificación privada. Conservar el original de la captura. No publicar hasta revisar la versión final y obtener autorización.

Descripción breve opcional, solo si el formulario o la plataforma de video la solicita:

> Campus Trace screens ten fictional internship candidates with UiPath Maestro Automate Community Edition. A sequential loop calls an AI agent for SQL evidence; explicit rules evaluate academic criteria, preserve reasons, and produce a shortlist with human-review cases. ID reconciliation and one retry protect batch integrity. A local companion app adds PDF review, source quotes, a contextual assistant and Excel exports.
