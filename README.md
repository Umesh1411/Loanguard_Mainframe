# MSME LoanGuard

MSME LoanGuard is a modular loan-origination and servicing project that pairs an IBM z/OS batch-processing design with a React/TypeScript operations dashboard. Its functional scope is organized into five members, from application intake through portfolio controls.

## What it covers

- **M1 — Intake and underwriting:** application validation, GST data ingestion, and underwriting decisions.
- **M2 — Loan servicing:** loan schedules, disbursement, repayment processing, and servicing reports.
- **M3 — GST reconciliation and supplier risk:** invoice normalization, reconciliation, ITC risk, and circular-trading checks.
- **M4 — Asset quality and early warning:** DPD classification, provisioning, risk scoring, and alert management.
- **M5 — Audit and controls:** parameter loading, audit consolidation, reports, and pipeline integrity checks.
- **CreditLens dashboard:** a React 18 and TypeScript interface for viewing operational and batch information.

## Architecture and operating status

The documented target architecture keeps authoritative financial rules, decisions, and persistence on the mainframe. The dashboard is a presentation layer; it must not be treated as a financial calculation engine.

The repository includes COBOL, JCL, REXX, copybooks, API schemas, integration adapters, local input/output data, test runners, and captured evidence. It does **not** establish that a live CICS/API runtime is available. The project documents describe batch snapshots and demo data separately from live services. Also, some status documents differ; check the current decision log, completion matrix, and platform assessment before relying on any production-readiness claim.

The root-level `bridge_server.py` is a local development/demo bridge, not a production mainframe gateway. It includes placeholder responses and permissive CORS; do not expose it to a network or use it to authorize or record financial transactions.

## Quick start: dashboard

Prerequisites: Node.js and npm.

```powershell
cd dashboard
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To type-check and create a production bundle:

```powershell
npm run build
```

The dashboard's scripts and limitations are described in [dashboard/README.md](dashboard/README.md).

## Tests

From the project root, run the local PowerShell test runners:

```powershell
.\tests\run-member3-member4-tests.ps1
.\tests\run-member5-tests.ps1
```

These are local integration/control checks; they do not compile COBOL or prove live z/OS connectivity. See [tests/README.md](tests/README.md) and [docs/STEP_BY_STEP_TEST_GUIDE.md](docs/STEP_BY_STEP_TEST_GUIDE.md).

## Repository map

| Path | Contents |
|---|---|
| `dashboard/` | CreditLens React/TypeScript app |
| `mainframe/` | COBOL, JCL, REXX, copybooks, SQL, CICS templates, and API schemas |
| `integration/` | Local adapters, pipeline configuration, and PowerShell orchestration |
| `data/` | Member-specific sample inputs and outputs |
| `tests/` | PowerShell runners and member/integration test matrices |
| `evidence/` | Captured test and execution evidence |
| `docs/` | Contracts, runbooks, assessments, decisions, and test guidance |

Folder-specific notes: [mainframe/README.md](mainframe/README.md), [integration/README.md](integration/README.md), and [docs/README.md](docs/README.md).

## Main project references

- [Project contract and interface specification](docs/contracts/PROJECT_CONTRACT_V2.md)
- [Completion matrix](docs/COMPLETION_MATRIX.md)
- [Platform capability assessment](docs/ONLINE_CAPABILITY_ASSESSMENT.md)
- [Decisions and blockers](docs/DECISIONS_REQUIRED.md)
- [Zowe connection guide](docs/ZOWE_CONNECTION_GUIDE.md)

## GitHub repository

The supplied GitHub repository, [`Umesh1411/Loanguard_Mainframe`](https://github.com/Umesh1411/Loanguard_Mainframe), is currently empty, so it cannot be cloned to obtain the project source. This checkout contains the project files and README documentation locally; it is not connected to a Git working tree.
