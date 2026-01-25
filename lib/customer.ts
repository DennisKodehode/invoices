import { Invoice } from "./types";

export type CustomerSummary = {
  id: string;
  name: string;
  email: string;
  invoiceCount: number;
  totalBilled: number;
  lastInvoiceAt: string; // ISO
};

export function buildCustomerSummaries(invoices: Invoice[]): CustomerSummary[] {
  const map = new Map<string, CustomerSummary>();

  for (const inv of invoices) {
    const key = inv.customer.id;
    const existing = map.get(key);

    if (!existing) {
      map.set(key, {
        id: inv.customer.id,
        name: inv.customer.name,
        email: inv.customer.email,
        invoiceCount: 1,
        totalBilled: inv.amounts.total,
        lastInvoiceAt: inv.createdAt,
      });
      continue;
    }

    existing.invoiceCount += 1;
    existing.totalBilled += inv.amounts.total;
    if (inv.createdAt > existing.lastInvoiceAt) existing.lastInvoiceAt = inv.createdAt;
  }

  return Array.from(map.values());
}