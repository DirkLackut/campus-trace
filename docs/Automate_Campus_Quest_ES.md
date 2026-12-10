# Automate Campus Quest — Guía del desafío

*Traducción al español del documento facilitado. Los nombres de los nodos se conservan en inglés para que puedas encontrarlos en UiPath.*

## Acerca del desafío

Elige uno de los seis problemas que se describen a continuación. Cada uno corresponde a una tarea cotidiana de las universidades. Crea un flujo de trabajo que la resuelva en UiPath Maestro Automate con UiPath Community Edition.

El flujo debe usar un agente de IA en los pasos que requieren interpretación o razonamiento, conectarse a otras herramientas cuando haga falta y pedir la intervención de una persona solo cuando la decisión realmente lo requiera.

Puedes elegir los tipos de nodo que necesites. Una buena propuesta es fácil de seguir y cada paso tiene un propósito claro.

Cada reto tiene dos listas. Los **pasos obligatorios** deben figurar en todas las propuestas. Los **extras** son pasos opcionales que pueden fortalecer la tuya.

El reto 4 tiene mayor dificultad. Elígelo si buscas ponerte a prueba.

## ¿Es tu primera vez con agentes de IA?

Cada reto requiere al menos un agente de IA. Si nunca has creado uno, estos cursos gratuitos de UiPath Academy te ayudarán.

- [Introducción a la automatización con agentes](https://academy.uipath.com/courses/introduction-to-agentic-automation) (aproximadamente 1 hora, nivel principiante).
- [Crea tu primer agente con UiPath Studio Web](https://academy.uipath.com/courses/build-your-first-agent-with-uipath-studio-web) (aproximadamente de 2 a 3 horas).

Los cursos enseñan a crear un agente. Para aprender a conectarlo con el resto del flujo, consulta los enlaces al final de esta guía.

## Cada ejecución debe finalizar en un máximo de 24 horas

En Maestro Automate, una ejecución de un flujo de trabajo puede durar como máximo 24 horas. Diseña el flujo teniendo en cuenta este límite.

Si necesitas una respuesta de un estudiante o de un miembro del personal y esta podría tardar más de un día, envía la solicitud y finaliza la ejecución. La llegada de la respuesta dará inicio a una nueva ejecución.

| Situación | Acción |
| --- | --- |
| Un miembro del personal puede aprobar el caso el mismo día. | Usa un nodo de tarea humana (Human task), como Quick Form. |
| Un estudiante debe enviar datos que faltan. | Envíale un mensaje solicitando los datos y finaliza la ejecución. |
| Una decisión puede tardar varios días. | Envía el caso a la persona indicada y finaliza la ejecución. |
| Un hecho ocurre más adelante, como la devolución de un objeto. | Inicia una nueva ejecución cuando ocurra. |

## Uso de datos de ejemplo

Puedes resolver los retos sin acceso a sistemas universitarios reales. Cuando un reto pida consultar registros o actualizar un sistema, puedes usar alguna de estas opciones.

- Un nodo **Script** que devuelva datos de ejemplo, como una lista de objetos encontrados.
- Un nodo **Mock** que simule un sistema cuyo funcionamiento expliques en el video.
- Un nodo **HTTP Request** que consulte una API de pruebas gratuita.

Algunos consejos prácticos para construir y probar el flujo:

- Agrega campos de entrada al **Manual Trigger**, como el nombre del estudiante y el motivo de su permiso de ausencia. Complétalos cada vez que ejecutes el flujo.
- Para enviar un correo, usa un conector como Gmail u Outlook. También puedes simular el mensaje con un nodo **Script**. El nodo **Send Message** solo funciona dentro de un chat y no permite enviar correos electrónicos.
- Los pasos que usan agentes de IA consumen créditos mensuales de Community Edition. Haz las pruebas con pocos datos, por ejemplo, entre 5 y 10 registros.

Explica en el video qué partes utilizan datos de ejemplo. Lo que se evalúa es la calidad del diseño del flujo. Conectarse a sistemas reales es opcional.

## Consejos para diseñar un buen flujo

- Usa la IA para tareas como interpretar y clasificar texto. Para comprobaciones sencillas, como determinar si un costo está por debajo del límite, usa un nodo **Decision**.
- Usa **Decision** para una elección de sí o no y **Switch** cuando existan más de dos rutas.
- Deja que el flujo atienda los casos rutinarios. Involucra a una persona cuando la decisión requiera criterio humano.
- Prevé los errores. Agrega al menos una ruta de error. Por ejemplo, puedes dirigirla a un nodo **Terminate** con el estado **Failed**.
- Explica en el video por qué elegiste cada nodo.

## Reto 1. Inscripción a eventos universitarios

Una universidad organiza un festival tecnológico con varios eventos. Los estudiantes se inscriben mediante un formulario en línea. En la actualidad, los organizadores revisan cada inscripción a mano, asignan a los estudiantes a los eventos y atienden las solicitudes especiales.

**Pasos obligatorios**

- Recibir una inscripción y comprobar que incluya todos los datos requeridos.
- Usar un agente de IA para clasificar la inscripción por evento y tipo, por ejemplo, individual, en equipo o con solicitud especial.
- Confirmar automáticamente las inscripciones ordinarias que estén completas.
- Enviar las inscripciones inusuales a un organizador para que decida ese mismo día.

**Extras**

- Si faltan datos, enviar un mensaje al estudiante solicitándolos y finalizar la ejecución.
- Guardar las inscripciones confirmadas en una lista de eventos de ejemplo.
- Agregar una ruta de error por si falla algún paso.

La revisión del organizador debe realizarse el mismo día. Si pudiera tardar más, envíale el caso y finaliza la ejecución.

## Reto 2. Solicitudes de permiso de ausencia

Los estudiantes envían sus solicitudes de permiso por correo electrónico o mediante un formulario. Actualmente, un docente lee cada solicitud, verifica los datos del estudiante y la aprueba o rechaza manualmente.

**Pasos obligatorios**

- Recibir una solicitud de permiso.
- Usar un agente de IA para interpretar el motivo y clasificarlo, por ejemplo, como motivo médico, familiar o participación en un evento.
- Comprobar la solicitud con reglas sencillas, como un número máximo de días.
- Aprobar automáticamente las solicitudes sencillas e informar al estudiante.

**Extras**

- Remitir a un docente las solicitudes ambiguas o delicadas.
- Si faltan datos, pedírselos al estudiante y finalizar la ejecución.
- Redactar un mensaje claro y amable que explique la decisión al estudiante.

Si el docente pudiera necesitar más de un día, envíale la solicitud y finaliza la ejecución.

## Reto 3. Mesa de ayuda universitaria

Una universidad recibe a diario cientos de preguntas de estudiantes sobre exámenes, aranceles, certificados, residencias estudiantiles, colocación laboral, asistencia y eventos. Algunas son fáciles de responder. Otras necesitan la atención de un miembro del personal.

**Pasos obligatorios**

- Recibir la pregunta de un estudiante.
- Usar un agente de IA para interpretarla e identificar la categoría o el departamento adecuado.
- Responder automáticamente las preguntas sencillas.
- Enviar las preguntas difíciles al departamento correspondiente.

**Extras**

- Antes de responder, consultar los datos en un sistema de ejemplo, como el estado de pago de los aranceles o las fechas de exámenes.
- Si la pregunta es ambigua, pedir una aclaración y finalizar la ejecución.
- Usar un nodo **Switch** para dirigir cada categoría por su propia ruta.

La ejecución termina cuando el estudiante recibe una respuesta o cuando la pregunta llega al departamento correspondiente. El seguimiento hasta la resolución definitiva queda fuera de esta ejecución.

## Reto 4. Preselección para oportunidades de empleo (avanzado)

Una empresa está reclutando en la universidad y se postulan cientos de estudiantes. Actualmente, el equipo de inserción laboral verifica los requisitos, lee los currículos y prepara a mano una lista de preseleccionados.

**Pasos obligatorios**

- Recibir una lista pequeña de candidatos de ejemplo, unos 10, con sus datos.
- Usar un nodo **Loop** para recorrer los candidatos uno por uno.
- Comprobar si cumplen criterios como el promedio académico (CGPA o GPA), el año de graduación y las habilidades.
- Usar un agente de IA para leer el resumen del currículo de cada candidato e identificar las habilidades pertinentes.
- Elaborar una lista de preseleccionados.

**Extras**

- Enviar los casos dudosos a una persona responsable de inserción laboral para que los revise el mismo día.
- Enviar una invitación a entrevista a cada estudiante preseleccionado y finalizar la ejecución.
- Guardar los resultados en una lista de colocación laboral de ejemplo.

Concéntrate en verificar los requisitos y preparar la preselección. Programar las entrevistas lleva días, así que envía la invitación y finaliza la ejecución.

## Reto 5. Solicitudes de compra

Los estudiantes y departamentos suelen pedir a la universidad que compre artículos como computadoras portátiles, equipos de laboratorio, útiles de oficina, materiales para eventos y software. Actualmente, cada solicitud se revisa y aprueba a mano.

**Pasos obligatorios**

- Recibir una solicitud de compra.
- Usar un agente de IA para interpretar qué se solicita y por qué.
- Comprobar la solicitud con reglas sencillas, como los artículos permitidos y el límite de costo.
- Aprobar automáticamente las solicitudes ordinarias de bajo costo y actualizar su estado.

**Extras**

- Enviar las solicitudes costosas o inusuales a la persona encargada de aprobarlas para que decida ese mismo día.
- Si faltan datos, pedírselos a quien presentó la solicitud y finalizar la ejecución.
- Estimar el costo con una lista de precios de ejemplo.

Si aprobar una solicitud costosa pudiera llevar varios días, envíala a la persona responsable y finaliza la ejecución.

## Reto 6. Objetos perdidos y encontrados

Los estudiantes reportan los objetos que han perdido. Actualmente, el personal compara cada reporte a mano con la lista de objetos encontrados.

**Pasos obligatorios**

- Recibir el reporte de un objeto perdido.
- Usar un agente de IA para comparar la descripción con una lista de objetos encontrados de ejemplo.
- Informar al estudiante si se encontró una coincidencia probable.

**Extras**

- Remitir las coincidencias dudosas al personal para que las revise el mismo día.
- Si la descripción es insuficiente, pedir más detalles al estudiante y finalizar la ejecución.
- Crear una segunda ejecución independiente que actualice los registros cuando el personal marque un objeto como devuelto.

La búsqueda de coincidencias se realiza en una ejecución. La devolución del objeto ocurre días después y requiere su propia ejecución.

## Enlaces útiles

- [Primeros pasos con Maestro Automate](https://www.uipath.com/product/maestro/get-started)
- [¿Qué es Maestro Automate?](https://docs.uipath.com/maestro/automation-cloud/latest/user-guide/automate-getting-started)
- [Lista de nodos disponibles](https://docs.uipath.com/studio-web/automation-cloud/latest/user-guide/about-maestro-flow)
- [Cómo diseñar, probar y depurar un flujo de trabajo](https://docs.uipath.com/studio-web/automation-cloud/latest/user-guide/designing-a-maestro-flow)
- [Cómo gestionar errores](https://docs.uipath.com/maestro/automation-cloud/latest/user-guide/handle-errors-gracefully)

## Antes de enviar tu propuesta

Para poder optar a un premio, la propuesta debe incluir todos los pasos obligatorios del reto elegido y un video que muestre el flujo en ejecución de principio a fin. Solo serán elegibles las propuestas que cumplan estos requisitos.

- [ ] Creé el flujo con Maestro Automate en UiPath Community Edition.
- [ ] Incluye todos los pasos obligatorios del problema elegido.
- [ ] Cada ejecución termina en un máximo de 24 horas.
- [ ] Al menos un paso usa un agente de IA.
- [ ] Mi video muestra el flujo en ejecución de principio a fin y se ve en pantalla el nombre de mi cuenta de Community Edition.
- [ ] Explico qué partes utilizan datos de ejemplo.

Envía tu propuesta mediante el [formulario de entrega](https://automatecampusquest.com/submit) a más tardar el **22 de noviembre de 2026**.
