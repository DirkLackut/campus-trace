# Recorrido de revisión de Traza Campus

El servidor debe estar iniciado con npm start desde campus-trace. Abrir http://127.0.0.1:8122. La integración PDF/asistente usa la sesión local de UiPath; cada consulta puede consumir cuota y tardar varios minutos. No enviar datos reales.

## 1. Portada y acceso

1. Abrir Inicio y revisar el encabezado, los textos y el ejemplo de CV.
2. Pulsar ES / EN y comprobar el idioma activo.
3. Pulsar Entrar a la mesa y después Abrir sesión de demostración. No se necesita correo ni contraseña.
4. Preparar lote y avanzar por la muestra. Abrir TC-004 y TC-010: el primero va a revisión; el segundo queda fuera por promedio y conserva la falta de SQL.

Esta mesa es una simulación visual. El Flow nativo de Maestro tiene evidencia real aparte.

## 2. Asistente sin cargar PDF

1. Volver a Inicio y pulsar Explorar los diez currículos.
2. Elegir TC-004 en Currículo ficticio y bajar a Asistente del expediente.
3. En Documento de la consulta, elegir CV completo de la muestra.
4. Confirmar datos ficticios. Escribir: «¿Por qué necesita revisión y qué evidencia falta?».
5. Pulsar Consultar al agente y esperar. Comprobar respuesta y citas por página. La guía local está disponible sin llamar a la IA.

## 3. PDF, revisión y Excel

1. Abrir http://127.0.0.1:8122/cv/TC-010.pdf y guardar el archivo. En inglés, usar /cv/en/TC-010.pdf.
2. Volver a Documentos. En Cargar un CV ficticio, seleccionar ese archivo.
3. Revisar Texto extraído y Abrir PDF original.
4. En Del documento a la ficha, confirmar que el PDF contiene datos ficticios y pulsar Analizar con UiPath.
5. Esperar las propuestas. Para TC-010 deben aparecer Elena Vargas, promedio 78 y egreso 2026, con citas.
6. Contrastar nombre, promedio y egreso con sus fuentes. Marcar He contrastado los campos… y pulsar Confirmar ficha.
7. Verificar ID PDF propio, resultado Fuera de criterio y ambos motivos. Descargar Excel de esta ficha. El archivo contiene el registro revisado; la preselección estará vacía para este caso.
8. Bajar al asistente, elegir PDF cargado y confirmar datos ficticios. Preguntar: «¿Qué tendría que verificar una persona antes de continuar?».

La ficha cargada se mantiene separada de los diez ejemplos PR-01. Al reiniciar el servidor se pierde el estado temporal. Los escaneados sin capa de texto requieren OCR y no se analizan como ausencia de habilidades.

## Qué comentar al terminar

Indicar pantalla, botón, resultado esperado y resultado observado. Priorizar: claridad del acceso, revisión de campos, lectura de fuentes, espera de la IA, chat, descarga Excel y comportamiento en el teléfono. No hace falta cambiar arquitectura o añadir servicios para completar esta revisión.

Los repositorios producto y QA son públicos. El 11 de diciembre Dirk pidió integrar la entrega terminada: producto #4, #3 y #2, junto con el documental #1, y QA #3, #2 y #1 quedaron fusionados. main contiene el proyecto completo en ambos repositorios. La suite previa terminó con 23 aprobadas y los árboles integrados coinciden con los revisados. El formulario fue enviado personalmente por Dirk, quien informó de recibir la confirmación/copia de respuestas.

## Flujo de ramas y revisión

Producto y QA conservan historias independientes. Preparar cada cambio en una rama codex/ y revisar su diff y comprobaciones antes de integrar. Si un requisito afecta ambos repositorios, enlazar los PR y verificar el conjunto con las dos carpetas presentes. Una clonación del producto no incluye QA. No usar push forzado en main.

La CI autónoma de QA comprueba su contrato; las pruebas integradas se ejecutan localmente con el producto y la ejecución real de UiPath se acredita aparte. La protección de main y los controles obligatorios no están configurados como parte de este cierre. Issues y Projects son opciones de organización futura, no requisitos de la entrega.

Dirk pidió integrar el proyecto terminado el 11 de diciembre de 2026, sustituyendo la autorización anterior de publicar solo borradores sin merge. En la revisión previa pasaron 23 pruebas, cero fallidas u omitidas, y los checks remotos contrato de QA estaban aprobados. El estado final de integración se registra en CONTEXTO.md.
