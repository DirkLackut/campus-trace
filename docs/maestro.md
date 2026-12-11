# Abrir y probar el Flow de Traza Campus

En VS Code abre la carpeta campus-trace. La solución para el diseñador de UiPath está en [PreseleccionSolution.uipx](../PreseleccionSolution/PreseleccionSolution.uipx). El [Flow](../PreseleccionSolution/Preseleccion/Preseleccion.flow) y la [fuente editable](../PreseleccionSolution/Preseleccion/.flow-sdk/Preseleccion.flow.ts) están dentro de la solución. El SDK también genera el archivo agent.json para el agente integrado.

La extensión instalada es UiPath Maestro (uipath.uipath-maestro, 1.207.19). Se comprobó la CLI uip 1.207.0 y se instaló @uipath/maestro-builder-sdk. El proyecto usa el modelo gpt-4.1-mini-2025-04-14 del catálogo devuelto por la CLI, comprobado en la ejecución nominal #4. [Desarrollo en VS Code](https://docs.uipath.com/maestro-automate/automation-cloud/latest/user-guide/build-in-vs-code)

## Qué hace esta versión

El disparador manual carga el lote sintético PR-01 y verifica sus IDs. Loop recorre los diez expedientes. El agente recibe solo el resumen y devuelve el nivel de evidencia de SQL y una cita textual. La regla conserva todos los motivos y el ID. Una cita ajena o una respuesta inválida provoca un error técnico. El paso final concilia las salidas contra las entradas antes de terminar. La variable de salida resultados conserva las filas y el paso conciliar produce el objeto con entrada y salida que acepta QA.

El repositorio de QA prueba el código JavaScript de los nodos compilados con respuestas controladas. La portada y la mesa local simulan las lecturas. El prototipo ya demuestra retomar un ID. En Maestro resta implementar y verificar la continuidad por expediente cuando falle una llamada, así como el reintento sin duplicados. La versión actual puede detener la ejecución ante ese fallo.

## Repetir la comprobación local

Desde PreseleccionSolution/Preseleccion, ejecutar en orden y corregir cualquier error antes del siguiente comando.

```powershell
uip maestro flow check .flow-sdk/Preseleccion.flow.ts --source
uip maestro flow compile .flow-sdk/Preseleccion.flow.ts -o Preseleccion.flow
uip maestro flow validate Preseleccion.flow
```

Desde campus-trace-qa, ejecutar npm test. Para la prueba de interfaz en Chrome en Windows, usar node navegador.cjs. La variable CAMPUS_BROWSER admite otra ruta al ejecutable Chromium. El perfil de prueba es temporal. La opción --captura guarda la portada sintética en diseno/portada.png.

## Primera prueba en Community

Confirmar en la extensión el tenant Community y que el diseñador abre el Loop y el agente. Mantener los secretos en la sesión local. Antes de depurar en Cloud, confirmar el tenant y la disponibilidad de ejecuciones del plan. En el historial, comprobar el resumen recibido y la cita devuelta, las diez iteraciones, el resultado de TC-004 y los dos motivos de TC-010. Contrastar el objeto de conciliar con npm run verificar -- ruta/al/lote.json. El resultado esperado con la muestra es 6 preselecciones, 2 revisiones y 2 fuera. Registrar discrepancias antes de grabar la demo.

## Ejecución real verificada · 10 de diciembre

El diseñador y la prueba #4 se ejecutaron en Maestro Automate, con GPT-4.1 mini, diez lecturas y evaluaciones y conciliación completada en 92,389 segundos. El balance adaptado dio 6/2/2 sin discrepancias. Ver [evidencia y límites del método](evidencia-maestro.md). La exportación de spans requiere el adaptador de QA; no contiene directamente la salida de los scripts.

Para repetir: abrir el Flow completo y usar Ejecutar depuración. No iniciar lectura aisladamente: su variable de entrada pertenece al Loop. Conservar el archivo .maestro_automate y runtimeOptions.profile Lite de operate.json. La fuente SDK conserva la lógica y el prompt; tras recompilar comprobar estos ajustes del diseñador antes de ejecutar.

La prueba nominal cierra la comprobación inicial de acceso. Continúan pendientes recuperación por ID, PDF completo y asistente. Los archivos predeterminados evals no representan evaluaciones ejecutadas.

## Recuperación por expediente

La segunda pasada se limita a candidatos sin resultado. Un fallo de lectura o validación registra ID y etapa y continúa el Loop. Si falla de nuevo, conciliar bloquea el cierre y conserva los resultados e incidencias de la ejecución. falloDemo=false en la versión normal; true provoca un fallo sintético antes de leer TC-007. La variable no cambia criterios ni respuestas del agente. No hay persistencia externa ni recuperación tras cancelar la instancia. Ver docs/evidencia-maestro.md para el alcance de la prueba Cloud.
