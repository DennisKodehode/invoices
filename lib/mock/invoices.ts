import "server-only";
import { generateInvoices } from "./generateInvoices";

export const MOCK_INVOICES = generateInvoices(250, {
  seed: 2025,
  nowMs: Date.UTC(2025, 0, 1),
});
