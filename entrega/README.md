# Videos finales para entrega

**Entrega completada el 11 de diciembre de 2026, según informó Dirk en el chat:** formulario enviado y confirmación/copia de respuestas recibida. Después se recibió e inspeccionó el certificado de participación **ACQ260571**, emitido en diciembre de 2026; [documentos de constancia](../docs/participation/README.md). El alcance local acordado y la participación están cerrados. Conservar los videos accesibles y la confirmación privada. La selección de premios es independiente.

**Usar estos dos archivos nuevos**, preparados con el estilo y la voz elegidos por Dirk:

| Versión | Archivo local | Duración |
|---|---|---|
| Español · Laura · subtítulos ES | `Campus-Trace-final-es.mp4` | 2:55.00 |
| Inglés · Zira · subtítulos EN | `Campus-Trace-final-en.mp4` | 2:55.00 |

**[Video final inglés en Google Drive · 2:55](https://drive.google.com/file/d/17xUxlMVzZCvrkG4FuGDSTmWNF97LV8Jt/view?usp=drive_link).** Este es el enlace recomendado para el campo de video del formulario. **[Video final español · 2:55](https://drive.google.com/file/d/1uMX4mIl2h0wd8NTesDHdBwfWrpwtC8jw/view?usp=drive_link)** disponible como alternativa.

Comprobado el 11 de diciembre de 2026 sin iniciar sesión: nombres Campus-Trace-final-en.mp4 y Campus-Trace-final-es.mp4, duración visible 2:55 en ambos y reproducción hasta 0:05 (EN) y 0:15 (ES), con subtítulos en el idioma correspondiente. No se comprobó toda la reproducción remota ni el hash de los archivos remotos.

Ambos: 1080p, 30 fps, música instrumental original baja, logo animado al inicio/final, ejecución completa de Maestro, app, PDF y asistente reales. Los subtítulos están incorporados a la imagen; los SRT y guiones se guardan por separado. Metadatos y SHA-256 locales en montaje-final.json. MP4 locales ignorados por Git. Sus nombres no son enlaces de descarga en GitHub.

[Tiempos exactos, transiciones, fuentes y comprobaciones](videos-finales.md). Los dos videos pasaron decodificación completa y revisión de fotogramas; la última suite funcional terminó 23/23. Dirk aprobó ambos videos en el chat y eligió Google Drive para publicarlos. [Pasos de publicación y formulario](pasos-onedrive.md), conservados como referencia del recorrido ya realizado.

Las dos muestras de voz de 14.8 s permanecen como Campus-Trace-voz-A-es.mp3 (Laura, elegida) y Campus-Trace-voz-B-es.mp3 (Pablo), con versiones MP4 subtituladas.

## Primera edición conservada

Preparado el 11 de diciembre de 2026. **Pendiente de revisión del propietario y publicación.**

[Muestra de animación y música de 14.8 segundos](muestra-estilo.md): archivo local Campus-Trace-muestra-estilo-15s.mp4, con logo inicial/final, marcos, fundidos y fondo instrumental original. Es una prueba de estilo solicitada por Dirk; el MP4 inglés anterior sigue disponible.

Para revisar el contenido en español: Campus-Trace-narracion-es.mp3, audio local independiente de 1:59, con traducción de la narración en narracion-es.txt. Voz sintética Microsoft Helena Desktop; sin música ni comentarios añadidos. No sustituye la pista inglesa del MP4 ni mantiene sus pausas. Decodificación sin errores; pico −1.9 dB. La voz es es-ES. [Revisión del montaje y referencias](../docs/revision-video.md).

En este equipo, abrir `Campus-Trace-demo-en.mp4` en esta carpeta. El MP4 es local y se excluye de Git: el enlace del formulario deberá ser el video publicado en YouTube, Google Drive o OneDrive con los permisos indicados, no una ruta de este equipo.

- Duración: 2:56.02; 1920×1080; 30 fps; H.264/AAC; aproximadamente 5.5 MB.
- Ejecución real de Maestro #7, completada el 11 de diciembre. Datos ficticios; nombre de cuenta visible y correo oculto.
- Salidas copiadas directamente de la instancia: diez IDs, seis preselecciones, dos revisiones y dos fuera, contrastadas con QA.
- Narración inglesa generada localmente con Microsoft Zira Desktop; texto en narracion-en.txt. Subtítulos opcionales en Campus-Trace-demo-en.srt. Sus tiempos se aproximan por frases; no sustituyen revisar la reproducción.
- El tramo original 14–143 segundos se conserva continuo a velocidad 1×. El encuadre cambia entre 80–105 para ampliar el seguimiento; no se corta la ejecución. La toma original de 4:18.63 permanece privada en tmp/video. El corte posterior va a sus variables finales, no a otra corrida.
- El video se centra en los pasos obligatorios del Flow. PDF, asistente y Excel se comprobaron aparte; no se presenta la web simulada como ejecución de Maestro.

Comprobaciones realizadas: decodificación completa sin errores, duración menor de tres minutos, fotogramas de inicio/cuenta/progreso/salida/cierre revisados y control de nivel de audio. Volumen medio −22.1 dB y pico −4.4 dB en el archivo final. La revisión auditiva y visual del propietario precede a publicar. Metadatos y SHA-256 en montaje.json.

Producción local: OBS Studio 32.2.2 para la captura. FFmpeg 9.0.2, obtenido dentro del wheel imageio-ffmpeg 0.8.2 de PyPI, para montaje, máscaras, rótulos, audio y verificación. Herramientas y originales bajo tmp; sin instalaciones globales ni servicios de voz de pago. No se redistribuye ese ejecutable en el repositorio.

Después de aprobarlo:

1. Publicar el MP4 como No listado/Público en YouTube, o con Cualquier persona con el enlace puede verlo en Drive/OneDrive.
2. Abrir el enlace desde una sesión sin permisos del propietario y verificar reproducción completa.
3. Abrir https://automatecampusquest.com/submit. Elegir Challenge 4: Placement screening (advanced), completar los datos reales y verificar el correo de Community. Los datos académicos ficticios de los CV no son los datos del participante.
4. Pegar el enlace del video. Iniciar el bloque de conocimientos solo cuando esté todo listo y se disponga de unos quince minutos sin interrupciones. Su temporizador es de tres minutos y continúa al cerrar o actualizar. No enviar hasta revisar la información final.

![Portada del video](preview.png)
