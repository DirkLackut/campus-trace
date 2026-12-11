# Cierre de la demo · propuesta para revisión de Dirk

La prioridad es probar, corregir problemas del recorrido actual y producir el video del reto. No ampliar funciones antes de esa revisión.

| Área | Cierre local | Ampliación posterior |
|---|---|---|
| SQL | Habilidad y evidencia de los CV | BD SQL solo si se necesita conservar y consultar información entre sesiones |
| Base de datos | No se añade: no es necesaria para demostrar el reto | Persistencia y recuperación entre instancias si el producto pasa a uso real |
| Hosting | Servidor local más UiPath Cloud | Vercel u otro hosting con un backend de IA preparado para despliegue |
| Acceso | Diálogo y sesión de demostración, sin credenciales | Autenticación real, permisos y sesiones solo con un alcance de producción |
| Movimiento | Saludo escrito, aparición breve de resultado y de vista; se respeta reducir movimiento | Pulido visual únicamente si la prueba revela una necesidad |
| Sonido | No hay sonidos activos; se recomienda no agregarlos para este cierre | Feedback opcional y apagado por defecto si Dirk lo solicita después |
| PDF | Texto, propuestas con fuentes, confirmación, ficha y Excel | OCR y nuevos formatos tras cerrar la demo |
| Asistente | Explicación del documento, historial acotado y fuentes; accesos a análisis y Excel | Herramientas adicionales fuera del cierre actual |
| Video | Ejecución real de Maestro como evidencia principal; UI y PDF como apoyo | Despliegue comercial no bloquea grabación |

La publicación completa en Vercel no consiste en copiar el servidor actual. El puente de IA invoca una CLI instalada con sesión local, y el estado vive en memoria. Una versión pública necesita un endpoint de UiPath apto para ese entorno y controles de sesión. Las funciones de Vercel tienen límites de duración y carga; habría que diseñar la subida para su entorno. [Documentación oficial de límites](https://vercel.com/docs/functions/limitations). No se promete ni se inicia ese despliegue en esta fase.

## Ejemplo editable sin ampliar la app

Ya se puede probar el asistente con cualquiera de los diez CV completos sin cargar un archivo. Para probar aportaciones propias, usar un PDF ficticio con nombre, formación, promedio sobre 100, año de egreso explícito y experiencia. El agente propone campos a partir del texto; no debe inventar información para completar huecos. La persona revisa y puede corregir los valores aportando citas coincidentes.

Un formulario independiente para inventar un CV y autocompletarlo con IA es posible, pero sería una función nueva. La recomendación para cerrar es usar los diez ejemplos y la carga PDF existente. Esta recomendación no se registra como una función ya implementada ni como autorización para añadirla.

## Explicación de la carga

Los pasos esenciales deben estar visibles en la interfaz y en la guía local, para que el usuario no tenga que gastar una consulta de IA para aprender a subir el archivo. El asistente complementa esa ayuda respondiendo preguntas del documento seleccionado. Un CV que no cumpla promedio sigue siendo un CV válido y conserva ficha con resultado fuera de criterio. Un archivo ajeno a un CV no habilita la confirmación de candidato.

## Orden de cierre

1. Dirk prueba el recorrido descrito en docs/recorrido-de-revision.md.
2. Corregir bloqueos, textos confusos y problemas visuales observados, sin añadir módulos.
3. Repetir los controles afectados y guardar los commits y la evidencia.
4. Revisar e integrar los PR aprobados y fijar la versión que se grabará.
5. Ensayar y grabar el Flow real, montar narración inglesa y comprobar duración, legibilidad y acceso al video.
6. Publicar el video y entregar solo después de la autorización correspondiente.

El video se apoya en lo que existe y fue verificado. Una prueba local y una llamada real a UiPath no equivalen a un despliegue de producción. La duración y condiciones de entrega se revisan con el material vigente antes del envío.

## Aclaración tras la revisión de Dirk: demo compartible

Dirk señala que quiere permitir una prueba desde un enlace público. La recomendación anterior describía el mínimo para entregar el reto; no cubría esa expectativa. Una demo pública funcional queda como objetivo a preparar y verificar, con su despliegue sujeto a autorización. No se considera terminada por disponer de localhost, GitHub o una portada estática.

Propuesta: conservar los diez ejemplos y datos ficticios, alojar la interfaz, conectar un backend con un endpoint autenticado de UiPath y limitar consultas y subidas. Las sesiones pueden ser temporales y separadas, sin añadir una BD SQL ni registro de usuarios solo para una demostración. Primero se debe verificar qué endpoint y permisos permite la cuenta. Los enlaces se identificarían como Demo, Video y Código en el README; en el formulario se usarán los campos disponibles, sin asumir que existen campos todavía no comprobados.
