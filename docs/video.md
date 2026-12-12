# Video de entrega

Estado final del 11 de diciembre: dos videos locales en entrega/Campus-Trace-final-es.mp4 y Campus-Trace-final-en.mp4, ambos 2:55.00, 1080p/30 y subtítulos incorporados en su idioma. Estilo aprobado por Dirk: logo animado inicial/final, música original baja, marco, transiciones y app/PDF/asistente además de Maestro #7 íntegro, con diez resultados directos 6/2/2. Español con Laura elegida entre dos muestras; inglés con Zira. Decodificación, duración y fotogramas revisados; reproducción del propietario, publicación y enlace accesible aún pendientes. [Archivos y pasos](../entrega/README.md) · [Tiempos exactos y transiciones](../entrega/videos-finales.md). El resto de esta página conserva el plan y la primera edición como antecedentes.

Dirk encarga a Codex producir el video final a partir de una ejecución real de Maestro. El montaje previsto incluye selección de tomas, recortes, acercamientos a la evidencia, narración generada en inglés, mezcla y exportación bajo tres minutos. El nombre de la cuenta, el inicio, el recorrido y la salida del Flow deben seguir siendo legibles. La voz y el estilo se decidirán después de medir una ejecución real.

OBS Studio 32.2.2 está instalado para la captura. Para el montaje hay una ruta local con [FFmpeg](https://ffmpeg.org/) y narración neural con [Piper](https://github.com/OHF-Voice/piper1-gpl) y un modelo inglés de licencia adecuada. FFmpeg no apareció en el PATH consultado. Como alternativas, Runway ofrece edición y voz en el catálogo consultado, y [ElevenLabs publica un servidor MCP oficial](https://github.com/elevenlabs/elevenlabs-mcp). Quedan por elegir herramientas, verificar disponibilidad de voz, conexión y coste, y hacer un ensayo cuando toque producir el video. Publicación y envío al formulario se autorizan por separado.

Al revisar las integraciones del chat, Runway quedó habilitado y expone operaciones para generar voz, unir clips y añadir audio a video. La disponibilidad de créditos se comprobará antes del montaje. Ninguna toma ni pista de voz fue generada en esta fase.

Actualización de producción: finalmente se usaron OBS, FFmpeg local y Microsoft Zira Desktop. No se utilizó Runway ni se gastaron créditos de voz. La ejecución real del Flow sí puede consumir cuota UiPath; no se midió el saldo antes/después. Los párrafos y tabla siguientes conservan el plan inicial; el montaje ejecutado y la narración usada están en entrega/montaje.json y entrega/narracion-en.txt.

| Tiempo propuesto | Qué debe verse | Qué explicar |
|---|---|---|
| 00:00–00:15 | Cuenta, lienzo Maestro Automate y título | Problema universitario y datos ficticios. |
| 00:15–00:30 | Entrada de diez candidatos y criterios | Identificador, promedio, egreso y evidencia SQL. |
| 00:30–02:10 | Ejecución real de principio a fin, con Loop y Agent | El agente extrae evidencia; las reglas calculan el resultado. Reservar hasta 100 segundos y ajustar al ensayo. |
| 02:10–02:35 | Diez resultados y casos TC-004/TC-010 | Balance 6/2/2, motivos e integridad por ID. |
| 02:35–02:50 | Breve vista del PDF revisado, fuentes o asistente | Ampliación local conectada a UiPath; no confundirla con la simulación visual. |
| 02:50–02:58 | Cierre con lista y alcance | Resultado demostrado y fin de ejecución. |

Ensayar con diez registros para medir la duración real y ajustar el encuadre. Reservar margen bajo los 3:00. Revisar legibilidad de los nodos, duración, volumen, principio y fin del flujo y visibilidad del nombre de cuenta. Evitar mostrar correo, contraseñas, claves o notificaciones. Al compartir, verificar reproducción por enlace sin permisos previos. El mockup sirve para explicar el diseño; la evidencia del certamen debe mostrar Maestro en ejecución.

[Guía de OBS](https://obsproject.com/kb/quick-start-guide) · [Formulario del certamen](https://automatecampusquest.com/submit)


El cierre local y la revisión de Dirk preceden a la grabación. BD, Vercel, login de producción, OCR, generador de CV y sonidos nuevos no son dependencias del video. El Flow normal comprobado terminó en 71 segundos; el ensayo decide el encuadre y el margen real. El audio narrado del video es independiente de los sonidos de la interfaz, que actualmente no están activos.
