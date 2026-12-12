# Plan y tareas por bloque

| Bloque | Tarea y criterio para cerrar | Estado |
|---|---|---|
| A · Descubrimiento y diseño | A1 registrar alcance y decisiones. A2 construir un recorrido operable ES/EN que conecte las vistas con el mismo lote. A3 contrastar las pantallas con RF-01 a RF-09 y documentar pendientes. | Alcance local cerrado: recorrido revisado por Dirk, ES/EN, teclado y anchos 390/1280 px comprobados. Lectores de pantalla y dispositivos físicos no acreditados. |
| B · Contrato y QA | B1 fijar diez expectativas independientes del generador. B2 ejecutar pruebas normales, revisión por ausencia, duplicado con pérdida, cita sin respaldo y fallo técnico. B3 mantener suite de regresión del mockup. | Repositorio público y suite operativos; 23 pruebas aprobadas con el producto presente. |
| C · Flujo real | C1 confirmar cuenta, tenant, Flow y créditos de Community Edition. C2 probar Agent con un caso. C3 agregar Loop, validación, evidencia y rutas de error. C4 conciliar el lote y comparar salida exportada con el contrato. | Alcance local cerrado: ejecución nominal y recuperación sintética por ID comprobadas en Cloud; corrida #7 con diez resultados directos 6/2/2, grabada y aprobada por Dirk. Caída real del proveedor y persistencia entre reinicios no acreditadas. |
| D · Entrega | D1 revisar el resultado de cada ID. D2 grabar una ejecución real con cuenta visible. D3 comprobar duración, permisos del enlace y entrega individual. | Completo en el alcance acordado: finales ES/EN 2:55 aprobados y publicados, acceso sin sesión y reproducción inicial comprobados. Dirk informó el 11 de diciembre que envió el formulario y recibió confirmación/copia de respuestas. Validación del organizador y certificado pendientes externos. Enlaces en entrega/README.md. |
| E · Portafolio | Evaluar persistencia, hosting y autenticación si se solicita una versión pública. Gemma queda apartado. | Fuera del cierre local y del video. Solo con un alcance posterior acordado. |

## Evidencia del 9 de diciembre

Suite local desde campus-trace-qa: `npm test`. Once pruebas, once aprobadas, cero omitidas en la distribución completa. Son seis pruebas de contrato y cinco de la muestra o del recorrido. Cubren transiciones locales y verificaciones de IDs; la ejecución en Automation Cloud está pendiente. Registrar cualquier nueva corrida que cambie el alcance o el resultado.

En navegador se recorrió la entrada, la ejecución en tramos y el cierre con 6 preseleccionados, 2 en revisión y 2 fuera de criterio. El balance a 375 px de ancho de ventana se mantuvo dentro del área de contenido, sin desbordamiento horizontal.


Segunda verificación del 9 de diciembre. Se fijó la precedencia académica en RF-04/05 y se comprobó la regresión antes de implementarla. La suite actual tiene 13 pruebas aprobadas. Incluye los scripts extraídos del Flow compilado con respuestas del agente controladas. La CLI generó ocho nodos y ocho conexiones. El validador dio estado Valid. En Chrome, a 390 y 1280 px, se comprobaron saludo, expediente TC-010 con los dos motivos, idioma, diálogo de acceso, Escape y entrada con Enter. A 390 px se activó movimiento reducido. Quedan por comprobar lectores de pantalla y el recorrido con un dispositivo físico.
## Evidencia del 10 de diciembre

Se completó la revisión de la sesión interrumpida. npm test terminó con 16 pruebas aprobadas y cero omitidas. El recorrido Chrome terminó correctamente a 390 y 1280 px, incluyendo carga de TC-010.pdf, recuperación de promedio 78, idioma y ayuda local. Se corrigió el cierre del navegador de prueba para evitar el bloqueo de archivos temporales. La exportación final se reabrió con un lector XLSX y se comprobaron datos numéricos, encabezados blancos, filtros, filas inmovilizadas y seis preselecciones. Los diez PDF tienen una página. Se inspeccionó el render de TC-004. write-excel-file quedó fijado en 4.1.1 y npm informó cero vulnerabilidades tras instalar esa versión.

## Cierre del bloque C nominal · 10 de diciembre

C1, C2 y C4 comprobados con la ejecución #4 en Automate: Loop y Agent reales, diez resultados adaptados 6/2/2, sin diferencias. C3 continúa parcial: recuperación por ID pendiente. Suite actual: 17 aprobadas, cero fallidas, cero omitidas. Detalles en docs/evidencia-maestro.md.

La entrega D continúa pendiente de grabación. El alcance aprobado incluye RF-11 a RF-16: documentos bilingües y Excel están comprobados localmente; extracción semántica, incorporación de PDF y conversación IA siguen pendientes. Gemma queda apartado por decisión de Dirk. Estimación orientativa del alcance completo: 70%, basada en recorrido nominal validado y estas integraciones pendientes.

RF-07 · implementación acotada: rutas de error dentro de ambos Loops, incidencias por ID, nueve resultados preservados y reintento solo de faltantes. Cloud #5 completado en 78,562 segundos con fallo sintético previo a TC-007 y recuperación al final; balance adaptado 6/2/2. Suite 19/19. Persistencia externa y caída real del proveedor no comprobadas.

Bloque PDF/asistente: 1) fijar contrato y pruebas de citas, campos ausentes, documento ajeno y límites; 2) Flow manual con entrada de texto y agente contextual; 3) puente local CLI sin credenciales en navegador; 4) revisión humana y ficha normalizada; 5) chat con historial por expediente; 6) probar los diez PDF con IA, ambos idiomas y recorrido móvil/escritorio. Los datos continúan sintéticos. Errores de proveedor no generan respuestas de sustitución.

## PDF y asistente · bloque integrado

Flow AsistenteDocumental añadido a la solución existente, compilado y validado. Texto completo, extracción con fuentes, confirmación humana, ficha normalizada y Excel propio. Chat con historial por documento mediante CLI local. Diez PDF españoles reales contrastados; inglés, dos consultas HTTP y rechazo de documento ajeno probados. Suite 22/22; navegador ES/EN, 390/1280 px y teclado con proveedor controlado. Alcance y límites en docs/pdf-asistente.md. Pendientes: revisión de Dirk, OCR, persistencia externa, endpoint de producción y video.

Revisión RF-15 con Dirk: se reprodujo respuesta de turismo fuera de función y se corrigió el contrato de alcance. Prueba de regresión antes del código falló; suite final 23/23 y navegador bilingüe móvil/escritorio aprobados. Tres chats Cloud finales válidos y PDF extraído con corrección humana de la fuente del nombre. La confirmación bloqueó la propuesta incorrecta. Detalles e incidencia intermedia de esquema en docs/pdf-asistente.md y evidencia/alcance-asistente.json. Queda la prueba de Dirk del PDF/Excel y video.
