<p align="center">
  <img src="diseno/estudio/marca/en-principal.svg" width="346" alt="Campus Trace">
</p>

# Campus Trace

**Every record has an outcome. Every outcome keeps its evidence.**

Campus Trace helps a university internship coordinator review a batch of candidates. Each record keeps its identifier, academic criteria, résumé evidence, and review status. The project explores Challenge 4 of Automate Campus Quest with synthetic data.

**Traza Campus** is the Spanish product name. The interface supports English and Spanish.

[Project status](#project-status) · [Try the interface](#try-the-interface) · [Decision rules](#decision-rules) · [Maestro Flow](#maestro-flow) · [Quality checks](#quality-checks) · [Brand and documents](#brand-and-documents) · [Development history](#development-history)

![Campus Trace prototype showing one record and its decision reasons](diseno/portada.png)

## Project status

| Area | Current evidence | Next milestone |
| --- | --- | --- |
| Interface | Local interactive prototype with synthetic records, language switching, an animated greeting, and demo access | Review the experience with the project owner |
| Decision rules | Specification and local automated checks | Nominal comparison passed; verify PDF integration next |
| Maestro | Real Automate run completed with ten agent readings | Implement recovery per record |
| UiPath access | Signed-in Cloud execution completed in 92 seconds | Measure credit consumption |
| Recovery | Automate preserves valid results and retries missing IDs once; a synthetic fault was recovered in Cloud | Verify provider failures and persistence across cancelled runs |
| Video | Storyboard and editing options documented | Record the verified execution and produce English narration |
| Authentication and storage | Demo access and temporary interface state | Define production requirements when the integrated workflow is verified |

The web prototype simulates the agent. The native Flow contains an agent inside a loop. The nominal Automate run is verified: ten agent readings and a reconstructed 6/2/2 result. See [runtime evidence and limits](docs/evidencia-maestro.md).

## Try the interface

From campus-trace, run npm install on a fresh checkout and npm start. Open http://127.0.0.1:8122. The local server enables PDF extraction and Excel downloads. GitHub displays HTML source files. A published demo URL will be added after deployment is approved.

1. Scroll the landing page. The logo and language control stay available.
2. Select **TC-010** and show the agent reading. Its average is 78/100. The result is outside the criteria, and missing SQL evidence is recorded.
3. Select **TC-004**. Its academic data meets the criteria, and its résumé mentions Excel. It requires human review.
4. Switch the interface language. The original résumé quotation keeps its source language.
5. Enter the workspace through demo access. Prepare the batch and advance through the processing steps.
6. Inspect the shortlist, review queue, and individual records. The reference result is six shortlisted records, two for review, and two outside the criteria.
7. Use the scenario selector to try an agent failure, an identifier mismatch, a missing page, and an unavailable service.

For feedback, identify the screen, the action you tried, the result you expected, and what happened. The [Spanish review guide](docs/recorrido-de-revision.md) includes the button labels and expected outcomes.

## Documents and exports

The landing page links to ten fictional résumés. Each has a one-page PDF in diseno/cv. The upload accepts text PDFs up to 10 MB and 20 pages. It preserves page text and suggests explicitly labelled averages and graduation years. Scanned PDFs are marked for OCR. UiPath now analyzes the full extracted document and proposes fields with source quotations. Human review creates a separate normalized record and enables its Excel export. The contextual assistant calls UiPath using the selected document and a bounded conversation history. It requires a valid local CLI session. [PDF and assistant guide](docs/pdf-asistente.md).

The sample XLSX contains Criteria, Register and Shortlist sheets, with formatted headings, filters and frozen rows. Results are clearly marked as simulated. [Challenge and account verification](docs/verificacion-reto.md) records the remaining requirements.

## Decision rules

The demonstration vacancy requires graduation in 2026, an average of at least 80/100, and evidence of personal SQL use.

| Academic criteria | SQL evidence | Outcome |
| --- | --- | --- |
| Met | Supported by the résumé | Shortlisted |
| Met | Missing or ambiguous | Human review |
| Failed | Any evidence status | Outside criteria, with all observed reasons recorded |

The agent extracts evidence. Explicit rules calculate the outcome. A technical failure keeps the record unresolved until recovery. Closing a batch requires one valid result for every input identifier.

The complete acceptance criteria are in [Specification 001](specs/001-preseleccion/spec.md).

## Maestro Flow

Open **PreseleccionSolution/PreseleccionSolution.uipx** with the UiPath Maestro extension in VS Code. Then open **Preseleccion/Preseleccion.flow** in the solution.

The workflow loads ten fictional records, validates their identifiers, reads each résumé with an agent, applies the criteria, and reconciles the final identifiers. The SDK source is in **PreseleccionSolution/Preseleccion/.flow-sdk/Preseleccion.flow.ts**.

From the Flow project directory, run each command after the previous command succeeds.

```powershell
uip maestro flow check .flow-sdk/Preseleccion.flow.ts --source
uip maestro flow compile .flow-sdk/Preseleccion.flow.ts -o Preseleccion.flow
uip maestro flow validate Preseleccion.flow
```

The [Maestro guide](docs/maestro.md) records the installed tools, provisional model, and remaining runtime checks.

## Quality checks

From the project root, run the local suite.

```powershell
npm test --prefix campus-trace-qa
```

The latest recorded run passed 16 tests. They cover identifier integrity, evidence validation, decision precedence, interface transitions, and compiled Flow scripts using controlled agent responses.

For the browser checks on Windows with Chrome installed, run the following command.

```powershell
node campus-trace-qa/navegador.cjs
```

Browser checks cover mobile and desktop widths, language switching, reduced motion, and keyboard access. Real agent quality and recovery require a Community execution.

## Brand and documents

The interface uses the logo, colors, and typography. The visual study is available as project documentation.

| Material | Location |
| --- | --- |
| Logo variants and application icon | [Vector assets](diseno/estudio/marca) |
| Visual study | [Local HTML study](diseno/estudio/index.html) |
| Spanish challenge brief | [Translated brief](docs/Automate_Campus_Quest_ES.md) |
| Repository references and attribution | [Repository inventory](docs/repositorios.md) |
| Video storyboard | [Video plan](docs/video.md) |
| Decisions and handoff context | [Project context](CONTEXTO.md) |
| Development conventions | [Agent instructions](AGENTS.md) |

The English README uses short sentences and descriptive links to support browser translation. Code, paths, product names, and source quotations retain their original form. Translation quality depends on the browser and its translation service.

## Development history

The ten fictional résumés are available in Spanish in `diseno/cv` and in English in `diseno/cv/en`. The document view and printable PDF follow the ES/EN control. Excel downloads also follow the selected language. English workbooks retain original Spanish evidence and add a labeled English translation. Candidate IDs, academic values and simulated outcomes remain unchanged.

Work follows the owner's adaptation of specification-driven development. Requirements precede implementation, and each functional change is checked against an observable outcome.

Commits are planned in reviewable groups covering the specification, visual assets, interface, Maestro Flow, and verification evidence. QA currently has its own local Git repository. The product repository now has its own root at campus-trace. QA remains an independent local repository excluded by the product .gitignore.

Dirk authorized local commits in reviewed groups on December 10, 2026. Remote repositories are pending creation. The [review guide](docs/recorrido-de-revision.md) records the intended commit sequence and the current Git state.
