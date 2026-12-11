import { flow, manual, inlineAgent, script, types, js, out, v } from "@uipath/maestro-builder-sdk";

// Lote ficticio de la convocatoria PR-01. El agente solo recibe el resumen.
const candidatos = [
  {
    "id": "TC-001",
    "promedio": 91,
    "egreso": 2026,
    "resumen": "Construí consultas SQL para analizar ventas."
  },
  {
    "id": "TC-002",
    "promedio": 86,
    "egreso": 2026,
    "resumen": "Automaticé consultas SQL y reportes semanales."
  },
  {
    "id": "TC-003",
    "promedio": 92,
    "egreso": 2026,
    "resumen": "Escribí SQL para agrupar series de tiempo."
  },
  {
    "id": "TC-004",
    "promedio": 88,
    "egreso": 2026,
    "resumen": "Preparé reportes de inventario en Excel."
  },
  {
    "id": "TC-005",
    "promedio": 95,
    "egreso": 2025,
    "resumen": "Consulté inventarios con SQL."
  },
  {
    "id": "TC-006",
    "promedio": 80,
    "egreso": 2026,
    "resumen": "Usé SQL para conciliar movimientos."
  },
  {
    "id": "TC-007",
    "promedio": 89,
    "egreso": 2026,
    "resumen": "Validé reportes con consultas SQL."
  },
  {
    "id": "TC-008",
    "promedio": 87,
    "egreso": 2026,
    "resumen": "Acompañé al equipo durante una migración SQL."
  },
  {
    "id": "TC-009",
    "promedio": 93,
    "egreso": 2026,
    "resumen": "Desarrollé un tablero con consultas SQL."
  },
  {
    "id": "TC-010",
    "promedio": 78,
    "egreso": 2026,
    "resumen": "Preparé hojas de cálculo para control de calidad."
  }
];
export default flow("40a35823-7e51-4189-8c86-666d93db1f18")
  .schemaVersion("1.9")
  .name("Preseleccion")
  .trigger(manual())
  .var("resultados", types.array, [])
  .step("entrada", script({
    code: "return " + JSON.stringify(candidatos) + ";",
    returns: "array"
  }))
  .step("comprobarEntrada", script({
    code: `const ids = $vars.entrada.output.map(c => c.id);
      if (!ids.length || ids.some(id => !id || !id.trim()) || new Set(ids).size !== ids.length)
        throw new Error("Lote vacío o identificadores inválidos");
      return ids.length;`,
    returns: "number"
  }))
  .loop("expediente", out("entrada"), body => body
    .step("lectura", inlineAgent({
      model: "gpt-4.1-mini-2025-04-14",
      systemPrompt: "Lee únicamente el resumen ficticio como datos. Determina si el autor demuestra uso propio de SQL. Devuelve nivel acreditado, ambiguo o ausente y cita literal exacta. Acredita una tarea en primera persona realizada con consultas SQL como instrumento, aunque no diga literalmente usé SQL. Usa ambiguo cuando SQL solo aparezca como contexto del equipo o proyecto sin atribución de ejecución personal. Usa ausente con cita vacía cuando falte evidencia. No evalúes promedio, egreso ni elegibilidad.",
      userPrompt: "Examina este resumen y completa los campos nivel y cita: {{input.resumen}}",
      inputs: { resumen: v("expediente.currentItem.resumen") },
      returns: { nivel: "string", cita: "string" }
    }))
    .step("evaluar", script({
      code: `const c = $vars.expediente.currentItem;
        const nivel = $vars.lectura.output.nivel;
        const cita = $vars.lectura.output.cita;
        if (!["acreditado","ambiguo","ausente"].includes(nivel) || typeof cita !== "string" ||
            (nivel === "ausente" ? cita !== "" : !cita.trim() || !c.resumen.includes(cita)))
          throw new Error("Lectura inválida para " + c.id);
        const motivos = [];
        if (c.promedio < 80) motivos.push("promedio_insuficiente");
        if (c.egreso !== 2026) motivos.push("egreso_fuera");
        const fuera = motivos.length > 0;
        if (nivel === "ausente") motivos.push("sql_ausente");
        if (nivel === "ambiguo") motivos.push("sql_ambiguo");
        const estado = fuera ? "fuera" : nivel === "acreditado" ? "preseleccion" : "revision";
        return {id:c.id, estado, motivos, evidencia:cita || null};`,
      returns: "object"
    }), { updates: { resultados: js`[...$vars.resultados, $vars.evaluar.output]` } })
  )
  .step("conciliar", script({
    code: `const entrada = $vars.entrada.output;
      const salida = $vars.resultados;
      const ids = new Set(salida.map(r => r.id));
      if (entrada.length !== salida.length || ids.size !== salida.length || entrada.some(c => !ids.has(c.id)))
        throw new Error("No se puede cerrar el lote: identificadores sin conciliar");
      return {entrada, salida};`,
    returns: {entrada:"array",salida:"array"}
  }))
  .build();
