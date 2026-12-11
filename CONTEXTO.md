# Traza Campus · estado vigente

Actualizado el 10 de diciembre de 2026. Leer AGENTS.md, esta nota, docs/repositorios.md y specs/001-preseleccion/spec.md al retomar.

## Decisiones aprobadas

Reto 4: diez candidatos sintéticos, Loop, Agent, reglas académicas y preselección explicable. SQL ausente o ambiguo con datos académicos válidos deriva a revisión. El incumplimiento académico tiene precedencia y conserva todos los motivos. Cada ID debe conservar exactamente un resultado; una incidencia técnica no excluye al candidato.

Dirk aprobó ES/EN, diez CV completos, carga de PDF, extracción, Excel, asistente contextual y nueva portada. UiPath es el proveedor principal; Gemma queda apartado. Método SDD adaptado por Dirk desde hello-sdd y SIGFIE. SIGFIE solo es referencia de lectura.

Commits locales por bloques autorizados, ramas codex/ y revisión por PR. Push, despliegue y entrega requieren autorización específica para el siguiente envío.

## Git comprobado

Repos públicos publicados: [producto](https://github.com/DirkLackut/campus-trace) y [QA](https://github.com/DirkLackut/campus-trace-qa). QA es un repositorio independiente dentro de campus-trace-qa, ignorado por el producto; no es submódulo. Autor local: Dirk Martinez con el correo noreply proporcionado por Dirk.

PR documental #1 en borrador. Dirk autorizó subir las ramas de ejecución y QA: producto PR #2 (https://github.com/DirkLackut/campus-trace/pull/2), QA PR #1 (https://github.com/DirkLackut/campus-trace-qa/pull/1), ambos borradores y sin merge. Commits publicados: 1e8faec, d06db06 y 7e4d5b5. El bloque siguiente se trabaja localmente en codex/recuperacion-maestro de ambos repos, sobre las ramas publicadas. No se envió aún este bloque nuevo. Consultar git log para sus commits finales.

## Comprobado

- Servidor local: npm start desde campus-trace, puerto 8122. Tras reiniciar el equipo hay que iniciarlo de nuevo. La interfaz demuestra el recorrido con lecturas simuladas.
- Diez CV españoles y diez traducciones inglesas de una página. Extracción PDF con texto y campos académicos explícitos. Excel bilingüe con tres hojas, filtros, números y filas inmovilizadas.
- Suite: 19 aprobadas, cero fallidas y cero omitidas. Navegador verificado previamente a 390 y 1280 px en ambos idiomas.
- Ejecución real #4 en Maestro Automate completada el 10 de diciembre, 18:23:00–18:24:33 de Guatemala: diez lecturas, diez evaluaciones y conciliación completada. GPT-4.1 mini. Balance adaptado: 6 preselecciones, 2 revisiones, 2 fuera; cero diferencias con la referencia. Ver docs/evidencia-maestro.md.
- Se aclaró la instrucción SQL: desarrollar un tablero con consultas SQL acredita uso personal; acompañar al equipo en una migración sigue ambiguo. Ejecutar solo lectura falló porque la entrada depende del Loop; el flujo completo sí funciona.
- Se convirtió el diseñador de Orchestrate a Automate. Conservar .maestro_automate y perfil Lite al recompilar desde SDK.

## Pendientes y siguiente bloque

1. RF-07: rutas de error conectadas, incidencias por ID, continuidad del lote y un reintento de pendientes implementados. Cloud #5 recuperó TC-007 después de un fallo sintético antes del agente; diez resultados, balance adaptado 6/2/2. Pendientes: caída real del proveedor y persistencia tras cancelar o reiniciar una instancia. falloDemo=false en la versión final.
2. RF-12/13: identificar CV, revisar campos y fuentes, normalizar y enviar su texto al agente. La carga actual solo prueba extracción: no valida elegibilidad ni incorpora al lote. Un documento ajeno no debe convertirse automáticamente en candidato. OCR pendiente.
3. RF-15: conversación contextual con historial, consulta y fuentes. La ayuda actual es local y se etiqueta como tal.
4. RF-10: grabación real, montaje y narración inglesa. El correo aportado señala el 12 de diciembre a las 17:59 de Nicaragua; confirmar formulario antes de enviar.
5. Medir créditos antes/después de otra prueba. Las capturas del plan no acreditan consumo por ejecución ni acceso ilimitado.

Estimación orientativa del alcance ampliado: 70%. La ejecución nominal está validada; el porcentaje no representa aprobación del reto ni precisión sobre CV arbitrarios. Pedir opinión a Dirk cuando haya un recorrido integrado de PDF y asistente que pueda probar.
