<p align="center">
  <img src="diseno/estudio/marca/en-principal.svg" width="346" alt="Campus Trace">
</p>

# Campus Trace

**Every record has an outcome. Every outcome keeps its evidence.**

A university internship screening demo for **Automate Campus Quest · Challenge 4**. Ten fictional candidates, a real UiPath agent inside a loop, explicit decision rules, and a record for every outcome.

**Delivery completed · December 11, 2026.** The owner reports that he submitted the form and received the confirmation/copy of his answers. The agreed local project and challenge delivery are complete. Organizer validation and the participation certificate remain external follow-up; receipt of the answers does not establish approval or certificate issuance.

**Traza Campus** is the Spanish product name. The interface and sample résumés support **ES / EN**.

[Try locally](#try-locally) · [What works](#what-works) · [How it works](#how-it-works) · [Verification](#verification) · [Guía en español](docs/recorrido-de-revision.md)

**[Watch the final English demo · 2:55](https://drive.google.com/file/d/17xUxlMVzZCvrkG4FuGDSTmWNF97LV8Jt/view?usp=drive_link)** · **[Ver video final en español · 2:55](https://drive.google.com/file/d/1uMX4mIl2h0wd8NTesDHdBwfWrpwtC8jw/view?usp=drive_link)**. Both Google Drive links opened and began playback without signing in on December 11, 2026. Use the English link for the single form entry.

![Campus Trace landing page and sample evidence](diseno/portada.png)

## What works

| Experience | Current behavior |
| --- | --- |
| Landing and demo access | Bilingual introduction, résumé preview and workspace access without credentials |
| Sample workspace | Interactive simulation of ten candidates, review, errors and shortlist |
| Real screening Flow | UiPath reads ten summaries inside a Loop; rules produce six shortlisted, two for review and two outside the criteria |
| Recovery | Preserves valid results and retries missing IDs once; a synthetic failure was recovered in Cloud |
| Full PDF analysis | Extracts page text, calls the UiPath agent, proposes fields with quotes and requires human confirmation |
| Normalized record | Keeps a separate PDF identifier, reviewed academic fields, evidence and calculated outcome |
| Contextual assistant | Real UiPath responses using the selected full résumé or uploaded PDF, bounded history and page sources |
| Excel | Formatted criteria, records and shortlist sheets; separate exports for simulated samples and confirmed PDF records |

The landing preview and sample workspace use simulated readings. PDF analysis and the contextual assistant call **UiPath · GPT-4.1 mini** through the local CLI session. The native screening Flow has separate real execution evidence. These experiences are labeled and documented individually.

## Try locally

Requires Node.js 22 or newer. From the product folder:

```powershell
npm ci
npm start
```

Open **http://127.0.0.1:8122**. For the AI features, install the UiPath CLI and sign in personally with `uip login`. The server uses that local session; no API key is entered in the webpage. Each analysis or question can consume account quota and take several minutes.

1. Select **Explore the ten résumés** on the landing page.
2. Choose a sample and inspect its complete résumé.
3. Upload a fictional text PDF, confirm that it contains fictional data and select **Analyze with UiPath**.
4. Compare the proposed values and source quotes with the original PDF. Confirm the reviewed record.
5. Download its Excel, or ask the assistant what evidence needs review.

For a quick trial without uploading a file, select a sample résumé in the assistant's document selector, confirm fictional data and ask a question.

[Spanish click-by-click walkthrough](docs/recorrido-de-revision.md) · [PDF and assistant setup](docs/pdf-asistente.md)

## How it works

```mermaid
flowchart LR
    PDF[Text PDF] --> Extract[Page text]
    Extract --> Agent[UiPath agent]
    Agent --> Review[Fields and source review]
    Review --> Rules[Explicit rules]
    Rules --> Record[Confirmed record and Excel]
```

The demonstration vacancy requires **average ≥80/100**, **graduation in 2026** and **evidence of personal SQL use**.

| Academic criteria | SQL evidence | Result |
| --- | --- | --- |
| Met | Supported | Shortlisted |
| Met | Missing or ambiguous | Human review |
| Failed | Any | Outside criteria, retaining all observed reasons |

SQL is a skill checked in the résumé. This demo does **not** require a SQL database. The agent proposes evidence; rules calculate the outcome. Missing information stays unknown, and a technical error never becomes a hiring decision.

The main Flow reconciles IDs before closing. An uploaded PDF receives its own record after confirmation; it is not silently added to the fixed PR-01 sample batch.

## Verification

**23 local tests passed, zero failed and zero skipped.** The automated suite uses controlled provider responses and does not spend UiPath credits.

```powershell
npm test --prefix campus-trace-qa
node campus-trace-qa/navegador.cjs
```

The independent QA repository must be present at `campus-trace-qa` for these commands. Browser checks require Chrome on Windows and cover ES/EN, keyboard access, reduced motion, PDF review, chat and layouts at 390 and 1280 px.

Real Cloud checks were run separately:

- Screening: ten readings, ten outcomes, nominal result **6 / 2 / 2**.
- Recovery: a synthetic fault before TC-007 was recovered without duplicate outcomes; final normal run completed in 71 seconds.
- Documents: ten full Spanish PDFs matched the expected results, with academic fields and source quotes checked.
- Assistant: an English PDF, two questions with history and rejection of an unrelated document were checked through the local integration.

[Screening evidence and limits](docs/evidencia-maestro.md) · [PDF and assistant evidence](docs/pdf-asistente.md) · [Acceptance criteria](specs/001-preseleccion/spec.md)

The owner completed the PDF → AI → human confirmation → Excel walkthrough. The December 11 closing check passed all 23 tests and bilingual browser checks again. Two 2:55 videos are ready in Spanish and English, with animated branding, quiet original music and burned-in subtitles. They preserve real Maestro run #7 from start to finish, show its directly exported 6/2/2 outcomes and include a newly recorded PDF/assistant walkthrough. The owner approved and published both editions on Google Drive. Guest access and playback through 0:05 (EN) and 0:15 (ES) were checked; full remote playback and remote file identity by hash were not checked. The owner subsequently reported completing the form and receiving the confirmation/copy of his answers; the email itself was not inspected or stored in the repository. [Closing review](docs/cierre-2026-12-11.md) · [Video package and transition timings](entrega/README.md).

These checks establish behavior on the fictional sample, not accuracy on arbitrary documents.

## Scope of this delivery

This is a **local demo with real UiPath Cloud calls**. Demo access has no passwords or user accounts. Records and conversations are held in memory and are lost when the server restarts. Upload limits are 10 MB and 20 pages; AI analysis accepts up to 80,000 extracted characters. Scanned PDFs require OCR, which is outside this closing scope.

A database, production authentication, Vercel deployment and a production AI endpoint are not prerequisites for the challenge video. They require a separate deployment scope. The current CLI bridge is not a public backend.

Simple visual feedback respects reduced motion. There are no active interface sounds. [Closing scope and review proposal](docs/cierre-demo.md)

## Project and review

| Resource | Link |
| --- | --- |
| Product repository | [DirkLackut/campus-trace](https://github.com/DirkLackut/campus-trace) |
| Independent QA repository | [DirkLackut/campus-trace-qa](https://github.com/DirkLackut/campus-trace-qa) |
| Main screening project | [Maestro guide](docs/maestro.md) |
| Brand assets | [Logo and icon variants](diseno/estudio/marca) |
| Spanish challenge brief | [Translated brief](docs/Automate_Campus_Quest_ES.md) |
| Method and attribution | [Repository inventory](docs/repositorios.md) |
| Video plan | [Recording and delivery](docs/video.md) |
| Current handoff | [CONTEXTO.md](CONTEXTO.md) |

Work follows the owner's adaptation of specification-driven development. Changes are committed in reviewable groups on `codex/` branches and reviewed through pull requests. On December 11, the owner requested integration of the completed project. The full delivery is now on **`main` in both repositories**: product PRs [#4](https://github.com/DirkLackut/campus-trace/pull/4), [#3](https://github.com/DirkLackut/campus-trace/pull/3) and [#2](https://github.com/DirkLackut/campus-trace/pull/2), plus the earlier documentation PR #1, are merged; QA PRs [#3](https://github.com/DirkLackut/campus-trace-qa/pull/3), [#2](https://github.com/DirkLackut/campus-trace-qa/pull/2) and [#1](https://github.com/DirkLackut/campus-trace-qa/pull/1) are merged. The pre-merge suite passed 23/23 tests, and the integrated trees matched the reviewed versions. No force pushes or branch deletions were used.

Delivery decision: after reviewing the submission form, the owner confirmed the local demo as the closing scope. A publicly viewable video is required; a hosted app is not. Public deployment remains outside this delivery.
