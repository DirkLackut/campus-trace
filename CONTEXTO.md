# Traza Campus · estado vigente

Actualizado el 11 de diciembre de 2026. Leer AGENTS.md, esta nota, docs/repositorios.md y specs/001-preseleccion/spec.md al retomar. La comprobación de cierre actual está en docs/cierre-2026-12-11.md.

## Cierre vigente · proyecto entregado

MERGE COMPLETADO: Dirk pidió integrar el proyecto terminado el 11 de diciembre, sustituyendo la limitación anterior de no hacer merge. Revisión previa: npm test en campus-trace-qa, 23 aprobadas, cero fallidas u omitidas; sin revisiones o hilos pendientes y checks contrato de QA aprobados. Se integraron producto #4 → #3 → #2 → main y QA #3 → #2 → #1 → main, con merge commits y comprobación del SHA esperado. Producto #1 quedó también fusionado al conservar su commit en eda5b18, resolviendo las diferencias documentales a favor del estado actual y preservando sus reglas y guía de ramas.

Integración funcional remota: producto main en 6f68cc783cdd5f52629dc8db67c588bbb093ac75 y QA main en d96b14517dafb13700be8241990b552bf91b80ae. Ambos main locales se sincronizaron por avance directo. Los árboles integrados coinciden exactamente con producto eda5b18 y QA 7541d38, las versiones revisadas antes de integrar; las actualizaciones documentales posteriores registran el cierre sin cambiar código. No se usó force push, no se borraron ramas ni se ejecutaron llamadas Cloud adicionales. No queda una autorización de merge pendiente para esta entrega.

El 11 de diciembre de 2026 Dirk informó en el chat que terminó y envió personalmente el formulario de Automate Campus Quest y recibió la confirmación/copia de sus respuestas. Solicitó guardar este cierre en README y contexto. La fuente de esta constancia es su declaración; no se abrió ni archivó el correo y no se dispone de un identificador de inscripción comprobado independientemente. No publicar datos personales del formulario o del correo.

**El alcance local acordado y su entrega están completos.** App ES/EN, Maestro real, PDF con revisión humana, asistente, Excel, evidencias y dos videos finales de 2:55 aprobados por Dirk. Última suite funcional: 23 aprobadas, cero fallidas y cero omitidas. Ambos videos publicados por Dirk en Google Drive con acceso sin sesión y reproducción inicial comprobados; enlaces en README. No pedir repetir pruebas, volver a enviar el formulario ni iniciar otra prueba cronometrada.

Siguiente paso: conservar la confirmación y mantener accesibles los videos; esperar la validación de los organizadores y la información del certificado. La recepción de respuestas no equivale a aceptación del proyecto, premio ni certificado emitido. No hay un plazo de certificado confirmado en la información oficial consultada. No programar avisos ni contactar a terceros sin solicitud de Dirk.

La entrega funcional está integrada en main de ambos repositorios. OCR, hosting, BD, autenticación de producción y persistencia externa siguen fuera del cierre acordado. Las estimaciones anteriores de 70/85% y los pendientes de grabación, aprobación, publicación, formulario y merge se conservan debajo como historial y quedan sustituidos por este cierre.

## Historial de decisiones y comprobaciones

## Decisiones aprobadas

Reto 4: diez candidatos sintéticos, Loop, Agent, reglas académicas y preselección explicable. SQL ausente o ambiguo con datos académicos válidos deriva a revisión. El incumplimiento académico tiene precedencia y conserva todos los motivos. Cada ID debe conservar exactamente un resultado; una incidencia técnica no excluye al candidato.

Dirk aprobó ES/EN, diez CV completos, carga de PDF, extracción, Excel, asistente contextual y nueva portada. UiPath es el proveedor principal; Gemma queda apartado. Método SDD adaptado por Dirk desde hello-sdd y SIGFIE. SIGFIE solo es referencia de lectura.

Commits locales por bloques autorizados, ramas codex/ y revisión por PR. Push, despliegue y entrega requieren autorización específica para el siguiente envío.

## Git comprobado

Repos públicos publicados: [producto](https://github.com/DirkLackut/campus-trace) y [QA](https://github.com/DirkLackut/campus-trace-qa). QA es un repositorio independiente dentro de campus-trace-qa, ignorado por el producto; no es submódulo. Autor local: Dirk Martinez con el correo noreply proporcionado por Dirk.

PR documental #1 en borrador. Dirk autorizó subir las ramas de ejecución y QA: producto PR #2 (https://github.com/DirkLackut/campus-trace/pull/2), QA PR #1 (https://github.com/DirkLackut/campus-trace-qa/pull/1), ambos borradores y sin merge. Commits publicados: 1e8faec, d06db06 y 7e4d5b5. El bloque siguiente se trabaja localmente en codex/recuperacion-maestro de ambos repos, sobre las ramas publicadas. Dirk autorizó después ese envío: producto PR #3 (https://github.com/DirkLackut/campus-trace/pull/3) y QA PR #2 (https://github.com/DirkLackut/campus-trace-qa/pull/2), borradores sobre las ramas de los PR anteriores. Commits f7f33dc y 8bd144b publicados. El nuevo bloque PDF/asistente está en ramas locales codex/pdf-asistente de ambos repositorios. Consultar git log para sus commits finales.

## Comprobado

- Servidor local: npm start desde campus-trace, puerto 8122. Tras reiniciar el equipo hay que iniciarlo de nuevo. La interfaz demuestra el recorrido con lecturas simuladas.
- Diez CV españoles y diez traducciones inglesas de una página. Extracción PDF con texto y campos académicos explícitos. Excel bilingüe con tres hojas, filtros, números y filas inmovilizadas.
- Suite: 23 aprobadas, cero fallidas y cero omitidas. Navegador verificado previamente a 390 y 1280 px en ambos idiomas.
- Ejecución real #4 en Maestro Automate completada el 10 de diciembre, 18:23:00–18:24:33 de Guatemala: diez lecturas, diez evaluaciones y conciliación completada. GPT-4.1 mini. Balance adaptado: 6 preselecciones, 2 revisiones, 2 fuera; cero diferencias con la referencia. Ver docs/evidencia-maestro.md.
- Se aclaró la instrucción SQL: desarrollar un tablero con consultas SQL acredita uso personal; acompañar al equipo en una migración sigue ambiguo. Ejecutar solo lectura falló porque la entrada depende del Loop; el flujo completo sí funciona.
- Se convirtió el diseñador de Orchestrate a Automate. Conservar .maestro_automate y perfil Lite al recompilar desde SDK.

## Pendientes y siguiente bloque

1. RF-07: rutas de error conectadas, incidencias por ID, continuidad del lote y un reintento de pendientes implementados. Cloud #5 recuperó TC-007 después de un fallo sintético antes del agente; diez resultados, balance adaptado 6/2/2. Pendientes: caída real del proveedor y persistencia tras cancelar o reiniciar una instancia. falloDemo=false en la versión final.
2. RF-12/13: PDF completo integrado con AsistenteDocumental. Diez PDF españoles reales dan 6/2/2 con campos y citas comprobados. Revisión humana confirma campos y fuentes antes de crear ficha PDF con resultado por reglas y Excel propio. Los diez ejemplos PR-01 permanecen una muestra fija. Documento ajeno rechazado. OCR pendiente. Ver docs/pdf-asistente.md.
3. RF-15: chat integrado con UiPath mediante la sesión local de CLI, historial por documento y fuentes por página. Se comprobaron dos preguntas reales vía API. La guía local permanece en un apartado identificado. El transporte es depuración Cloud, una consulta simultánea; cada llamada puede consumir cuota. Persistencia y endpoint de producción pendientes.
4. RF-10: grabación real, montaje y narración inglesa. El correo aportado señala el 12 de diciembre a las 17:59 de Nicaragua; confirmar formulario antes de enviar.
5. Medir créditos antes/después de otra prueba. Las capturas del plan no acreditan consumo por ejecución ni acceso ilimitado.

Estimación orientativa del alcance ampliado: 85%. La ejecución nominal está validada; el porcentaje no representa aprobación del reto ni precisión sobre CV arbitrarios. El recorrido integrado de PDF y asistente ya está listo para la revisión de Dirk en http://127.0.0.1:8122/documentos.html. Los cambios nuevos tienen commits locales; requieren autorización antes de otro push.

## Cierre solicitado antes de la prueba de Dirk

Dirk pide cerrar el alcance sin módulos nuevos y confirma que no se añada una BD si no hace falta. La demo no la necesita: SQL continúa como habilidad del CV, sin introducir una BD SQL. Vercel y controles de producción se plantean solo si después se acuerda una versión pública; no bloquean el video. Acceso actual: demostración sin credenciales. Movimiento actual: saludo escrito y apariciones breves con reducir movimiento. No hay sonidos activos; la recomendación es no añadirlos para este cierre.

README y docs/recorrido-de-revision.md se revisaron para quitar referencias antiguas a 16 pruebas, repos pendientes y ejecución real pendiente. docs/cierre-demo.md concreta el cierre y distingue estado actual de propuestas. Un formulario generador de CV es una posibilidad futura; no se implementa en este bloque. La prueba puede empezar con cualquiera de los diez CV completos y el asistente, o cargar un PDF ficticio propio. El siguiente paso es recoger los comentarios de Dirk y corregir el recorrido antes de grabar.

## Decisión vigente tras revisar el formulario

Dirk aportó el texto completo visible del formulario y decidió mantener el proyecto local al no exigirse una app pública. Esta decisión sustituye el objetivo anterior de preparar una demo alojada. No añadir Vercel, BD, login de producción ni endpoint público a este cierre. El enlace compartible requerido es el video, no localhost. GitHub conserva código y evidencias como apoyo.

El formulario aportado pide datos personales/académicos, correo de Community verificado por código, condición de estudiante, reto elegido y enlace al video de hasta tres minutos con cuenta visible y ejecución completa. Termina con tres preguntas cronometradas: tres minutos desde Iniciar, guardado automático y respuestas no modificables tras enviar. No se inició ese bloque ni se envió el formulario. No aparece un campo obligatorio de demo web, GitHub o descripción en el texto aportado.

Avance orientativo del alcance local: 85%. El siguiente paso es la prueba de Dirk, corrección de problemas observados, revisión final y grabación/montaje del video. OCR, persistencia externa y despliegue quedan fuera del cierre acordado.

## Revisión guiada de Dirk · asistente

Dirk recorrió el lote 10/10 y derivó TC-004 y TC-008. El chat explicó correctamente TC-010 y el supuesto de promedio 90 manteniendo el real 78. La pregunta de turismo mostró una desviación de alcance. Se corrigió RF-15 en la spec, prompt y servidor: clasificación booleana obligatoria, negativa fija ES/EN sin citas y turnos rechazados fuera del historial. Tres consultas reales finales pasaron (turismo, mixta EN, supuesto pertinente). PDF TC-010 extrajo los campos correctos, propuso una fuente de nombre incorrecta y la confirmación la bloqueó; corrección humana a la cita «Elena Vargas» comprobada con la misma salida real. No esconder esta necesidad de revisión. Hubo antes un fallo de esquema por señal omitida; prompt reforzado y nueva versión comprobada. Evidencia: docs/evidencia/alcance-asistente.json y docs/pdf-asistente.md.

23 pruebas locales aprobadas; navegador ES/EN 390/1280 y teclado. Preseleccion no cambió; lote guardado verificado sin repetir la ejecución real. Servidor actualizado PID 18724, http://127.0.0.1:8122/documentos.html HTTP 200. El reinicio perdió el historial temporal del servidor; refrescar la página. Siguiente paso para Dirk: cargar el PDF ficticio, analizar, revisar campos y citas, confirmar ficha y descargar Excel. Commits locales de esta corrección aún no publicados; no hacer push ni merge sin la autorización específica.

## Cierre comprobado el 11 de diciembre

La prueba principal de Dirk del PDF y Excel ya terminó: capturas con nombre/citas correctos, ficha PDF-21BBAFC1 fuera de criterio y libro de una candidata con preselección vacía. No pedir repetirla. Hoy pasaron 23/23 pruebas, ambos lotes guardados y navegador ES/EN a 390/1280 con teclado. Sesión UiPath válida; servidor estaba apagado y se inició oculto con PID 14532, tres páginas HTTP 200. Diseñador nativo abierto en Preseleccion.flow, Maestro Automate y depuración disponibles. No se ejecutó nuevamente IA durante esta revisión.

Formulario leído en vivo sin rellenar ni iniciar temporizador: requiere video máximo tres minutos, cuenta visible, ejecución completa y enlace accesible. No exige demo alojada. Evento sigue con cabecera 12 de diciembre 23:59 UTC (17:59 Guatemala) y cuerpo desactualizado; formulario sin fecha visible. No afirmar que la inconsistencia de fechas está resuelta.

Estado: app local revisada para grabación; video y envío todavía pendientes. No se encontró grabación final en el proyecto. OBS instalado. Guion inglés concreto en docs/guion-video-en.md; informe de pruebas y pendientes en docs/cierre-2026-12-11.md. GitHub PR producto #3 y QA #2 siguen borradores abiertos sin merge; seis commits locales de producto y dos de QA posteriores a sus ramas publicadas, más la documentación de hoy. Publicar requiere autorización específica; no frenar la preparación local por ello. Siguiente trabajo: captura real de Maestro, montaje y revisión del video, autorización de publicación, enlace comprobado y formulario; no iniciar la prueba de tres minutos antes de tener video listo.

Dirk autorizó después subir ambas ramas codex/pdf-asistente y abrir borradores sin merge. Publicadas: producto PR #4 https://github.com/DirkLackut/campus-trace/pull/4 y QA PR #3 https://github.com/DirkLackut/campus-trace-qa/pull/3, con base codex/recuperacion-maestro. Producto incluía d6e1170 y QA 7541d38 al abrirlos. El conector devolvió 403 al crear PR; se usó la sesión Git local sin exponerla. Los dos PR se adjuntaron al chat. Esta autorización cubre también registrar el resultado de esta publicación en la misma rama. No hay autorización de merge ni de envío del formulario.

## Video ya preparado · último estado vigente

AMBOS ENLACES COMPROBADOS: Dirk compartió después el español https://drive.google.com/file/d/1uMX4mIl2h0wd8NTesDHdBwfWrpwtC8jw/view?usp=drive_link. Acceso sin sesión, nombre Campus-Trace-final-es.mp4, duración 2:55 y reproducción hasta 0:15 con subtítulos españoles verificados. Ambos enlaces quedan en README; las comprobaciones remotas son iniciales, sin reproducción completa ni hash remoto. Formulario releído en vivo: mismos campos, un enlace y Reto 4 disponible. Dirk dice expresamente que él rellenará y enviará; pide guía y documentación completa. No rellenar, iniciar temporizador ni enviar en su nombre. El siguiente paso es guiar sus datos reales y pegar el enlace inglés en una única participación. Esta nota sustituye el pendiente español del historial inferior.

PUBLICACIÓN POSTERIOR: Dirk eligió Google Drive y compartió https://drive.google.com/file/d/17xUxlMVzZCvrkG4FuGDSTmWNF97LV8Jt/view?usp=drive_link. El 11 de diciembre se comprobó acceso sin sesión, nombre Campus-Trace-final-en.mp4, duración 2:55 y reproducción hasta 0:05 con subtítulos ingleses. No se revisó toda la reproducción remota ni el hash remoto. Enlace registrado en README y entrega; recibir y comprobar enlace español y completar formulario son los siguientes pasos. No iniciar el bloque cronometrado ni enviar sin Dirk. Ambos videos ya están aprobados por él; esta nota sustituye los pendientes de aprobación o de publicación inglesa que aparecen en el historial inferior.

APROBACIÓN POSTERIOR: Dirk dijo «Sí me gustan» sobre ambos finales y pidió pasos para OneDrive/formulario y confirmar GitHub. Su revisión queda aprobada. Se encontraron tres commits locales posteriores a origin/codex/pdf-asistente (0bbddde, aee578e y 8eb94ee). Se completa su publicación en la misma rama y PR en borrador ya autorizados; no hacer merge. El README público ya no enlaza MP4 ignorados como si estuvieran en GitHub. Falta que Dirk suba los videos, compruebe el enlace y entregue el formulario; cuando comparta la URL, añadirla al README y registrar el envío solo tras evidencia de confirmación.

FINAL VIGENTE: entrega/Campus-Trace-final-es.mp4 (Laura, subtítulos ES) y Campus-Trace-final-en.mp4 (Zira, subtítulos EN) terminados y verificados: ambos 175.00 s/2:55, 1920×1080/30, H.264/AAC estéreo 48 kHz. Logo animado inicial/final, música original baja, ejecución #7 íntegra y app/PDF/asistente reales. SRT incorporados a imagen y separados, guiones, preview y montaje-final.json con SHA/tamaño. Duración comprobada también por caja mvhd; decodificación completa de ambos sin errores; fotogramas legibles revisados. Audio técnico ES media −21.9/pico −4.0 dB, EN −22.1/−3.7. No afirmar haber escuchado audio; reproducción del propietario pendiente. Suite de este bloque 23/23. Nada subido a OneDrive ni formulario enviado. Siguiente paso: que Dirk abra los dos MP4 finales, suba las versiones que desee, compruebe acceso del enlace y complete su formulario. No pedir repetir pruebas de la app.

Dirk aprobó la muestra de estilo y autorizó producir finales ES/EN bajo tres minutos, con logo inicial/final, música baja, app/PDF/asistente y subtítulos incorporados en cada idioma. Solicitó primero dos voces de unos 15 s; se prepararon A Laura y B Pablo (ambas es-ES), con MP3 y MP4 subtitulados. Eligió expresamente A, Laura. Inglés: Zira en-US. Producción nueva en tmp/video/render-final.cjs y voces en final-narracion.json, sin servicios de pago. Plan concreto y transiciones en entrega/videos-finales.md. Montaje objetivo 175 s; no publicar ni enviar formulario por esta autorización.

Se grabó de nuevo la app real (Chrome/OBS) en tmp/video/2026-12-11 20-37-36.mp4: carga de Elena-Vargas.pdf, extracción, análisis real, citas contrastadas, confirmación PDF-CB620B2F y consulta real al asistente explicando 78 y falta de SQL. La toma incluye esperas privadas y diálogo de archivo que no se usan en el montaje. OBS quedó detenido y ambos canales del mezclador restaurados. Maestro final reutiliza íntegro el tramo nativo 22–117 de la corrida #7 a velocidad 1×; reencuadre 80–105 y sin cortes dentro de la ejecución. Se preparan Campus-Trace-final-es.mp4 / final-en.mp4 con SRT y guiones. Render y revisión de los MP4 aún en curso al escribir este registro.

Petición posterior: Dirk quiere primero una muestra de máximo 15 segundos, inspirada en su video anterior (WhatsApp Video 2026-12-11 at 20.03.26.mp4, Downloads), con animación supercorta de nuestro logo al inicio/final y música melódica suave/rítmica. Se preparó entrega/Campus-Trace-muestra-estilo-15s.mp4, 14.8 s a 720p/30, con capturas existentes, fundidos de 240 ms y desplazamiento del asistente. Base instrumental original sintetizada a 96 BPM; no se reutilizó audio/metraje ajeno, ni se cobró servicio generativo. Docs entrega/muestra-estilo.md y JSON; render en tmp/video/muestra-estilo.py. Revisar estilo con Dirk antes del montaje final con navegación y Maestro. El video anterior no se reemplaza; nada publicado ni enviado. Suite QA del bloque: 23/23.

Revisión posterior de Dirk: le gusta parcialmente; pide traducción hablada, justificación editorial y explicación de por qué no se ve la app ni se usó HyperFrames. Audio español local en entrega/Campus-Trace-narracion-es.mp3 (1:59, Helena Desktop), texto en narracion-es.txt. No se sustituyó la pista del video. docs/revision-video.md distingue investigación previa de fuentes consultadas ahora, reconoce el ensayo HyperFrames/FFmpeg no realizado y propone una segunda versión con navegación. Video aún sin aprobación ni publicación; no pedir repetir pruebas funcionales ya completadas.

Se capturó Maestro #7 real en OBS, sin micrófono ni sonido de escritorio. Terminó correctamente: diez lecturas y conciliación, resultados 6/2/2 copiados directamente de resultados y comparados con QA. Instancia fe5732fb-7dd9-4ea0-8be0-aadce0d9c0d2. Evidencia directa en docs/evidencia/lote-video-real.json; ya no queda pendiente comparar esas variables para esta corrida. El diseñador generó cuatro flags isOverridable y bindings vacío del proyecto documental; se conservan como salida oficial.

MP4 local: entrega/Campus-Trace-demo-en.mp4, 176.02 segundos, 1920×1080, 30 fps, 5 533 791 bytes. Narración inglesa local Microsoft Zira Desktop, rótulos y correo oculto. Se mantiene continuo a velocidad 1× el tramo original 14–143, que contiene toda la ejecución real. Se reenmarca parte del seguimiento y se cortan esperas posteriores. Video centrado en el Flow obligatorio; no incluye el extra PDF/Excel. El original privado sigue en tmp/video/2026-12-11 19-15-10.mp4. FFmpeg se descargó como wheel PyPI imageio-ffmpeg 0.8.2 a tmp, sin instalación global ni servicios de voz de pago.

Comprobaciones: decodificación completa sin errores; duración 2:56.02; fotogramas de título, cuenta, progreso, resultados y cierre revisados; pico de audio −4.4 dB. Subtítulos y narración en entrega; SHA y segmentos en entrega/montaje.json. Suite final 23/23. Quedan aprobación visual/auditiva de Dirk, publicación del video, comprobar acceso por enlace y completar el formulario sin iniciar el quiz antes de tiempo. No se ha publicado video ni enviado formulario. No afirmar 100% de entrega hasta cerrar esos pasos.
