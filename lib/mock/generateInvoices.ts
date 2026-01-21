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
function randomDateWithinDays(daysBack: number, rng: () => number) {
  const now = Date.now();
  const maxMsBack = daysBack * 24 * 60 * 60 * 1000;
  const offset = Math.floor(rng() * maxMsBack)
  return new Date(now - offset);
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




function determineStatus(createdAt: Date, rng: () => number) {
  const ageDays = Math.floor((Date.now() - createdAt.getTime()) / (1000 * 60 * 60 * 24));

  //base randomness
  const roll = rng();

  //makes void rare (5% chance)
  if (roll < 0.05) return "void" as const

  // makes older invoices have a higher chance to be overdue (if older than 30 days, its a 25% chance it will be overdue)
  if (ageDays > 30) {
    if (roll < 0.25) return "overdue" as const;
  }

  // paid is most common (70% chance)
  if (roll < 0.70) return "paid" as const;

  // new invoices have higher chance of pending (if 30 days or newer and it isnt paid or void it will be pending)
  if (ageDays <= 30) return "pending" as const;

  //fallback (overdue)
  return "overdue" as const;

}
// ---------------------------------------------------------------------

export function generateInvoices(count: number, options?: {seed?: number}): Invoice[] {
  const invoices: Invoice[] = [];
  const rng = mulberry32(options?.seed ?? 42)

  for (let i = 0; i < count; i++) {
    const items = generateItems(rng);
    const subtotal = computeSubtotal(items);

    const VAT_RATE = 0.25;
    const tax = round2(subtotal * VAT_RATE);
    const total = round2(subtotal + tax);

    const invoiceNumber = `INV-${1000 + i}`;
    const id = `inv_${String(i + 1).padStart(6, "0")}`;

    const currency = "NOK" as const;
    const createdAtDate = randomDateWithinDays(365, rng);
    const createdAt = createdAtDate.toISOString();

    const customer = pickOne(CUSTOMERS, rng);
    
    const invoice: Invoice = {
      id,
      number: invoiceNumber,
      status: determineStatus(createdAtDate, rng),
      currency,
      amounts: {
        subtotal,
        tax,
        total,
      },
      customer,
      billing: {
        address: customer.address
      },
      createdAt,
      items: items,
    };

    invoices.push(invoice);
  }

  return invoices;
}
