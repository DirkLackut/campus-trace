# Videos finales · edición bilingüe

Dirk aprobó la muestra de estilo de 14.8 segundos y eligió A, Microsoft Laura (es-ES), para la narración española. Solicitó dos videos completos, subtítulos visibles en el idioma de cada narración, música baja, logo al abrir/cerrar y app/PDF/asistente dentro del límite de tres minutos. La versión inglesa usa Microsoft Zira (en-US). Son voces locales de Windows; no se generó un avatar o presentador corporal.

Archivos preparados en esta carpeta: Campus-Trace-final-es.mp4 y Campus-Trace-final-en.mp4. Ambos duran 2:55.00 al redondear a centésimas, con casi cinco segundos de margen bajo el máximo. La lectura independiente de la caja MP4 mvhd registra 175.001667 segundos: unos 1.7 ms de ajuste del contenedor, por debajo de un fotograma, sin cortar voz. Los subtítulos van incorporados a la imagen para que funcionen en OneDrive y también se conservan en archivos .srt. Guiones y decisiones de montaje se guardan junto a los videos.

## Montaje y transiciones

| Tiempo del montaje | Contenido | Transición aplicada |
|---|---|---|
| 0:00–0:02 | Trazado breve del logo y nombre del proyecto | Animación de las tres rutas originales del símbolo |
| 0:02–0:09 | Portada real de la app | Fundido breve desde el logo |
| 0:09–0:17 | Cuenta Community legible y correo oculto | Fundido breve entre presentación y Maestro |
| 0:17–1:52 | Ejecución real #7 de Maestro completa | Sin cortes, fundidos ni aceleración; solo cambio de encuadre del seguimiento entre 1:15–1:40 |
| 1:52–2:07 | Variables reales y balance 6/2/2 | Fundido después de que la ejecución ya terminó |
| 2:07–2:31 | PDF cargado, texto extraído, citas, confirmación y ficha | Fundidos entre extracción, revisión y resultado; se omiten esperas y el diálogo de archivos |
| 2:31–2:51 | Pregunta al asistente y respuesta real con fuentes | Fundido que omite la espera de la consulta |
| 2:51–2:55 | Mismo logo y cierre en el idioma de la versión | Animación corta y salida suave |

Los fundidos entre tomas usan 120 ms de salida y 120 ms de entrada, unos 240 ms en conjunto. El contenido se presenta en un marco con sombra suave y paleta propia. La banda inferior reserva espacio para los subtítulos y deja visible la captura. La música es la composición instrumental original de 96 BPM de la muestra, extendida de manera continua; su objetivo de mezcla es −28 LUFS frente a −17 de voz.

La corrida de Maestro utiliza el original del 11 de diciembre a las 19:15:10, segundos 22–117 a velocidad 1×: contiene el inicio y final reales (aproximadamente 27–111), los diez Agent y la conciliación de la misma instancia. El tramo 80–105 se reencuadra para hacer legible la traza mientras el lienzo no estaba centrado. No se oculta tiempo de la ejecución. El balance y los seis IDs se obtienen de la exportación directa verificada, no de la web simulada.

La app se volvió a grabar con Chrome y OBS a las 20:37:36. PDF ficticio Elena-Vargas.pdf extraído; análisis real de UiPath con nombre, 78 y 2026 y fuentes contrastadas; ficha PDF-CB620B2F confirmada. Consulta real: «¿Por qué Elena queda fuera de criterio? Cita el PDF y explica qué evidencia de SQL falta.» Respuesta observada: promedio 78 inferior a 80 y ausencia de evidencia de uso personal de SQL; cita nombre/formación y promedio/egreso. Esta ficha individual no modifica el lote nominal de diez. Las dos versiones usan esa misma captura española del CV y la app; narración, rótulos y subtítulos sí corresponden al idioma de cada versión. Se conservan las fuentes originales en español.

La grabación de ventana evita capturar otras apps. Escritorio y micrófono se silenciaron solo en OBS durante la toma; se restauraron después y se comprobó que la grabación terminó. Los originales permanecen privados e ignorados en tmp/video. El MP4 anterior se conserva como primera edición; los nuevos archivos tienen «final» en el nombre. No se ha publicado nada en OneDrive ni se ha enviado el formulario.

## Verificación y entrega

Durante este bloque, suite completa QA: 23 aprobadas, cero fallidas u omitidas. No se cambiaron reglas, Flow, agente ni app. El render comprobó duración de voz sin truncar palabras, secuencia continua de Maestro, diez IDs/estados contra referencia.json, subtítulos sin solaparse y decodificación íntegra de ambos MP4. Se revisaron fotogramas de logo, cuenta, ejecución, seguimiento, resultados, PDF y asistente en ambos idiomas. Nombre de cuenta visible y correo cubierto; textos legibles sin desbordes en las muestras. Español: 8 401 005 bytes, media −21.9 dB y pico −4.0 dB. Inglés: 8 275 586 bytes, media −22.1 dB y pico −3.7 dB. Dirk aprobó ambos videos en el chat después de recibirlos; la aprobación del propietario queda registrada. Los controles técnicos no implican que el asistente haya escuchado el audio. Metadatos y SHA-256 en montaje-final.json.

Después de revisar la reproducción, subir ambos MP4 a OneDrive. Compartir el enlace directo al video elegido para el formulario con «Cualquier persona con el enlace puede verlo» y comprobarlo sin permisos de propietario. Conservar la otra versión como alternativa. Tener listos el enlace y los datos reales antes de iniciar la prueba cronometrada. Publicación, permisos y envío no se han ejecutado automáticamente.
