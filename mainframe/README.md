# Mainframe assets

This directory contains the mainframe-oriented implementation and interface artifacts for the five MSME LoanGuard members.

## Contents

| Path | Purpose |
|---|---|
| `cobol/` | COBOL programs grouped by member |
| `copybooks/` | Shared and member-specific record layouts |
| `jcl/` | Compile, test, and batch execution jobs |
| `rexx/` | Dataset, validation, and batch-operation utilities |
| `sql/` | DB2 DDL and supporting SQL scripts |
| `cics/` | CICS service templates and definitions |
| `api/` | API catalog and JSON request/response schemas |
| `test-output/` | Sample captured program output |

## Build and execution

COBOL and JCL assets target an IBM z/OS environment and are not compiled by the dashboard's npm build. Use the project's approved z/OS and Zowe setup and review [docs/ZOWE_CONNECTION_GUIDE.md](../docs/ZOWE_CONNECTION_GUIDE.md) and [docs/STEP_BY_STEP_TEST_GUIDE.md](../docs/STEP_BY_STEP_TEST_GUIDE.md) before uploading or submitting jobs.

The documentation records environment and policy gates for online CICS services and production use. Verify the current platform assessment, decision log, and completion matrix before treating any program or service as production-ready. Never submit jobs against production datasets without the required authorization and a reviewed operational procedure.

See also the [project contract](../docs/contracts/PROJECT_CONTRACT_V2.md) and [API catalog](api/definitions/API_CATALOG.md).
