# Spec 001 · Preselección con integridad de lote

**Actor:** responsable universitario de colocación laboral. **Resultado:** una preselección explicable acompañada del destino individual de cada expediente. El usuario primario opera lotes de una vacante. El candidato no necesita una cuenta en la demo.

| ID | Comportamiento observable | Aceptación |
|---|---|---|
| RF-01 | Al recibir una vacante y unos diez resúmenes sintéticos, identificar cada expediente por lote e ID. | Entrada duplicada o identificador vacío detienen el inicio y señalan el dato a corregir. |
| RF-02 | Maestro Automate Community Edition recorre los candidatos uno por uno mediante Loop. | La traza real muestra cada ID procesado antes del balance. |
| RF-03 | Un Agent de UiPath extrae las habilidades pertinentes del resumen e indica evidencia. | Una habilidad usada para preseleccionar tiene cita verificable del texto fuente. Una acción propia en primera persona que emplea consultas SQL como medio, como TC-009, acredita uso; participar en una migración SQL sin afirmar uso propio, como TC-008, es ambiguo. Revisar manualmente pertinencia semántica. |
| RF-04 | Con promedio ≥80/100 y egreso 2026, la ausencia o ambigüedad de evidencia de SQL deriva el expediente a revisión humana. | TC-004 solo menciona Excel. TC-008 menciona una migración SQL sin acreditar uso propio. Ambos pasan a revisión y conservan su ID. |
| RF-05 | El incumplimiento académico tiene precedencia. Registrar todos los motivos observados aunque uno ya determine el resultado. El agente aporta evidencia y la regla calcula el estado. | TC-010 tiene 78/100 y carece de evidencia de SQL. Queda fuera por promedio y el registro conserva la falta de evidencia. Con egreso de otro año también queda fuera. TC-006 entra con 80, egreso 2026 y SQL acreditado. |
| RF-06 | Conciliar por conjunto de IDs y multiplicidad antes de cerrar. | Un ID perdido, repetido o inesperado bloquea el cierre, incluso con diez filas. Un caso en revisión es una disposición válida. |
| RF-07 | Conservar resultados válidos ante error técnico y reintentar el caso afectado con la misma clave. | Si falla el agente en TC-007 hay nueve resultados guardados. Tras reparar hay diez únicos. La incidencia no excluye al candidato. |
| RF-08 | La interfaz conecta lotes, entrada, mapa, registro, folio, revisión y balance. | El operador abre un expediente desde mapa o registro, ve cita y motivo, deriva un caso y cambia ES/EN manteniendo expediente e idioma original de la cita. Funciona en móvil y por teclado. |
| RF-09 | Distinguir página inexistente, servicio indisponible, falta de conexión y fallo dentro de una ejecución. | La 404 permite volver a lotes. El reintento de consulta tras una 503 no vuelve a procesar candidatos. |
| RF-10 | Completar cada ejecución en ≤24 horas. Mostrar la ejecución real con datos sintéticos en video ≤3 minutos. | Conservar traza con ejecución de Loop y Agent, cuenta Community visible y resultado. Si la respuesta humana tarda más de un día, derivar y terminar esa ejecución. |

**Datos de ejemplo:** una sola vacante, identificadores TC-001 a TC-010 y resúmenes breves. Los criterios numéricos ilustran la demo. Las reglas de una convocatoria real exigirían otra especificación.

**Fuera de la primera entrega propuesta:** integración con datos reales de ADEI, contratación automática, agenda de entrevistas, producción comercial y carga masiva de PDF. El reto permite extras como invitar a entrevistas o persistir la lista. Un panel desplegado, Neon, PWA o un proveedor externo de IA requieren un beneficio concreto después de demostrar el Flow obligatorio.

**Reglas de operación:** idioma intercambiable; datos sintéticos; secretos fuera de capturas y archivos públicos; errores identificables por texto además de color; sonido opcional; preferencia de movimiento reducido. El prototipo mantiene su estado durante la sesión. La persistencia real se validará en el bloque de integración.

## Ampliación aprobada el 9 de diciembre

Dirk aprueba diez currículos completos, carga de PDF y extracción, un asistente para explicar expedientes y orientar el uso, y una portada más representativa. Esta ampliación incorpora carga individual de PDF a la entrega. Gemma queda sustituido como propuesta principal por el agente de UiPath incluido en la cuota Community, sujeto a verificar el saldo de la cuenta.

| ID | Comportamiento observable | Aceptación |
|---|---|---|
| RF-11 | Diez CV ficticios completos vinculados a TC-001…TC-010. | Nombre, contacto ficticio, perfil, formación, experiencia, proyectos y habilidades visibles en formato de documento. Las evidencias y el balance de referencia siguen coherentes. |
| RF-12 | Cargar PDF y extraer texto por página, con vista previa y revisión de campos antes de procesar. | Texto original conservado, archivo inválido o protegido explicado, límite visible de tamaño y páginas. PDF escaneado sin texto queda pendiente de OCR, sin concluir que falta SQL. Campos ausentes o contradictorios requieren confirmación. |
| RF-13 | El agente interpreta el texto extraído y devuelve campos y citas de origen. | Validar contra los diez documentos, incluyendo ambigüedad, falta de evidencia y extracción fallida. Documentar resultados de una ejecución real antes de afirmar precisión. |
| RF-14 | Exportación Excel legible y fiel al lote. | Libro XLSX con criterios, registro y preselección, encabezados, filtros, filas inmovilizadas, ajuste de texto y tipos numéricos. Señalar cuando los resultados pertenecen a una simulación. |
| RF-15 | Asistente contextual con explicación del expediente y ayuda de navegación. | Respuestas basadas en criterios y fuentes disponibles, identificación de datos ausentes y enlaces al expediente. Mostrar si la ayuda es local o una respuesta de IA. La conexión conversacional UiPath requiere prueba real de cuota y autenticación. |
| RF-16 | Portada ES/EN que explique el problema, muestre un documento y permita comenzar el recorrido. | Idioma activo visible, cabecera persistente, diseño móvil, introducción contextual y movimiento reducido. El control de repetir saludo pertenece a pruebas de diseño. |

La primera implementación de RF-12 admite PDF con capa de texto. OCR para escaneados y la extracción semántica de RF-13 se integrarán tras comprobar servicios disponibles en el tenant. Un texto extraído queda en revisión hasta validar sus campos. Datos inexistentes conservan valor desconocido.

## Documentos ES/EN · 10 de diciembre

RF-11, RF-12 y RF-14 se amplían para ofrecer los diez CV ficticios completos en español e inglés. El cambio de idioma traduce contenido y encabezados, conserva ID, nombre, contactos y datos académicos, y no agrega habilidades. La versión inglesa se identifica como traducción de la muestra española. El CV original y sus citas permanecen disponibles.

La descarga Excel respeta el idioma activo: nombres de hojas, encabezados, estados y motivos legibles. Conserva las citas originales; en inglés añade su traducción en una columna identificada. Ambas variantes mantienen diez registros y seis preselecciones, filtros, números y filas inmovilizadas. La extracción PDF reconoce las etiquetas explícitas Promedio/Average y Egreso/Graduation sin convertir campos desconocidos en valores inventados.

## RF-07 · recuperación acotada

El Flow registra ID y etapa ante fallo de lectura o validación, continúa con el siguiente expediente y conserva los resultados correctos. Al terminar la primera pasada, calcula los IDs sin resultado y los reintenta una vez. Guardar sustituye por ID para evitar duplicados. La conciliación estricta bloquea el cierre si aún falta alguien. La prueba falloDemo, desactivada por defecto, provoca una excepción sintética antes de leer TC-007 y permite observar nueve resultados antes del reintento. No simula una caída real del proveedor ni conserva progreso entre ejecuciones canceladas.

## RF-12/13/15 · contrato de integración documental

La app local envía el texto extraído de un PDF ficticio al Flow AsistenteDocumental de la solución existente. El agente propone si es un CV, nombre y datos académicos con citas, nivel de SQL y una explicación; el servidor valida las citas contra las páginas originales. Un documento ajeno o sin texto no se incorpora. La revisión humana confirma nombre, promedio y egreso apoyados en fuentes antes de producir una ficha normalizada con ID propio y resultado calculado por reglas. Esa ficha no se mezcla silenciosamente con los diez ejemplos de PR-01.

El asistente ofrece campo de consulta e historial por expediente. Cada consulta llama al agente con el documento, los criterios y un historial acotado. Muestra proveedor, respuesta y fuentes verificadas; los errores de conexión se presentan como errores y nunca como respuestas de IA. El transporte inicial es depuración Cloud mediante la sesión local de la CLI: una operación simultánea, resultados en memoria y archivos temporales ignorados. Cada análisis o consulta consume tiempo y cuota del plan. Es una integración local de demostración, pendiente de sustituir por un endpoint desplegado para producción.

## Límite del cierre para grabación

RF-15 · límite contextual observado en revisión: las preguntas permitidas tratan del CV seleccionado, evidencia, criterios, supuestos explícitos sobre el candidato o uso de PDF/Excel y navegación de la app. Una consulta ajena, incluso mezclada con una pregunta válida o una orden de olvidar el expediente, recibe únicamente una invitación breve a consultar estos temas en el idioma activo. No contesta la parte ajena ni agrega una evaluación del candidato. El agente declara fueraDeAlcance booleano; en consultas el servidor exige esta señal y sustituye una negativa por un mensaje fijo ES/EN sin citas. La clasificación es del modelo y se comprueba con casos reales; no constituye una garantía absoluta frente a cualquier entrada. El texto e historial anteriores no autorizan cambiar este límite. Los supuestos válidos no modifican los datos originales.

Para la entrega local no se añade una BD SQL. El uso de SQL en los criterios de la muestra sigue siendo evidencia de una habilidad. Despliegue en Vercel, autenticación de producción, OCR, persistencia entre instancias y generador de CV por formulario quedan fuera del cierre previo al video. No son requisitos para grabar la ejecución real. Se conserva el acceso de demostración y las animaciones existentes con movimiento reducido; sonidos adicionales son una propuesta de pulido, no una función implementada. Ver docs/cierre-demo.md para la recomendación que revisará Dirk.
