# Repositorios y procedencia

Revisión del 9 de diciembre de 2026. Fuentes inspeccionadas en lectura: historial, ramas, archivos versionados, licencias de skills, planes, manifiesto npm y resultados de QA. En el checkout local `Desktop/SIGFIE-ADEI/sigfie-app`, el remoto es `DirkLackut/SIGFIE-ADEI`. La referencia local de `origin/main` apunta a `5737e58`. La rama de trabajo `spec/004-bloqueo-y-dominio` apunta a `bcc1567` y contiene una cuarta spec sobre endurecimiento del acceso. Esta distinción explica por qué el examen inicial de main identificó tres. El inventario se refiere a evidencia del repositorio; conversaciones o repos privados externos pueden aportar otra procedencia.

| Fuente | Evidencia y función | Decisión para Traza Campus |
|---|---|---|
| [mouredev/hello-sdd](https://github.com/mouredev/hello-sdd) | Dirk confirmó el 9 de diciembre que fue su principal punto de partida para SIGFIE y que después adaptó el método. El curso incluye plantillas en `samples/` y un ejemplo desarrollado en `habits-cli/`. Licencia Apache-2.0. | Preservar la secuencia de acordar una especificación, ejecutar por tareas y verificar. Las convenciones de SIGFIE y el repo de QA de Traza Campus son adaptaciones locales. |
| [DirkLackut/SIGFIE-ADEI](https://github.com/DirkLackut/SIGFIE-ADEI) | Repo del producto. Constitución, AGENTS, specs, código, migraciones, tests y evidencias. `.claude/skills/spec-generator` incluye la guía y la plantilla con trazabilidad al SRS. `marca-adei` recoge reglas locales de marca. | Transferir el método, integridad de resultados, datos ficticios y pruebas vinculadas a requisitos. Mantener identidad y datos propios del nuevo proyecto. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `.claude/skills/impeccable/INSTALACION-SIGFIE.md` documenta copia y uso para crítica, auditoría y adaptación visual. | Fuente de diseño consultable si un problema lo justifica. |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Ocho skills coinciden por nombre y contienen atribución a Emil Kowalski: animation-vocabulary, ask-sonner, break-ui, emil-design-eng, find-animation-opportunities, mobile-native, pick-ui-library y review-animations. El historial versiona las copias. No quedó identificada la revisión upstream exacta. | Especialmente pertinentes break-ui y mobile-native para excepciones, etiquetas largas y pantallas pequeñas. Su presencia histórica no instala herramientas en Traza Campus. |
| [ehmo/platform-design-skills](https://github.com/ehmo/platform-design-skills) | El NOTICE de Impeccable acredita sus referencias de iOS y Android. Procedencia indirecta. | Referencia de patrones móviles. |
| [github/spec-kit](https://github.com/github/spec-kit) | Referente público de SDD. En los archivos inspeccionados faltan huellas que demuestren una instalación o importación formal. La plantilla que sí aparece es spec-generator. | Candidato opcional si Dirk confirma que lo usó o aporta otro flujo. El SDD local ya se puede ejecutar. |
| campus-trace-qa | Repositorio Git independiente y público: https://github.com/DirkLackut/campus-trace-qa. | Contrato de lotes, oráculo sintético, pruebas de regresión y política de ejecución por tarea. |

### Menciones de catálogo y dependencias

La skill pick-ui-library enlaza explícitamente a [pmndrs/leva](https://github.com/pmndrs/leva), [vercel/satori](https://github.com/vercel/satori), [benjitaylor/liveline](https://github.com/benjitaylor/liveline), [lukeed/clsx](https://github.com/lukeed/clsx) y [pacocoursey/next-themes](https://github.com/pacocoursey/next-themes). Son sugerencias dentro de un catálogo. Su mención no acredita que el producto las adoptara como dependencias directas.

El package.json sí declara Next.js, React, Supabase (cliente, SSR y CLI), TypeScript, Vitest, PGlite, pg, ESLint, herramientas de Tailwind, Fontsource, Motion, Sonner y fflate, además de paquetes de tipos. Son herramientas y dependencias del producto. El informe de seguridad registra pruebas con Newman y ZAP y la auditoría de npm. El árbol inspeccionado contiene la suite en tests/ y los informes bajo docs/seguridad/. No apareció un checkout/submódulo de QA separado en Git ni un workflow de GitHub Actions en esa revisión.

### Fuentes para verificar o ampliar

- [Skill local de especificaciones](https://github.com/DirkLackut/SIGFIE-ADEI/tree/5737e58/.claude/skills/spec-generator) · [Guías y skills copiadas](https://github.com/DirkLackut/SIGFIE-ADEI/tree/5737e58/.claude/skills)
- [Pruebas del proyecto](https://github.com/DirkLackut/SIGFIE-ADEI/tree/5737e58/tests) · [Resultados de seguridad](https://github.com/DirkLackut/SIGFIE-ADEI/blob/5737e58/docs/seguridad/resultados.md)

### Cinco referencias propuestas por Dirk para Traza Campus

Revisión del 9 de diciembre de 2026. Dirk facilitó los nombres. Se identificó «Awesome Design.md» con la colección de VoltAgent e «impecablle» con la fuente que ya figura en SIGFIE. En esta revisión se consultaron los proyectos y se contrastaron con la interfaz HTML/CSS/JS, el Flow y el plan de grabación. Las incorporaciones que siguen son propuestas.

| Proyecto y licencia declarada | Aplicación concreta | Uso y decisión propuesta |
|---|---|---|
| [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) · MIT | Colección de análisis de sistemas visuales. Su estructura serviría para documentar cómo usar el SVG en pestaña y cabecera, qué tamaño dar a una cita y cómo distinguir revisión, exclusión e incidencia técnica en ambos idiomas. | Referencia documental. Partir de las pantallas y la paleta propias al redactar una guía breve de marca. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · Apache-2.0 | Aplicar su crítica visual a TC-010. En móvil debe poder leerse de un vistazo que el promedio determina la exclusión y que la falta de evidencia SQL queda registrada. Repetir la lectura en inglés y con teclado. | Uso histórico documentado en SIGFIE. Para Traza Campus propongo una revisión sobre el prototipo y convertir cada hallazgo reproducible en una tarea o prueba de RF-08. |
| [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) · [MIT con Commons Clause](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) | [Text Type](https://reactbits.dev/text-animations/text-type) permite comparar la cadencia del saludo. En la mesa interesa que el motivo se pueda leer inmediatamente y que el saludo respete la preferencia de movimiento reducido. | Demostración visual consultada. El saludo actual es JavaScript propio. Si en una versión React se incorpora un componente, conservar el aviso de licencia. Se permite el uso en aplicaciones y se restringe redistribuir los componentes como producto reutilizable. |
| [expo/expo](https://github.com/expo/expo) · MIT | Framework de React para Android, iOS y web. Sería pertinente si la oficina necesitara una app móvil distribuida, por ejemplo para recibir y abrir en el teléfono una revisión asignada. | Opción futura. La mesa responsive ya cubre el recorrido móvil del reto. Una app nativa añadiría un segundo entorno de pruebas antes de validar Maestro en Community. |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · Apache-2.0 | Monta material propio y renderiza composiciones HTML a MP4. Con una toma real de OBS se podría acercar el nodo Agent, rotular el ID y sincronizar subtítulos con la voz inglesa. | Candidato para el montaje. Con la primera toma real, comparar un fragmento de 10–15 segundos con un recorte sencillo en FFmpeg. Elegir según legibilidad de los nodos, sincronía y tiempo de producción. La voz sigue pendiente de elección. |

De estos cinco, el inventario histórico acredita el uso de Impeccable en SIGFIE. Los otros cuatro quedan registrados por su evaluación para Traza Campus. El método SDD conserva la procedencia documentada en hello-sdd y el control funcional sigue en campus-trace-qa.


La exportación usa write-excel-file 4.1.1 (MIT) y la extracción usa pdfjs-dist (Apache-2.0). El servicio local se incorpora para probar subida y descarga desde el navegador. Las versiones exactas quedan en package-lock.json.
