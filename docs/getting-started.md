# Getting started with Campus Trace

This guide distinguishes the local sample experience from the features that run a real UiPath agent. Use fictional résumés throughout.

## Requirements

- **Node.js 22.13.0 or later**, including npm. The installed pdfjs-dist 6.5.438 package requires at least 22.13.0.
- **Git** if cloning. A Download ZIP extraction can run the product without Git.
- A modern browser. The recorded browser checks used Chrome on Windows.
- **For real AI only:** internet access, your own UiPath account with Maestro Automate access and execution quota, the UiPath Maestro VS Code extension, and the CLI configured for your organization and tenant.

The local CLI bridge was verified on Windows. The CLI itself supports other platforms, but this project's default lookup points at the Windows npm installation. Linux/macOS integration was not validated for this delivery.

## Download and start the web application

```powershell
git clone https://github.com/DirkLackut/campus-trace.git
cd campus-trace
node --version
npm --version
npm ci
npm start
```

If you use **Code → Download ZIP**, extract the archive and open the terminal in the extracted directory containing `package.json`. Start at `node --version`; the remaining npm commands are the same. Do not run them from `diseno` or `PreseleccionSolution`.

Open http://127.0.0.1:8122/inicio.html?lang=en. The Spanish landing page is http://127.0.0.1:8122/inicio.html?lang=es. Keep the server terminal open; stop it with `Ctrl+C`.

`npm ci` installs the versions recorded in `package-lock.json`. Starting the server does not start a Cloud execution.

### Available before connecting UiPath

- Browse the landing page and complete sample résumés.
- Open demo access and navigate the simulated batch, records and review states.
- Switch English/Spanish and download the sample Excel.
- Upload a text PDF and inspect its extracted pages.

**Analyze with UiPath** and **Ask the agent** need the next section. No Cloud credentials are bundled with the repository.

## Connect your own UiPath environment

The recorded project setup used UiPath CLI **1.207.0** and Maestro extension **1.207.19**. These versions describe the verified development environment; they are not a claim that every later release behaves identically.

Install the CLI if needed, then sign in interactively:

```powershell
npm install --global @uipath/cli@1.207.0
uip --version
uip login
uip login status
```

On Windows PowerShell, if the launcher is blocked by script policy, use `npm.cmd` and `uip.cmd` for these commands. There is no need to change system execution policy.

1. Open the cloned `campus-trace` folder in VS Code and install the official UiPath Maestro extension. Sign in and select your own organization and tenant.
2. Open `PreseleccionSolution/PreseleccionSolution.uipx` in the solution view. Its projects are `Preseleccion` and `AsistenteDocumental`. Existing `.flow` files can also be opened in the visual designer. The files include development resource IDs; resolve any account/resource association reported by the extension for your environment. They do not grant access to the original tenant.
3. Confirm that the designer is **Maestro Automate**, that each inline agent can use an available model, and that validation has no blocking issues. The recorded model was `gpt-4.1-mini-2025-04-14`. Account permissions, model availability and quota can differ.
4. Prepare the CLI tools **before** asking the web app to call them: `uip solution --help` and `uip maestro flow --help` load the relevant command surfaces. The bridge disables automatic CLI installation and version synchronization while it runs.
5. From the product root, refresh the solution's resources for your authenticated environment:

```powershell
uip solution resources refresh --solution-folder ./PreseleccionSolution --output json
```

If this reports a missing resource or permission, complete the solution association in your tenant before continuing. Do not replace IDs with guessed values or use someone else's session. Cloning the application alone is not a completed Cloud setup.

The native `Preseleccion` Flow can be inspected without running it. When you choose to reproduce a real run, use **Run Debug on the whole Flow** in the selected tenant. Its manual trigger provides the fixed fictional batch. Running the `lectura` node alone lacks the Loop input. A real run uses account quota; the saved evidence and demo videos are available if you only want to review the project.

The web app executes `AsistenteDocumental` through `uip maestro flow debug` when you request an analysis or question. A production deployment is not required for this local debug bridge. See [UiPath's VS Code workflow guide](https://docs.uipath.com/maestro-automate/automation-cloud/latest/user-guide/build-in-vs-code) and [CLI installation guide](https://docs.uipath.com/uipath-cli/standalone/latest/user-guide/installing-uipath-cli) for the current product controls and installation behavior.

### Tell the server where the CLI is installed

By default, `uipath-local.cjs` expects the JavaScript entry point at `%APPDATA%/npm/node_modules/@uipath/cli/dist/index.js` on Windows. If npm uses another global directory, set the path in the same terminal where you start the server:

```powershell
$campusNpmRoot = npm root -g
$env:CAMPUS_UIP_CLI = Join-Path $campusNpmRoot '@uipath/cli/dist/index.js'
Test-Path -LiteralPath $env:CAMPUS_UIP_CLI
npm start
```

Continue only if `Test-Path` returns `True`. `CAMPUS_UIP_CLI` must identify **the JavaScript entry file**, not `uip.cmd`, `uip.ps1` or a directory: the server invokes it with Node.js. Restart the server after changing this variable. The application uses the existing personal CLI session; no API key goes into the webpage.

## Review one fictional PDF

1. Open http://127.0.0.1:8122/documentos.html?lang=en and select **TC-010**.
2. Use **Print / Save PDF**, or save the sample from http://127.0.0.1:8122/cv/en/TC-010.pdf. This is a fictional résumé, not the participation certificate.
3. Select that file under the PDF upload control. Inspect the extracted text and open the original for comparison.
4. Confirm fictional data and select **Analyze with UiPath**. Wait for the request to finish; another request cannot run through the bridge at the same time.
5. Compare **Elena Vargas**, **78/100**, **2026** and every source quote against the PDF. The model can propose an incorrect quote; a human must correct it rather than accepting an unsupported field.
6. Confirm that you checked the fields and sources, then confirm the record. It receives a separate `PDF-...` ID and remains outside the fixed sample batch.
7. Download its Excel. This record is outside criteria, so its workbook has a record row but no shortlisted candidate.
8. In the assistant, select **Uploaded PDF**, confirm fictional data and ask, for example: `Which evidence is missing, and what should a human reviewer check?`

The assistant's scope is the selected résumé, evidence, criteria, explicit candidate hypotheticals and the app's PDF/Excel/navigation functions. Original source quotes retain their document language.

## Run the independent QA suite

From the product root:

```powershell
git clone https://github.com/DirkLackut/campus-trace-qa.git campus-trace-qa
npm test --prefix campus-trace-qa
```

Do not repeat the clone command if that folder already exists. An isolated QA clone intentionally skips tests requiring product files. With the intended nested checkout and product dependencies installed, the recorded closing result is **23 passed, 0 failed, 0 skipped**.

To check the saved real screening output without calling UiPath:

```powershell
cd campus-trace-qa
npm run verificar -- ../docs/evidencia/lote-video-real.json
cd ..
```

Optional browser checks: `node campus-trace-qa/navegador.cjs`. This script starts Chrome headlessly and checks the local interfaces using a controlled provider. Set `CAMPUS_BROWSER` if Chrome is in a different location. Its default browser path and the recorded checks are Windows-specific.

## Troubleshooting

| Symptom | What to check |
|---|---|
| `package.json` cannot be found | Run npm from the product root, not a parent folder or `diseno`. |
| PDF dependency fails on startup | Check Node.js is at least 22.13.0; run `npm ci` after selecting the right Node version. |
| Port 8122 is already in use | Use the existing Campus Trace server if it is yours, or stop that instance with `Ctrl+C` before starting another. |
| The page opened as `file://` | Open the HTTP URL while `npm start` is running. PDF and Excel routes need the server. |
| The CLI cannot start | Check the JavaScript entry path and `CAMPUS_UIP_CLI`; restart the server after changing it. |
| UiPath reports a session or permission error | Check `uip login status`, the selected tenant, solution association and account access. |
| A CLI tool is missing | Load `uip solution --help` and `uip maestro flow --help` outside the server first. |
| Analysis is slow or times out | Inspect the UiPath instance before resubmitting. A local timeout does not establish that the remote run stopped. |
| A scanned PDF yields no text | The demo requires a text layer; OCR is outside this delivery. |
| Confirmation rejects a quote | Compare it with the original page and correct the field/source. Do not invent a source. |
| A confirmed record disappears after restart | Records and conversations are in memory; download the reviewed Excel before ending the session. |

Limits: **10 MB**, **20 pages**, **80,000 extracted characters for AI analysis**, and one simultaneous CLI operation. The local CLI wait limit is ten minutes. See [PDF/assistant implementation and evidence](pdf-asistente.md) for further details.
