export type InvoiceStatus = "paid" | "pending" | "overdue" | "void";

export type InvoiceItem = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export type Invoice = {
  id: string;
  number: string; // e.g. INV-10234
  status: InvoiceStatus;
  currency: "NOK";
  amounts: {
    subtotal: number;
    tax: number;
    total: number;
  };
  customer: {
    id: string;
    name: string;
    email: string;
  };
  billing: {
    address: {
      line1: string;
      city: string;
      country: string;
    };
  };
  createdAt: string; // ISO
  items: InvoiceItem[];
};