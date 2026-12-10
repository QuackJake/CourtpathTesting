# CourtpathTesting

https://quackjake.github.io/CourtpathTesting/

The link above is the deployed dashboard. Every push to `main` rebuilds it (`.github/workflows/pages.yml`).

**All data is made up.** Next.js (App Router), TypeScript, Tailwind CSS v4, Recharts.

```bash
npm install
npm run dev     # http://localhost:3000
```

### Where things are

| Path | What it holds |
| --- | --- |
| `app/` | Routes: `/` (Overview), `/states`, `/raw` |
| `components/views/` | One component per page |
| `components/ui/` | Card, StatCard, DataTable, SelectField, StatusBadge, PageHeader |
| `components/charts/` | Recharts wrapper |
| `lib/data.ts` | The only place data is loaded |
| `lib/metrics.ts` | Every calculation |
| `lib/types.ts` | Row shapes the data source must return |
| `app/globals.css` | Design tokens: a dark version of the Courtpath sign-in page colors |
| `public/data/` | Sample CSVs |

### Making it real

1. Replace `getDataset()` in `lib/data.ts` with database or API calls that return the shapes in `lib/types.ts`.
2. Add sign-in before any real data. The CSVs in `public/` are readable by anyone, so remove them. GitHub Pages is public and static, so real data also means moving to a host with a server.
3. Pages are built once at build time. For live numbers, remove `output: "export"` from `next.config.ts`, then make them dynamic or set `revalidate`.
4. Metric definitions are proposals: see "What we need from the dev team" on the Overview page.

### To confirm with the developers

- Next.js and Tailwind were confirmed on courtpath.com. The product app may be built differently.
- Recharts was chosen for the charts; swap it if the team already uses another library.
