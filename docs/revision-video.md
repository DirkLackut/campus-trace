# Revisión del primer montaje

Dirk revisó el primer video y expresó conformidad parcial. Pide escuchar su narración traducida y explicar el guion, las herramientas, la investigación visual y la ausencia de navegación de la app. No constituye aprobación de publicación.

Se generó entrega/Campus-Trace-narracion-es.mp3 con Microsoft Helena Desktop (es-ES), síntesis local desde entrega/narracion-es.txt. Traduce los siete bloques de la narración inglesa, sin añadir explicaciones. Duración aproximada 1:59; elimina los tiempos de espera del video. FFmpeg completó decodificación y control de nivel: media −17.3 dB, pico −1.9 dB. No se modificó el MP4 inglés.

## Decisiones y límites

La estructura del primer montaje fue problema y cuenta, criterios y reparto entre agente/reglas, ejecución real completa, integridad y resultados 6/2/2. Su objetivo era acreditar Maestro dentro de tres minutos. Las frases de reintento describen una capacidad implementada y verificada aparte; el video nominal #7 no muestra una avería o un reintento sucedido en esa corrida.

El plan inicial sí reservaba una toma opcional de PDF/Excel. Se omitió al priorizar la ejecución nativa y su legibilidad. El resultado demuestra el motor, pero presenta débilmente la experiencia de usuario y no acredita visualmente PDF/asistente/Excel. Es una limitación editorial, no una imposibilidad impuesta por el límite de tiempo. La toma continua actual 14–143 dura 129 segundos aunque la corrida tardó unos 84; una segunda versión podría conservar la corrida completa y reducir esperas alrededor para incluir unos 30–40 segundos de app, tras cronometrar las tomas. No mostrar la animación de muestra como ejecución Cloud.

Se usaron OBS, FFmpeg y código local de montaje. HyperFrames se había registrado como candidato; no se hizo el ensayo comparativo de 10–15 segundos previsto. No afirmar superioridad medida de FFmpeg. Se eligió el montaje directo para recortar, rotular, cubrir el correo y mezclar la voz con las herramientas disponibles. El código de edición personalizado vive en tmp/video/renderizar.cjs; no es una plantilla importada ni una composición de HyperFrames.

La primera versión tiene documentación técnica y referencias de herramientas, pero no evidencia una investigación comparativa de estilos ni un video de referencia reproducido y seguido. La consulta de fuentes siguiente se hizo después del comentario de Dirk; no se atribuye retrospectivamente al montaje anterior.

## Fuentes consultadas en esta revisión

- [TechSmith: How to Make a Product Demo Video](https://www.techsmith.com/blog/make-demo-video/): guía textual de demostración en acción, preparación del guion y grabación de voz por separado. Aplicación propuesta: una secuencia breve PDF → evidencia → confirmación → resultado/Excel, con rótulos y foco estable. No se copió una plantilla ni se reprodujeron sus ejemplos audiovisuales.
- [HyperFrames Producer, repositorio oficial](https://github.com/heygen-com/hyperframes/blob/main/packages/producer/README.md): composición/renderizado desde Node, captura con navegador, codificación y audio. Es una alternativa pertinente para títulos y transiciones; su documentación exige Node, FFmpeg y un navegador fijado. Consultado en lectura, sin instalar ni generar una comparación visual en esta revisión. Procedencia/licencia del proyecto documentada en repositorios.md.

Propuesta editorial para una revisión, aún no ejecutada: inicio de 10–12 segundos con app y problema; 10–15 para cuenta/criterios; ejecución real completa de unos 84 segundos según la toma existente; 20–25 para salidas; 30–35 de PDF/asistente/Excel; cierre de 5. Cronometrar antes de prometer duración final. Mantener paleta y tipografía de Traza Campus, transiciones breves, acercamientos legibles y frases ajustadas a lo que se ve. Sin introducir funciones nuevas ni publicar la versión actual como aprobada.
