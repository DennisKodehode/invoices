import type { Invoice, InvoiceItem } from "../types";

const CUSTOMERS = [
  {
    id: "cus_000001",
    name: "Nordlys Studio AS",
    email: "post@nordlys-studio.no",
  },
  { id: "cus_000002", name: "Fjord & Co", email: "invoice@fjordco.no" },
  { id: "cus_000003", name: "Oslo Byteworks", email: "billing@oslobyte.no" },
  {
    id: "cus_000004",
    name: "Arctic Supply",
    email: "accounts@arcticsupply.no",
  },
];

const ADDRESSES = [
  { line1: "Karl Johans gate 1", city: "Oslo", country: "Norway" },
  { line1: "Bryggen 12", city: "Bergen", country: "Norway" },
  { line1: "Storgata 23", city: "Trondheim", country: "Norway" },
  { line1: "Havnegata 4", city: "Tromsø", country: "Norway" },
];

const ITEM_DESCRIPTIONS = [
  "Consulting services",
  "UI/UX design",
  "Frontend development",
  "Maintenance & support",
  "Hosting",
  "Bug fixes",
  "Performance audit",
  "Design system work",
  "API integration",
  "Workshop / training",
];

//              HELPER FUNCTIONS
function pickOne<T>(arr: T[]): T {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index]!;
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

function computeSubtotal(items: InvoiceItem[]) {
  const subtotal = items.reduce((sum, item) => {
    return sum + item.quantity * item.unitPrice;
  }, 0);
  return round2(subtotal);
}

function generateItems(): InvoiceItem[] {
  const count = randomInt(1, 6); // 1-6 items per invoice
  const items: InvoiceItem[] = [];

  for (let i = 0; i < count; i++) {
    const description = pickOne(ITEM_DESCRIPTIONS);
    const quantity = randomInt(1, 5);
    const unitPrice = round2(randomInt(500, 6000));

    items.push({ description, quantity, unitPrice });
  }

  return items;
}

// ---------------------------------------------------------------------

export function generateInvoices(count: number): Invoice[] {
  const invoices: Invoice[] = [];

  for (let i = 0; i < count; i++) {
    const items = generateItems();
    const subtotal = computeSubtotal(items);

    const VAT_RATE = 0.25;
    const tax = round2(subtotal * VAT_RATE);
    const total = round2(subtotal + tax);

    const invoiceNumber = `INV-${1000 + i}`;
    const id = `inv_${String(i + 1).padStart(6, "0")}`;

    const currency = "NOK" as const;
    const createdAt = new Date().toISOString();

    const customer = pickOne(CUSTOMERS);
    const address = pickOne(ADDRESSES);

    const invoice: Invoice = {
      id,
      number: invoiceNumber,
      status: "pending", //placeholder
      currency,
      amounts: {
        subtotal,
        tax,
        total,
      },
      customer,
      billing: { address },
      createdAt,
      items: items,
    };

    invoices.push(invoice);
  }

  return invoices;
}
