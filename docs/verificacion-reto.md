# Estado del reto y comprobación de UiPath

Revisión del 10 de diciembre de 2026. Se contrastó el PDF original de Downloads mediante extracción de texto. Se conserva su traducción en Automate_Campus_Quest_ES.md.

## Requisitos del reto 4

| Regla del brief | Evidencia disponible | Estado |
|---|---|---|
| Unos diez candidatos de ejemplo | TC-001 a TC-010 y diez CV ficticios completos | Preparado y comprobado localmente |
| Recorrerlos uno por uno con Loop | Nodo expediente del Flow nativo | Diez iteraciones reales comprobadas |
| Comprobar promedio, año y habilidades | Script evaluar y pruebas de precedencia | Comprobado con respuestas controladas |
| Agente que lea cada resumen e identifique habilidades | Nodo lectura con modelo provisional gpt-4.1-mini-2025-04-14 | Diez respuestas reales revisadas |
| Elaborar preselección | Resultado por ID y conciliación; referencia de seis preselecciones | Balance adaptado 6/2/2 comprobado |
| Cada ejecución termina en 24 horas como máximo | Diseño breve, sin esperar respuestas durante varios días | 92,389 segundos en la muestra |
| Gestionar errores | Bloqueo y recuperación en prototipo | Rutas y reintento por ID implementados; fallo sintético recuperado en Cloud. Persistencia y caída real pendientes |
| Video de principio a fin, nombre de cuenta visible y datos ficticios explicados | Dos MP4 locales 1080p ES/EN, ejecución #7 completa a velocidad original, app/PDF/asistente reales, cuenta visible y correo oculto | Preparados, ambos 2:55.00, subtítulos incorporados; faltan reproducción del propietario y enlace publicado |

El límite de tres minutos está confirmado también en la página oficial del evento, apartado Step 3: Submit your Flow. El PDF pide que la ejecución sea visible de principio a fin. Carga PDF, Excel, portada y asistente son ampliaciones aprobadas por Dirk. La interpretación de PDF y las consultas al agente ya están integradas mediante la CLI local; ver docs/pdf-asistente.md para la evidencia.

## Cuota Community

La documentación oficial indica acceso gratuito con créditos mensuales compartidos. El saldo y la habilitación del tenant determinan qué se puede ejecutar en esta cuenta. Los agentes y los servicios de documentos pueden consumir su propia cuota aunque depurar el Flow no consuma una ejecución de producción. [Community plan](https://docs.uipath.com/automation-cloud/automation-cloud/latest/admin-guide/community-plan) · [Maestro licensing](https://docs.uipath.com/maestro-automate/automation-cloud/latest/user-guide/licensing)

UiPath será el proveedor principal. Gemma queda apartado de la implementación actual por decisión de Dirk. La disponibilidad de cuota debe verificarse antes de probar el lote. La exactitud del agente solo podrá afirmarse después de revisar citas, campos y resultados de las diez muestras.

## Qué debe verificar Dirk

1. En Automation Cloud, seleccionar la misma organización usada en VS Code y abrir Administración → Licencias. Confirmar el nombre exacto del plan. En Consumibles (Consumables), revisar Monthly Pool: el porcentaje restante corresponde a toda la organización. Es distinto del saldo Delegate and Autopilot. Community renueva sus créditos al comienzo de cada mes y no dispone de Consumables Center: el saldo se consulta en Licencias. La captura anterior solo demuestra sesión iniciada. Guardar fecha, plan y porcentaje antes y después de la primera ejecución pequeña.
2. Verificar que el tenant elegido tiene Maestro y Agents habilitados. Para OCR o extracción documental de UiPath, comprobar también la disponibilidad del servicio correspondiente.
3. En VS Code, abrir PreseleccionSolution.uipx y Preseleccion.flow. Comprobar que aparecen el bucle expediente y el agente lectura, y que el modelo configurado está disponible.
4. Una prueba pequeña en depuración debe producir una cita literal y un resultado coherente. Después se compara el lote completo con el contrato de QA. Registrar cualquier error o mensaje de cuota.

Para mostrar el estado de la cuenta basta una captura de la licencia y los consumibles, ocultando datos personales. Las claves y códigos de acceso permanecen en la sesión de UiPath.

## Fecha de entrega

Hay fechas diferentes en los materiales. El PDF original dice 22 de noviembre de 2026. El correo aportado indica 12 de diciembre a las 17:59, hora de Nicaragua. La cabecera del evento oficial muestra 12 de diciembre a las 23:59 UTC, equivalente a las 17:59 locales, mientras que su texto conserva una fecha anterior. El formulario no pudo verificarse con la herramienta de lectura web. Conviene confirmar el cierre vigente en el propio formulario antes de enviar. [Evento oficial](https://community.uipath.com/events/details/uipath-global-student-developer-presents-automate-campus-quest/)

## Evidencia real del 10 de diciembre

La prueba #4 terminó en Maestro Automate con diez lecturas y evaluaciones en 92,389 segundos. El contraste de respuestas reales adaptadas dio seis preselecciones, dos revisiones y dos fuera, sin discrepancias. Esto acredita el recorrido nominal y el límite temporal para esta muestra. [Método, archivos y límites](evidencia-maestro.md).

La recuperación sintética y las integraciones documentales ya se comprobaron; la grabación permanece pendiente. La demo pública queda fuera del cierre acordado. El acceso y el saldo Community fueron mostrados por Dirk; no se midió el consumo de esta ejecución.

## Actualización documental integrada

La interpretación de los diez PDF completos y la ayuda contextual ya están conectadas a UiPath mediante el puente local de depuración. Campos, citas y reglas se validan antes de confirmar una ficha independiente. El asistente incluye consulta, historial y fuentes. Ver docs/pdf-asistente.md para la evidencia y sus límites. OCR, persistencia externa, endpoint de producción y video siguen pendientes; estas ampliaciones no reemplazan la grabación del Loop principal del reto.

## Requisitos de entrega contrastados

El PDF exige todos los pasos obligatorios del reto elegido, Maestro Automate Community Edition, al menos un agente, ejecuciones de hasta 24 horas y un video con el flujo completo y nombre de cuenta visible, explicando los datos de ejemplo. La página oficial Step 3 añade explícitamente video de hasta tres minutos, descripción breve y respuestas a tres preguntas. Fuentes: docs/Automate_Campus_Quest_ES.md y https://community.uipath.com/events/details/uipath-global-student-developer-presents-automate-campus-quest/.

El formulario no era legible más allá del título mediante la herramienta web. Dirk aportó después su texto visible completo: datos personales/académicos, verificación del correo Community mediante código, confirmación de condición estudiantil, selección del reto, enlace al video y procedencia de la participación. El video debe durar hasta tres minutos, mostrar nombre de cuenta y ejecución completa; no debe mostrar contraseña y se recomienda evitar mostrar correo. El enlace debe abrir sin permisos previos en las modalidades de YouTube/Drive/OneDrive indicadas.

El texto aportado no pide web desplegada, Vercel, BD, repositorio ni un campo de descripción. La página del evento menciona descripción breve, pero no se inventa un campo que el formulario aportado no muestra. La verificación de conocimientos tiene tres preguntas y tres minutos desde Iniciar; sigue contando tras cerrar o actualizar y las respuestas no se modifican tras enviar. No se inició ni se envió nada.

Dirk decide por ello mantener la entrega local con UiPath Cloud y preparar el video accesible por enlace. El objetivo anterior de demo pública queda retirado de este cierre. Las fechas contradictorias del PDF/evento/correo siguen documentadas; el texto aportado del formulario no muestra fecha de cierre.
