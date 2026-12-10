# Traza Campus / Campus Trace

## Estado vigente tras confirmar Git

Dirk proporcionó su correo noreply de GitHub y se configuró localmente con el nombre Dirk Martinez. El 10 de diciembre se publicaron cinco commits iniciales del producto en [DirkLackut/campus-trace](https://github.com/DirkLackut/campus-trace) y tres de QA en [DirkLackut/campus-trace-qa](https://github.com/DirkLackut/campus-trace-qa). Ambos repositorios son públicos y sus ramas `main` quedaron sincronizadas. Dirk pidió trabajar los cambios siguientes en ramas para revisar antes de integrar. La rama documental actual es `codex/flujo-github`; consultar el estado local y remoto antes de continuar.

La carga se denomina ahora prueba de extracción de CV ficticio: admite PDF con texto sin certificar que sea un currículo, no decide elegibilidad ni incorpora al lote. Dirk solicita explicar y delimitar su uso. Propuesta pendiente de implementación: identificar documento, extraer campos con fuente, revisar y confirmar, generar ficha normalizada conservando original, y procesar en Maestro. Un CV que incumple promedio debe conservar expediente y motivo; un documento ajeno no se incorpora como candidato. El asistente conversacional contextual sigue pendiente; Dirk espera campo de consulta, historial y evidencias accesibles.

Actualizado el 10 de diciembre de 2026. Punto de entrada para Codex de escritorio, VS Code y Dirk.

## Decisiones vigentes

- Origen metodológico confirmado por Dirk: [hello-sdd de MoureDev](https://github.com/mouredev/hello-sdd) fue el referente principal para comenzar SIGFIE. Traza Campus continúa la adaptación de Dirk.
- Video final: Dirk encarga a Codex el montaje de la ejecución real y quiere narración generada en inglés. Voz concreta, proveedor y estilo se elegirán al tener material de la demo.

- Reto 4 de Automate Campus Quest. Carpeta acordada: `campus-trace`. Esta copia se creó dentro del espacio de trabajo actual.
- Principio heredado de SIGFIE: toda persona que entra al lote conserva exactamente un resultado identificable antes del cierre técnico. Un resultado de revisión es válido.
- Si cumple promedio y egreso, SQL ausente o ambiguo pasa a revisión humana. Ante incumplimiento académico queda fuera y conserva cada motivo de evidencia. El agente extrae habilidades con evidencia. Las reglas explícitas evalúan los criterios. Trabajamos exclusivamente con datos sintéticos.
- Español e inglés con cambio en la misma vista. La cita original conserva su idioma. La identidad de diseño está en los SVG de la galería.
- La combinación de registro, mapa y folio es una propuesta para evaluar. El umbral 80/100, SQL y el egreso en 2026 son reglas **de la muestra**. Dirk confirmó que TC-010 con 78/100 y sin SQL queda fuera por promedio y conserva el motivo de evidencia ausente.
- Escritorio prepara documentación, código y pruebas. Dirk autorizó commits por bloques y la publicación inicial de los dos repositorios públicos en su cuenta. Los servicios, datos y despliegue de ADEI quedan fuera del alcance. La entrega de la participación requiere autorización específica.

## Dónde continuar

| Necesidad | Archivo o directorio |
|---|---|
| Reglas para cada sesión, incluidos los cierres automáticos de QA | [AGENTS.md](AGENTS.md) |
| Requisitos, criterios verificables, plan y tareas | [Especificación 001](specs/001-preseleccion/spec.md) · [Plan y tareas](specs/001-preseleccion/plan.md) |
| Qué repos se usaron en SIGFIE y con qué evidencia | [Inventario](docs/repositorios.md) |
| Portada, acceso de demostración, saludo animado y mesa de lectura | [Portada interactiva](diseno/inicio.html) |
| Proyecto nativo, requisitos instalados y pasos de validación | [Flow de Maestro](docs/maestro.md) |
| Flujo completo de diseño, desde entrada hasta preselección | [Mockup integrado](diseno/recorrido.html) |
| Alternativas, tipografía, archivos vectoriales y audio | [Estudio visual](diseno/estudio/index.html) |
| PDF traducido, condiciones de entrega y tecnología | [Traducción](docs/Automate_Campus_Quest_ES.md) · [Convocatoria](diseno/estudio/convocatoria.html) |
| Banco de QA independiente | [campus-trace-qa](campus-trace-qa/README.md) |
| Preparación y control de la grabación | [Plan del video](docs/video.md) |

## Estado comprobado

Mockup local interactivo con diez candidatos y tres salidas. El producto tiene su repositorio en `campus-trace/.git` y QA en `campus-trace-qa/.git`, excluido del producto por `.gitignore`; no es un submódulo. Los dos remotos son públicos y la línea base está en `main`. El trabajo nuevo se prepara en ramas `codex/` y pasa por revisión antes de integrarse.

Pruebas de contrato y transiciones del mockup disponibles mediante `npm test` desde la carpeta de QA. El lote nominal de referencia da 6 preseleccionados, 2 por revisar y 2 fuera de criterio. Las pruebas también incluyen pérdidas, duplicados, citas ajenas y fallos técnicos. El prototipo simula al agente; la evidencia real de Loop y Agent se recogerá al ejecutar Maestro con una cuenta Community Edition.

El Flow nativo está compilado y validado localmente. Falta probarlo en Community, integrar la recuperación por ID después de fallos técnicos, recoger la traza, grabar y entregar. Vercel, Neon y PWA son ampliaciones propuestas. Para el plazo de trabajo, el correo local señala el sábado 12 de diciembre a las 17:59 hora de Nicaragua. El jueves 10 fue el objetivo interno propuesto para tener el video. La duración del trabajo restante depende en especial del primer recorrido real en Maestro.

## Al retomar

Dirk aportó cinco referencias de diseño, móvil y video. El [análisis de los cinco repositorios](docs/repositorios.md#cinco-referencias-propuestas-por-dirk-para-traza-campus) recoge sus licencias, procedencia, uso comprobado y posible aplicación. Para la primera toma real, HyperFrames queda como candidato de edición junto al montaje local previsto.

Leer este documento, `AGENTS.md` y la especificación activa. Revisar las tareas pendientes y ejecutar la suite antes de cambiar comportamiento. El siguiente bloque con mayor valor consiste en validar el acceso en VS Code, ejecutar un resumen sintético en Maestro y comparar su salida con RF-03 y RF-04. Se pueden agregar al inventario los enlaces adicionales que aporte Dirk, indicando dónde intervinieron.


## Revisión solicitada por Dirk

El README principal está en inglés y enlaza un recorrido de revisión en español. Se priorizan frases directas para facilitar la traducción del navegador. El estudio de marca se consulta desde la documentación. El enlace al estudio se retiró de la navegación de la mesa.

Se interpretó la petición del encabezado como una cabecera persistente con logo y controles al desplazarse. El texto de presentación forma parte del contenido desplazable. Se implementó con position sticky.

La captura de VS Code confirma sesión UiPath iniciada y solución detectada. Queda observar la ejecución real. El repositorio padre en New project permanece sin modificar. La raíz de producto y la independencia de QA se concretaron el 10 de diciembre. README y docs/recorrido-de-revision.md registran el orden de los bloques revisables.

## Revisión de la muestra y alcance por confirmar

Dirk pide mayor profundidad en los diez expedientes, con formato de currículo completo, más contexto para la evidencia y una portada más elaborada con imágenes minimalistas. El selector de idioma se corrigió a ES / EN, con el idioma actual destacado y la acción anunciada en el idioma de la interfaz.

La preparación de currículos ficticios completos debe conservar coherencia entre formación, habilidades, proyectos y las salidas previstas. En particular, los CV de TC-004 y TC-010 deben carecer de evidencia de SQL, y TC-008 debe conservar una mención ambigua. Antes de pasar el documento completo al agente se debe ampliar el contrato de entrada y verificar de nuevo el lote.

Dirk aprobó diez CV completos, carga PDF y extracción, y asistente con ambas funciones. La spec incorpora RF-11 a RF-16. La aprobación llegó el 9 de diciembre.

El Flow actual especifica gpt-4.1-mini-2025-04-14. La interfaz local simula la lectura. UiPath es el proveedor principal acordado, sujeto al saldo Community. Gemma queda apartado. Una futura explicación contextual debería recibir los criterios y el expediente, citar la evidencia y reconocer información ausente. El diseño de instrucciones y contexto se debe registrar con claridad, junto al proveedor y modelo que realmente se invoque.

Repetir saludo es un control de evaluación de la animación. Se propone un saludo breve al entrar a la mesa en la experiencia final. Para la portada se propone presentar la tarea universitaria, una vista de currículo con su evidencia y un recorrido claro de recepción, análisis y revisión. La propuesta visual y el alcance del asistente requieren la siguiente revisión de Dirk.

## Cierre de la sesión interrumpida del 9 de diciembre

Revisado el 10 de diciembre. Existen diez CV PDF de una página en diseno/cv. La portada y documentos.html permiten navegar por el currículo completo. servidor.cjs sirve la app en http://127.0.0.1:8122, recibe PDF con texto y exporta un libro XLSX con criterios, registro y preselección de muestra. El libro tiene filas inmovilizadas, filtros y formato. La extracción recupera texto por página y solo sugiere promedio y egreso explícitos. El análisis semántico, OCR, confirmación e incorporación de documentos cargados al lote y conversación IA siguen pendientes. La ayuda del expediente está identificada como local.

El README se actualizó para npm start. La comprobación del reto, las cuotas y la fecha de entrega está en docs/verificacion-reto.md. La fuente de SDD y los repos de referencia siguen en docs/repositorios.md. Maestro requiere una prueba real de cuenta y la recuperación por ID antes de grabar la entrega.

La sesión se interrumpió antes de terminar la comprobación y documentar estos cambios. El Excel descargable se regeneró con los filtros y colores corregidos. Se conservó el objetivo de una página por CV.
## Servidor y Git comprobados el 10 de diciembre

El servidor se reinició como proceso independiente oculto. Atiende en http://127.0.0.1:8122. Sus registros están en tmp/servidor.log y tmp/servidor-error.log, excluidos de Git. Un reinicio del equipo requiere volver a iniciarlo con npm start.

En esa comprobación se creó el repositorio local del producto en campus-trace, rama codex/inicio. campus-trace-qa conservó su repo independiente, excluido del principal. Entonces todavía faltaban el correo de autor, los remotos y la publicación. Ese estado histórico quedó superado por la publicación descrita al principio de este documento.

## PDF y Excel bilingües · 10 de diciembre

Diez CV españoles en diseno/cv y diez traducciones inglesas en diseno/cv/en. El selector ES/EN traduce el documento completo y la impresión. Excel adapta hojas, estados y motivos al idioma; la versión inglesa conserva la cita española y añade una columna de traducción. La extracción reconoce etiquetas explícitas en ambos idiomas. Los 20 PDF tienen una página, y ambos Excel conservan 10 registros y 6 preselecciones, filtros y datos numéricos.

Verificación en esa etapa: 17 pruebas locales aprobadas, ninguna omitida; navegador en 390 y 1280 px; revisión visual de PDF y Excel. Maestro real, créditos y persistencia siguen pendientes. Se reinició el servidor local para cargar la exportación bilingüe. Los bloques documentales y de contrato que entonces esperaban el correo del autor ya forman parte de los commits publicados.
