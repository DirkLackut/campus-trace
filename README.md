<p align="center">
  <img src="diseno/estudio/marca/en-principal.svg" width="370" alt="Campus Trace">
</p>

# Campus Trace

**Every record has an outcome. Every outcome keeps its evidence.**

An internship screening demonstration built with **UiPath Maestro Automate**, explicit decision rules and human review. Follow fictional résumés from their first reading to a recorded outcome, inspect the evidence behind each result, and review information that the agent cannot establish.

Created for **Automate Campus Quest · Challenge 4: Placement screening (advanced)**. **Traza Campus** is the Spanish product name; the application and sample résumés support **English and Spanish**.

[The problem](#the-problem) · [How UiPath fits](#how-uipath-fits) · [Design](#from-design-proposal-to-application) · [Run locally](#run-locally) · [Verification](#verification-and-evidence) · [Development](#development-and-participation)

[Watch the English demo · 2:55](https://drive.google.com/file/d/17xUxlMVzZCvrkG4FuGDSTmWNF97LV8Jt/view?usp=drive_link) · [Ver demostración en español · 2:55](https://drive.google.com/file/d/1uMX4mIl2h0wd8NTesDHdBwfWrpwtC8jw/view?usp=drive_link)

![Campus Trace landing page and evidence desk](diseno/portada.png)

## The problem

A university internship office receives academic information and descriptions of projects across multiple résumés. Finding the word **SQL** does not establish that the candidate used it personally. The reviewer also needs to know which record was processed, which criteria were applied and what information remains uncertain.

Campus Trace proposes a traceable sequence: **read → extract evidence → apply criteria → retain the outcome → review unresolved evidence**. Every candidate keeps an identifier and a rationale. A technical incident is recorded and handled separately from screening outcomes.

The demonstration uses **fictional data** and a sample data-analysis internship vacancy.

## How UiPath fits

| Component | Responsibility | Execution |
|---|---|---|
| **Preseleccion** | Loop through ten summaries; extract SQL evidence; apply rules; save by ID; retry missing results once; reconcile the batch. | Native Maestro Flow with recorded real Cloud executions. |
| **AsistenteDocumental** | Interpret a document and propose fields with source quotes, or answer a contextual question about the selected résumé. | Real UiPath agent calls through the local CLI bridge. |
| **Sample workspace** | Explore batches, progress, candidate records, review and shortlist. | Interactive simulation, labeled as sample data. |
| **PDF review and Excel** | Extract page text, validate source quotes, require human confirmation and export an independent reviewed record. | Local application plus real UiPath analysis. |

The agent proposes evidence; **explicit rules calculate the screening result**. The person reviewing a PDF confirms its fields and sources before the application creates a normalized record.

```mermaid
flowchart LR
  subgraph Native[Native screening Flow]
    Batch[Ten fictional IDs] --> Loop[Loop]
    Loop --> Agent[Agent reads evidence]
    Agent --> Rules[Explicit rules]
    Rules --> Save[Save result by ID]
    Save --> Reconcile[Retry missing IDs and reconcile]
  end
  subgraph Documents[Document review in the local app]
    PDF[Text PDF] --> Text[Page text]
    Text --> Analysis[UiPath document agent]
    Analysis --> Human[Review fields and quotes]
    Human --> Record[Confirmed record and rules]
    Record --> Excel[Excel]
  end
```

<details>
<summary>Watch a real Maestro execution excerpt · animated GIF</summary>

![Excerpt of the real Maestro execution trace](docs/media/maestro-execution.gif)

Ten seconds at the recorded speed. This is an excerpt; the full run is shown in the linked demo videos. [View a still image](docs/media/maestro-execution-still.png).

</details>

## Explore the application

- **Sample workspace:** batches, progress map, control register, candidate detail, review queue and shortlist.
- **Full résumés:** ten fictional Spanish documents and their English versions, available for inspection and printing.
- **PDF review:** page extraction, UiPath analysis, editable academic fields, original source quotes and human confirmation.
- **Contextual assistant:** questions about the selected résumé, missing evidence, explicit hypotheticals and application navigation.
- **Excel export:** criteria, records and shortlist sheets. The sample batch and a confirmed PDF record have separate exports.

<details>
<summary>Follow PDF source review and confirmation · animated GIF</summary>

![Reviewing source quotes and confirming a fictional PDF record](docs/media/pdf-review.gif)

An 18-second recorded excerpt played at 1.5×. It shows source review, confirmation and the resulting record; the preceding analysis and waiting time are outside this excerpt. The source application remains in Spanish; the headings and subtitles are English. [View a still image](docs/media/pdf-review-still.png).

</details>

The written steps in the [getting-started guide](docs/getting-started.md) remain available without playing animations. Both GIFs reuse the project's recorded walkthrough rather than generating new agent activity.

## Sample screening rules

The demonstration vacancy requires **average ≥80/100**, **graduation in 2026** and **evidence of personal SQL use**. These are the sample's criteria, not requirements for someone downloading the project.

| Academic criteria | SQL evidence | Outcome |
|---|---|---|
| Met | Supported | Shortlisted |
| Met | Missing or ambiguous | Human review |
| Failed | Any | Outside criteria, retaining all observed reasons |

The reference batch produces **6 shortlisted, 2 for review and 2 outside criteria**. Each input ID must appear exactly once in the reconciled result. SQL is the résumé skill being checked; the demo does not require a SQL database.

An uploaded PDF receives its own identifier after confirmation. It is kept separate from the ten fixed PR-01 sample records.

## From design proposal to application

The interface was conceived as an internship office's document desk: one view to follow the batch, another to read the evidence, and a register to account for every outcome.

![Early design study: control register, evidence record and batch map](diseno/estudio/comparativa.png)

*Early interface proposals, preserved in their original Spanish. Their illustrative IDs and outcomes are not the final batch's expected results.*

| Visual concept | Role in the implemented application |
|---|---|
| **Control register** | Keep the candidate ID, outcome and follow-up visible together. |
| **Evidence record** | Bring the original quote, academic information, rationale and review action into one record. |
| **Batch map** | Make processed, pending and review states easy to locate. |

Ivory, navy and teal support the document-desk identity; plum highlights evidence and amber signals review. Written labels accompany colors. The interface supports keyboard navigation and reduced motion.

[Initial sketches](diseno/boceto-inicial) · [Interface studies](diseno/estudio) · [Brand assets](diseno/estudio/marca) · [References and attribution](docs/repositorios.md)

## Run locally

**Requirements:** Git, npm and **Node.js 22.13.0 or newer**. The PDF dependency requires this minimum even though the root package declares Node 22. The documented UiPath bridge was exercised on Windows; its default CLI location is Windows-specific.

### 1. Start the local application

```powershell
git clone https://github.com/DirkLackut/campus-trace.git
cd campus-trace
npm ci
npm start
```

Open **http://127.0.0.1:8122/inicio.html?lang=en**. Keep the terminal running; use `Ctrl+C` to stop the server.

Without a UiPath login you can explore the sample workspace, read the supplied résumés, extract text from a supported PDF and export the sample Excel. **Analyze with UiPath** and **Ask the agent** require the Cloud setup below. Open the app through the server, not by double-clicking an HTML file.

**Using Download ZIP instead?** Extract it, open a terminal in the extracted folder containing `package.json`, and run `npm ci` followed by `npm start`. Git is only needed for cloning or updating the repositories.

### 2. Prepare real UiPath analysis

Use your own UiPath account with Maestro Automate access and available execution quota. Install the UiPath Maestro extension for VS Code and the CLI. The recorded development setup used **CLI 1.207.0**:

```powershell
npm install --global @uipath/cli@1.207.0
uip --version
uip login
uip login status
```

Open the cloned product folder in VS Code, select your organization and tenant, and open [PreseleccionSolution.uipx](PreseleccionSolution/PreseleccionSolution.uipx). Prepare its two projects for your account; cloning the files does not provide access to the original development tenant. Use the [English setup guide](docs/getting-started.md#connect-your-own-uipath-environment) for the remaining checks before submitting a PDF.

Each real analysis or question can consume quota and take several minutes. The application calls the local authenticated CLI; it does not ask for an API key in the webpage.

### 3. Try one complete document review

1. Open **Explore the ten résumés** and select a sample.
2. Save a fictional sample PDF, such as [TC-010 in English](diseno/cv/en/TC-010.pdf).
3. Upload it in **Documents**, inspect the extracted text and confirm that it contains fictional data.
4. Select **Analyze with UiPath** after completing the Cloud setup.
5. Compare the proposed values and quotes with the original. Correct any field or source that needs it, then confirm the record.
6. Download its Excel or ask the assistant what evidence needs human review.

For TC-010, the recorded average is **78/100** and graduation is **2026**. Its confirmed result is outside criteria; an Excel containing only that record has an empty shortlist.

[Detailed setup, CLI path configuration and troubleshooting](docs/getting-started.md) · [Spanish walkthrough](docs/recorrido-de-revision.md)

## Verification and evidence

QA is a separate repository. From the product root, clone it into the expected location and run:

```powershell
git clone https://github.com/DirkLackut/campus-trace-qa.git campus-trace-qa
npm test --prefix campus-trace-qa
```

**Recorded closing result: 23 passed, 0 failed, 0 skipped with both repositories present.** The automated tests use controlled provider responses and do not spend UiPath quota. An isolated QA clone intentionally skips product-dependent tests; it does not establish full integration coverage.

Real Cloud checks are recorded separately: ten results from Maestro run #7 with a **6/2/2** balance; recovery of a synthetic fault before TC-007 without duplicates; full Spanish PDF analyses; and additional English and contextual-assistant checks. Browser verification covered English/Spanish, keyboard use and widths of 390 and 1280 px. These results describe the fictional sample, not accuracy on arbitrary résumés.

[Maestro evidence](docs/evidencia-maestro.md) · [PDF and assistant evidence](docs/pdf-asistente.md) · [Acceptance criteria](specs/001-preseleccion/spec.md) · [QA repository](https://github.com/DirkLackut/campus-trace-qa)

## Scope and project layout

This delivery is a **local demonstration with real UiPath Cloud calls**, integrated into `main` in both repositories. Demo access has no production user accounts. Documents, confirmed records and chat history are held in memory and are lost when the server restarts. PDF limits are 10 MB and 20 pages; AI analysis accepts up to 80,000 extracted characters. Scanned documents require OCR, which is outside this delivery, along with public hosting, external persistence and production authentication.

```text
campus-trace/
├── PreseleccionSolution/   Native screening and document-assistant Flows
├── diseno/                Local interface, fictional résumés and design studies
├── docs/                  Setup, evidence, references, GIFs and participation record
├── entrega/               Video scripts, subtitles and production metadata
├── campus-trace-qa/       Separate QA clone; excluded from the product repository
└── servidor.cjs           Local web server; start with npm start
```

The demo videos are linked above; MP4 originals are intentionally excluded from Git. Development follows specification-led changes, explicit acceptance criteria and an independent QA contract. Third-party tools and visual references are documented in the [source inventory](docs/repositorios.md); a reference being discussed does not mean its code was incorporated.

## Development and participation

**Project design and development:** [Dirk Donley Martinez Lackut](https://github.com/DirkLackut), as an individual project for UiPath Automate Campus Quest 2026.

<details>
<summary>Participation record · ACQ260571</summary>

UiPath's supplied **Certificate of Participation**, issued in **December 2026**, names Dirk Donley Martinez Lackut for designing and building an AI-powered placement-screening workflow with UiPath Maestro Automate.

[View or download the original certificate (PDF)](docs/participation/ACQ260571.pdf) · [Social card](docs/participation/ACQ260571-social-card.png)

[![Certificate of Participation, credential ACQ260571](docs/participation/ACQ260571-preview.png)](docs/participation/ACQ260571.pdf)

This records participation in the challenge. It is not a UiPath professional certification or a production-readiness assessment.

</details>

[Project context and decisions](CONTEXTO.md) · [Video sources and delivery notes](entrega/README.md)
