export type InvoiceStatus = "Paid" | "Pending" | "Overdue" | "Void";

export type InvoiceItem = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export type Invoice = {
  id: string;
  number: string;
  status: InvoiceStatus;
  currency: "NOK"; // or string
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
