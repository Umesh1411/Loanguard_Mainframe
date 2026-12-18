# CreditLens dashboard

CreditLens is the MSME LoanGuard browser interface, built with React 18, TypeScript, Vite, and Tailwind CSS. It presents application, servicing, reconciliation, asset-quality, alert, audit, report, and batch-job views.

## Run locally

Prerequisites: Node.js and npm.

```powershell
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173` by default. Available scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run type-check` | Run the TypeScript compiler without emitting files |
| `npm run build` | Type-check and create the production bundle in `dist/` |
| `npm run preview` | Preview the production bundle locally |

## Integration boundary

The dashboard is a presentation client, not the authority for underwriting, EMI, repayment allocation, DPD, provisions, or risk scores. The project documents describe batch-snapshot and demo-data operation; live CICS/API availability is not guaranteed. Do not treat displayed sample or snapshot data as live production records.

The Vite development configuration proxies `/api/snapshot` to `http://localhost:3001`. That proxy alone does not provide an authoritative backend. The root-level `bridge_server.py` is a development/demo bridge and must not be exposed or used for production transactions.

See the [project overview](../README.md), [API catalog](../mainframe/api/definitions/API_CATALOG.md), and [platform assessment](../docs/ONLINE_CAPABILITY_ASSESSMENT.md).
