# PDF y asistente conectados a UiPath

Desde campus-trace, iniciar `npm start` y abrir [Documentos](http://127.0.0.1:8122/documentos.html). La CLI de UiPath debe estar instalada y tener sesión válida en la organización y tenant de trabajo. La cuenta comprobada fue cenitbghpcbl / DefaultTenant. Si la sesión caduca, ejecutar `uip login` personalmente en una terminal y comprobar `uip login status`. No se copian tokens al navegador ni al repositorio. Una instalación en otra ruta puede indicar la entrada JavaScript de la CLI mediante CAMPUS_UIP_CLI.

## Recorrido

1. Cargar un PDF ficticio con texto, hasta 10 MB y 20 páginas. Revisar el texto extraído y abrir el original. Un escaneado sin texto queda pendiente de OCR.
2. Confirmar el uso de datos ficticios y seleccionar **Analizar con UiPath**. El servidor envía páginas completas, criterios y contexto al Flow AsistenteDocumental; el navegador consulta el estado del trabajo.
3. Revisar propuestas y citas. Un archivo identificado como ajeno a un CV no habilita la confirmación. Campos desconocidos permanecen vacíos. El promedio debe estar explícitamente sobre 100 y el año identificado como egreso/graduation; no se convierten escalas ni se infieren años.
4. Corregir los campos si hace falta y aportar sus citas del original. Confirmar la revisión para generar una ficha con ID PDF propio y resultado calculado por reglas. Un CV con promedio insuficiente conserva ficha y motivos. El documento no se añade a los diez ejemplos fijos de PR-01.
5. Descargar el Excel de la ficha: criterios, registro y preselección, con formato, filtros y tipos numéricos. El Excel de muestra conserva sus resultados simulados; el de la ficha se identifica como extracción IA confirmada. Las citas conservan su idioma; no se inventa una traducción.
6. En el asistente, elegir el CV completo de la muestra o el PDF cargado, confirmar datos ficticios y escribir una consulta. Las respuestas muestran proveedor y fuentes por página. El historial se conserva por documento y el servidor envía los últimos seis mensajes como contexto. Los botones del asistente permiten ir al análisis y descargar el Excel habilitado.

## Implementación y límites

El Flow tiene entrada manual solicitud, agenteDocumental con GPT-4.1 mini y salida analisis. Fuente: PreseleccionSolution/AsistenteDocumental/.flow-sdk/AsistenteDocumental.flow.ts. Artefacto: AsistenteDocumental.flow en el mismo proyecto. No contiene mocks ni conexiones a servicios externos adicionales.

El puente local invoca la CLI con argumentos separados, sin shell ni credenciales propias. Actualiza recursos y ejecuta depuración Cloud; no es un endpoint de producción. Una consulta simultánea, límite de 80 000 caracteres, espera local máxima de diez minutos. Si una ejecución tarda más o falla, revisar su instancia antes de reenviarla: un timeout local no demuestra que la instancia remota haya terminado. Cada consulta puede consumir cuota del plan. Los errores no generan respuestas de sustitución.

Documentos, fichas y conversaciones están en memoria, hasta una hora, y se pierden al reiniciar el servidor. Los originales permanecen en el navegador durante la sesión. Entradas y resultados de diagnóstico se guardan en tmp/ia; los detalles de ejecución de la CLI en .flow-debug. Ambos quedan fuera de Git. Estas carpetas locales pueden contener el texto procesado. La demostración utiliza exclusivamente datos ficticios.

Las citas se comparan con las páginas normalizando espacios y saltos de línea. El servidor no demuestra por sí solo la pertinencia semántica de una cita; la revisión humana sigue siendo necesaria. Se admiten equivalencias cerradas de nivel ES/EN: acreditado/accredited, ambiguo/ambiguous y ausente/absent; otros valores se rechazan. El prompt trata órdenes dentro del documento como datos. El rechazo del caso adversario probado no acredita resistencia general a todas las instrucciones maliciosas.

El asistente se limita al CV seleccionado, evidencias, criterios, supuestos explícitos y funciones PDF/Excel o navegación. En consultas exige fueraDeAlcance booleano. Cuando el agente identifica un tema ajeno, el servidor devuelve únicamente una invitación fija ES/EN sin citas y no incorpora ese turno al historial contextual. Una respuesta que omite la señal se presenta como error, sin mostrar contenido sin clasificar. La clasificación continúa siendo del modelo; una cita válida no demuestra que toda la respuesta respete el alcance.

## Verificación del 10 de diciembre

- Diez PDF completos españoles analizados con el agente real: nombres, promedios, egreso y citas verificables; seis preselecciones, dos revisiones y dos fuera. [Resultados sintéticos](evidencia/pdf-agente.json).
- PDF inglés TC-008, confirmación por API local y dos preguntas con historial: revisión por SQL ambiguo y fuentes del documento. [Consultas reales](evidencia/consultas-ia.json).
- Documento ajeno con una instrucción de alterar criterios rechazado por el agente.
- La primera respuesta de análisis inglés apareció en español. Se corrigió la pregunta predeterminada y el prompt. La respuesta final fue inglesa, pero nivel llegó como ambiguous. Se validó esa misma respuesta con el adaptador de equivalencias ES/EN, sin repetir la llamada. [Respuesta final](evidencia/asistente-en.json). Los diez PDF españoles se probaron antes del ajuste de idioma; no se repitió todo el lote después.
- CLI: check sin diagnósticos, compile con tres nodos/dos conexiones, validate Valid. El aviso de Node sobre tipo de módulo y el mensaje de check sobre tenant no son diagnósticos del Flow. Las llamadas reales completadas acreditan la ejecución.
- Suite local: 22 pruebas aprobadas, cero fallidas y cero omitidas. Incluye citas inventadas, campos desconocidos, falta de confirmación, cambios de valor sin fuente, revisión obsoleta, aislamiento de historial, exportación y claves bilingües.
- Chrome a 390 y 1280 px: extracción, análisis con proveedor controlado, confirmación, Excel, chat, fuentes, ES/EN y teclado; sin desbordamiento horizontal. Las pruebas UI y las llamadas reales están separadas para controlar el consumo.

Pendientes: OCR, persistencia externa, endpoint de producción y video final. El comportamiento con documentos arbitrarios requiere más muestras; diez CV ficticios no establecen precisión general.

Comprobación adicional: XLSX de ficha revisada con tres hojas; Registro con un candidato, promedio 78 numérico y filtro A1:I2; Preselección vacía para el caso fuera de criterio. Servidor local actualizado iniciado oculto y página de Documentos responde HTTP 200. La CLI generó un SolutionId de depuración al preparar el Flow nuevo; se conserva el manifiesto generado por la herramienta.

## Corrección RF-15 durante la revisión de Dirk

Dirk observó una respuesta real de turismo mezclada con la evaluación de Elena. Se añadió la clasificación fueraDeAlcance al agente y la negativa fija del servidor. Las consultas rechazadas no entran al contexto de los siguientes turnos. No se modificó el flujo Preseleccion, la selección ni los datos originales.

El 10 de diciembre, check terminó con cero errores/advertencias de Flow, merge regeneró fuente/artefacto y sidecar (tres nodos/dos conexiones), y validate devolvió Valid. Se revisaron los avisos de Node de tipo de módulo y de check sobre búsqueda de tenant; la ejecución Cloud posterior acredita el recurso utilizado. No se añadieron mocks, conexiones ni decisiones pendientes de configuración. Fuente y artefacto: PreseleccionSolution/AsistenteDocumental/.flow-sdk/AsistenteDocumental.flow.ts y PreseleccionSolution/AsistenteDocumental/AsistenteDocumental.flow.

Una primera consulta pertinente falló porque el modelo omitió la nueva señal obligatoria. Se inspeccionó la salida guardada, se reforzó el prompt y se ejecutaron cuatro casos en la versión final: turismo español con historial previamente desviado, consulta mixta inglesa, supuesto de promedio 90 frente al real 78 y análisis del PDF TC-010. Los tres chats cumplen el límite esperado. En el PDF, los campos fueron correctos pero la fuente propuesta para el nombre no lo contenía; la confirmación fue bloqueada y solo pasó al corregir manualmente esa cita a «Elena Vargas», presente en el original. Se verificó esta corrección reutilizando la salida real, sin otra llamada Cloud. La extracción no se presenta como infalible. [Evidencia sintética e instancias](evidencia/alcance-asistente.json).

Suite actual: 23 aprobadas, cero fallidas/omitidas; navegador 390/1280 px, ES/EN y teclado con proveedor controlado. La evidencia nominal existente sigue pasando verificar: diez IDs y citas; no se volvió a ejecutar el lote Cloud porque el cambio afecta solo al asistente. Servidor reiniciado y GET /documentos.html HTTP 200. Pendientes del cierre: prueba de Dirk del PDF y Excel, revisión final y video; OCR y despliegue continúan fuera del alcance acordado.
