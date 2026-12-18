# Integration utilities

This directory contains local pipeline adapters and PowerShell scripts that coordinate the member data flow and support local checks.

## Contents

- `scripts/` — member orchestration, handoff, reconciliation, and Zowe environment helpers.
- `adapters/` — data-format and handoff conversion scripts.
- `configs/` — pipeline and environment configuration examples.
- `sanction/` — sanction fixture generation and validation helpers.

Start with `scripts/` to understand each workflow before running it. Some scripts can contact z/OS through Zowe or write project data/evidence; inspect their parameters and target environment before execution.

## Configuration and safety

Use `configs/user-config.example.json` as a template. Keep credentials, tokens, private host details, and other environment-specific values out of source control. Review any existing local configuration before sharing or committing the project.

Local adapters are not substitutes for the authoritative mainframe business services. In particular, do not use local scripts or the development bridge to make production credit, repayment, or provisioning decisions.

See the [project overview](../README.md), [Zowe connection guide](../docs/ZOWE_CONNECTION_GUIDE.md), and [deployment/runbook guidance](../docs/DEPLOYMENT_ROLLBACK_RESTART_RUNBOOKS.md).
