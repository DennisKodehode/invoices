import type { Invoice, InvoiceItem } from "../types";

const CUSTOMERS = [
  {
    id: "cus_000001",
    name: "Nordlys Studio AS",
    email: "post@nordlys-studio.no",
    address: {
      line1: "Karl Johans gate 1",
      city: "Oslo",
      country: "Norway",
    },
  },
  {
    id: "cus_000002",
    name: "Fjord & Co",
    email: "invoice@fjordco.no",
    address: {
      line1: "Bryggen 12",
      city: "Bergen",
      country: "Norway",
    },
  },
  {
    id: "cus_000003",
    name: "Oslo Byteworks",
    email: "billing@oslobyte.no",
    address: {
      line1: "Storgata 23",
      city: "Trondheim",
      country: "Norway",
    },
  },
  {
    id: "cus_000004",
    name: "Arctic Supply",
    email: "accounts@arcticsupply.no",
    address: {
      line1: "Havnegata 4",
      city: "Tromsø",
      country: "Norway",
    },
  },
  {
    id: "cus_000005",
    name: "Bergen Systems",
    email: "billing@bergensystems.no",
    address: {
      line1: "Langgata 7",
      city: "Stavanger",
      country: "Norway",
    },
  },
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

function mulberry32(seed: number) {
  return function rng() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickOne<T>(arr: T[], rng: () => number): T {
  const index = Math.floor(rng() * arr.length);
  return arr[index]!;
}

function randomInt(min: number, max: number, rng: () => number) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function round2(n: number) {
  return Math.round(n * 100) / 100;
}

// returns a random date between now and daysBack days ago
function randomDateWithinDays(
  daysBack: number,
  rng: () => number,
  nowMs: number,
) {
  const maxMsBack = daysBack * 24 * 60 * 60 * 1000;
  const offset = Math.floor(rng() * maxMsBack);
  return new Date(nowMs - offset);
}

function computeSubtotal(items: InvoiceItem[]) {
  const subtotal = items.reduce((sum, item) => {
    return sum + item.quantity * item.unitPrice;
  }, 0);
  return round2(subtotal);
}

function generateItems(rng: () => number): InvoiceItem[] {
  const count = randomInt(1, 6, rng); // 1-6 items per invoice
  const items: InvoiceItem[] = [];

  for (let i = 0; i < count; i++) {
    const description = pickOne(ITEM_DESCRIPTIONS, rng);
    const quantity = randomInt(1, 5, rng);
    const unitPrice = round2(randomInt(500, 6000, rng));

    items.push({ description, quantity, unitPrice });
  }

  return items;
}

function determineStatus(createdAt: Date, rng: () => number, nowMs: number) {
  const ageDays = Math.floor(
    (nowMs - createdAt.getTime()) / (1000 * 60 * 60 * 24),
  );

  const roll = rng();

  if (roll < 0.05) return "Void" as const;

  if (ageDays > 30) {
    if (roll < 0.25) return "Overdue" as const;
  }

  if (roll < 0.7) return "Paid" as const;

  if (ageDays <= 30) return "Pending" as const;

  return "Overdue" as const;
}

export function generateInvoices(
  count: number,
  options?: { seed?: number; nowMs?: number },
): Invoice[] {
  const invoices: Invoice[] = [];
  const rng = mulberry32(options?.seed ?? 42);

  // IMPORTANT: stable baseline so server + client generate identical data
  const nowMs = options?.nowMs ?? Date.UTC(2025, 0, 1);

  for (let i = 0; i < count; i++) {
    const items = generateItems(rng);
    const subtotal = computeSubtotal(items);

    const VAT_RATE = 0.25;
    const tax = round2(subtotal * VAT_RATE);
    const total = round2(subtotal + tax);

    const invoiceNumber = `INV-${1000 + i}`;
    const id = `inv_${String(i + 1).padStart(6, "0")}`;

    const currency = "NOK" as const;

    const createdAtDate = randomDateWithinDays(365, rng, nowMs);
    const createdAt = createdAtDate.toISOString();

    const customer = pickOne(CUSTOMERS, rng);

    const invoice: Invoice = {
      id,
      number: invoiceNumber,
      status: determineStatus(createdAtDate, rng, nowMs),
      currency,
      amounts: { subtotal, tax, total },
      customer,
      billing: { address: customer.address },
      createdAt,
      items,
    };

    invoices.push(invoice);
  }

  return invoices;
}
