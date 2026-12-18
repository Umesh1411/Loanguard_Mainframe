# MSME LoanGuard — Mainframe Loan Lifecycle & Risk Controls

![COBOL](https://img.shields.io/badge/COBOL-IBM%20z%2FOS-1E40AF?style=for-the-badge) ![JCL](https://img.shields.io/badge/JCL-Batch%20processing-7C3AED?style=for-the-badge) ![React](https://img.shields.io/badge/React-CreditLens-087F8C?style=for-the-badge)

[Architecture](#architecture-and-operating-status) · [Quick start](#quick-start-dashboard) · [Tests](#tests) · [Repository map](#repository-map)

MSME LoanGuard is a modular loan-origination and servicing project that pairs an IBM z/OS batch-processing design with a React/TypeScript operations dashboard. Its functional scope is organized into five members, from application intake through portfolio controls.

## Business problem

MSME lending requires traceable processing of application, servicing, transaction reconciliation, early-warning and audit information. This academic project separates enterprise batch rules from a browser-based operational interface.

## What it covers

- **M1 — Intake and underwriting:** application validation, GST data ingestion, and underwriting decisions.
- **M2 — Loan servicing:** loan schedules, disbursement, repayment processing, and servicing reports.
- **M3 — GST reconciliation and supplier risk:** invoice normalization, reconciliation, ITC risk, and circular-trading checks.
- **M4 — Asset quality and early warning:** DPD classification, provisioning, risk scoring, and alert management.
- **M5 — Audit and controls:** parameter loading, audit consolidation, reports, and pipeline integrity checks.
- **CreditLens dashboard:** a React 18 and TypeScript interface for viewing operational and batch information.

## Architecture and operating status

```mermaid
flowchart TD
 A[Loan application and GST intake] --> M1[M1 Validation and underwriting]
 M1 --> M2[M2 Servicing and repayment]
 M2 --> M3[M3 GST reconciliation and supplier risk]
 M3 --> M4[M4 Asset quality and early warning]
 M4 --> M5[M5 Audit and controls]
 M5 --> B[Batch reports and snapshots]
 B -. Local demo or intended gateway .-> C[CreditLens dashboard]
 M1 -. Rules and records .-> F[(Mainframe data)]
 M2 -. Rules and records .-> F
 M3 -. Rules and records .-> F
 M4 -. Rules and records .-> F
 M5 -. Audit evidence .-> F
```

The diagram illustrates the functional member sequence, not a verified live service topology. Refer to the project contract for precise inter-member interfaces.

| Module | Inputs / operations | Outputs to review |
| --- | --- | --- |
| M1 | Applications, GST, underwriting controls | Validation and underwriting decisions |
| M2 | Sanction and repayment records | Loan servicing and schedules |
| M3 | Invoice and GST data | Reconciliation and supplier-risk outputs |
| M4 | Loan performance and risk inputs | DPD, asset-quality classification and alerts |
| M5 | Parameters and control evidence | Consolidated audit and reporting |

**Technology layers:** COBOL for business rules, JCL for batch orchestration, REXX and PowerShell for supporting automation, and React/TypeScript/Zustand for dashboard presentation.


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

## Project status

The source is now available in this repository. The dashboard, local integration adapters, batch source and captured evidence are included. Verify sample inputs, output logs and screenshots contain only authorized synthetic data before sharing publicly. The live mainframe integration, production security and deployment readiness are not established. Review member responsibilities before claiming individual ownership of team work.

### Clone the repository

```bash
git clone https://github.com/Umesh1411/Loanguard_Mainframe.git
cd Loanguard_Mainframe
```
