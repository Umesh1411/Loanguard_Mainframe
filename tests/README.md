# Tests and test matrices

This directory contains local PowerShell test runners and JSON test matrices for Members 3–5 and integration scenarios.

## Run local test runners

Run these commands from the project root in PowerShell:

```powershell
.\tests\run-member3-member4-tests.ps1
.\tests\run-member5-tests.ps1
```

The runners use the local project data and may write generated output or test evidence under `data/`. Keep a backup of any local data you need to preserve and review the runner before using it with an unfamiliar checkout.

## Test matrices

- `member3/` — Member 3 test cases.
- `member4/` — Member 4 test cases.
- `member5/` — Member 5 test cases.
- `integration/` — cross-member integration cases.

These local tests do not compile COBOL, submit JCL, validate a live CICS endpoint, or certify production behavior. For the mainframe end-to-end procedure and its prerequisites, see [docs/STEP_BY_STEP_TEST_GUIDE.md](../docs/STEP_BY_STEP_TEST_GUIDE.md).
