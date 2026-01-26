# Invoices (React + Next.js + TypeScript)

## Mock data generation
- I generate the dataset locally in TypeScript (no external API).
- `lib/mock/generateInvoices.ts` creates invoices with nested data (`amounts`, `customer`, `billing.address`, `items[]`) and realistic totals.
- `lib/mock/invoices.ts` exports the generated list (250 invoices) so the UI has enough data for pagination.
- Data generation is deterministic via a seeded random function so results stay consistent between reloads.

## Key implementation choices
- **URL-driven state:** search, filters, sorting, pagination are stored in query params (`q`, `status`, `minTotal`, `maxTotal`, `sort`, `dir`, `page`, `pageSize`) so the page is shareable and refresh-safe.
- **Client-side data handling:** filtering → sorting → pagination is computed in `components/InvoicesClient/InvoicesClient.tsx` against the local dataset.
- **Debounced search:** the search input updates the URL after ~300ms to avoid updating on every keystroke.
- **Reusable components:** `InvoiceTable` and `InvoiceModal` are reused on both the invoices list and the customer page.

## Shortcuts / known limitations
- Data is generated and processed client-side (no backend / API layer).
- UI loading/error states are demonstrated via a `debug` query param (e.g. `?debug=loading|error|empty`) rather than real network requests.
- Minimal styling (kept clean and readable, not heavily designed).


- Figma Design : https://www.figma.com/design/LaLNNPRVy9mPWmXjzBqTjr/Invoices?node-id=0-1&t=D47AgRZb1asVX1DW-1
