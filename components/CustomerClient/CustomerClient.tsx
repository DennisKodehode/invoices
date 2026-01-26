"use client";

import { useMemo, useState } from "react";
import { InvoiceTable } from "@/components/InvoiceTable/InvoiceTable";
import { InvoiceModal } from "@/components/InvoiceModal/InvoiceModal";
import type { Invoice } from "@/lib/types";

type Props = {
  invoices: Invoice[];
};

export default function CustomerClient({ invoices }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedInvoice = useMemo(() => {
    if (!selectedId) return null;
    return invoices.find((inv) => inv.id === selectedId) ?? null;
  }, [selectedId, invoices]);

  return (
    <>
      <InvoiceTable
        invoices={invoices}
        onRowClick={(id) => setSelectedId(id)}
      />

      <InvoiceModal
        open={selectedId !== null}
        invoice={selectedInvoice}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
}
