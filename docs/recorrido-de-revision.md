# Recorrido de revisión de Traza Campus

## Qué existe ahora

La carpeta de trabajo es campus-trace dentro de Documents/ChatGPT/New project. Desde campus-trace, npm start inicia http://127.0.0.1:8122. Ese enlace permite la carga de PDF y la descarga Excel. Maestro tiene su solución dentro de PreseleccionSolution. Los documentos y SVG de marca se consultan desde el README y el estudio local. El logo, icono y colores forman parte de la aplicación.

La captura enviada por Dirk confirma sesión iniciada en la extensión UiPath y una solución detectada. La comprobación pendiente consiste en observar una ejecución real. La interfaz usa datos sintéticos y simula la lectura. El acceso es de demostración. El Flow ya está compilado y validado localmente. La recuperación por ID en Cloud sigue pendiente.

## Probar la interfaz

| Paso | Acción | Qué comprobar |
|---|---|---|
| Portada | Abrir diseno/inicio.html y desplazarse hacia abajo | Logo, idioma y acceso siguen visibles en la cabecera. |
| Documentos | Explorar los diez currículos | Abrir TC-010 y comparar el documento con la explicación local. |
| Exclusión | Elegir TC-010 y pulsar Ver lectura del agente | Fuera de criterio, promedio inferior a 80 y falta de evidencia SQL. |
| Revisión | Elegir TC-004 y repetir lectura | Por revisar, falta de evidencia de SQL. |
| Idioma | Pulsar English | La interfaz cambia. La cita original permanece en español. |
| Acceso | Pulsar Entrar a la mesa y Abrir sesión de demostración | Aparece la mesa de lotes. |
| Lote | Preparar lote, Ejecutar muestra, Procesar siguiente tramo dos veces y Ver preselección | 6 preseleccionados, 2 por revisar y 2 fuera. |
| Evidencia | Abrir Registro y elegir un ID | Se pueden consultar su texto y los motivos. |
| Derivación | Abrir Revisión, seleccionar TC-004 y Derivar a revisión | Se conserva el ID con seguimiento de derivación. |
| Recuperación | En Probar escenario elegir Fallo del agente, ejecutar los tramos y Simular reparación y verificar | El cierre se bloquea hasta recuperar el expediente. |
| Errores | Elegir 404, 503 y Sin conexión | Cada pantalla explica cómo recuperar la navegación. |

Para las observaciones, indica la pantalla, lo que esperabas, lo que ocurrió y el cambio que prefieres. Puedes comenzar por tamaño del texto, colores, claridad del resultado y comodidad en el teléfono.

## Abrir Maestro

En VS Code, usa Abrir solución y selecciona PreseleccionSolution/PreseleccionSolution.uipx. Dentro, abre Preseleccion/Preseleccion.flow. El lienzo debe contener el bucle expediente y el agente lectura. La sesión ya aparece iniciada en la captura. La siguiente verificación técnica será ejecutar con los datos sintéticos y contrastar las salidas, consumo disponible y recuperación.

## Historia de Git

Actualizado el 10 de diciembre de 2026. El [producto](https://github.com/DirkLackut/campus-trace) y [QA](https://github.com/DirkLackut/campus-trace-qa) son repositorios públicos independientes. Los primeros cinco commits del producto y tres de QA están publicados en `main`. QA permanece dentro de la carpeta local del producto, excluido por `.gitignore`; una clonación del producto no trae QA. El repositorio superior en New project no se modificó. El autor configurado localmente es Dirk Martinez con su correo noreply de GitHub.

Los grupos de commits propuestos son los siguientes. Cada grupo se revisa y prueba antes de guardarlo, y tiene una descripción concreta.

1. Requisitos, decisiones y referencias del reto.
2. Identidad visual y documentos de marca.
3. Portada, mesa y navegación bilingüe.
4. Flow de Maestro y contrato de resultados.
5. Recuperación y evidencia de las pruebas reales.
6. README final, guion y materiales de entrega.

QA tiene su propia secuencia de commits para el contrato, regresiones y validación del Flow. Un commit guarda un punto de revisión local. Un push publica los commits en el remoto configurado. La preferencia de Dirk es revisar grupos pequeños y mantener la historia por cambios.

## Flujo de ramas y revisión

La publicación inicial dejó una línea base en `main`. Desde ahora, cada cambio coherente comienza en una rama corta `codex/<tema>` creada desde `main`; esta corrección documental usa `codex/flujo-github`. La spec se modifica primero si cambia una regla. Después se implementa, se ejecuta la prueba relevante y se guarda un commit con un mensaje que describa el cambio. Se publica la rama para abrir un pull request de revisión; `main` recibe el cambio únicamente tras revisar el diff, comprobar los controles y aprobar la integración. No se usa `git push --force` en `main`.

Producto y QA conservan historias independientes. Si una regla exige cambios en ambos, se preparan dos ramas y dos PR enlazados, con el mismo ID de requisito. El contrato de QA se verifica primero; la prueba integrada se ejecuta con ambas carpetas presentes y revisiones identificadas. La CI autónoma de QA no demuestra por sí sola el funcionamiento de Maestro ni de la interfaz real. La ejecución de Maestro en Community se comprueba aparte y se registra con evidencia sintética.

GitHub Issues puede registrar cada requisito o defecto, y un Project puede ordenar pendientes, en curso, en revisión y completados. No hay que confundir estas tareas con el historial de commits: una tarea explica el objetivo, el PR muestra el cambio revisable y el commit guarda la versión. La protección de `main` y los controles obligatorios se configurarán cuando la CI integrada esté lista y revisada; actualmente no están confirmados como activados.

Verificación de esta actualización documental, 10 de diciembre de 2026: `git diff --check` sin errores y `npm test` en `campus-trace-qa` con 17 pruebas aprobadas, ninguna fallida u omitida. Esta comprobación no ejecuta Maestro en Cloud.

## Recorrido añadido el 10 de diciembre

En la portada, pulsa Explorar los diez currículos. Selecciona un expediente y consulta su documento. Los archivos PDF de muestra están en diseno/cv. En Cargar un currículo, selecciona TC-010.pdf y comprueba que el texto incluya el nombre Elena Vargas y que los campos sugeridos sean promedio 78 y egreso 2026. El estado debe permanecer pendiente de revisión y análisis. El botón Descargar Excel de muestra genera un libro con los diez resultados y seis preselecciones. La ayuda local permite explicar el expediente seleccionado o consultar cómo revisar el PDF.
## Actualización de Git del 10 de diciembre

La raíz local del producto es campus-trace y QA conserva su propio repositorio dentro de esa carpeta, excluido del principal. Esta sección registraba la preparación anterior a la publicación; el estado vigente de remotos, autor y ramas se describe en Historia de Git y Flujo de ramas y revisión.

En Documentos, cambia a EN: perfil, formación, experiencia y proyectos deben aparecer en inglés. Imprimir / Guardar PDF conserva ese idioma. Descarga Excel y revisa Criteria, Records y Shortlist. La cita original permanece en español, acompañada de una columna de traducción. En ES aparecen Criterios, Registro y Preseleccion. Los diez PDF ingleses ya están en diseno/cv/en.
