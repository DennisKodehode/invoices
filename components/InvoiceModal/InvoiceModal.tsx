"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./InvoiceModal.module.css";
import type { Invoice, InvoiceStatus } from "@/lib/types";

type Props = {
  open: boolean;
  invoice: Invoice | null;
  onClose: () => void;
};

const STATUS_CLASS: Record<InvoiceStatus, string> = {
  Paid: styles.paid,
  Pending: styles.pending,
  Overdue: styles.overdue,
  Void: styles.void,
};

function formatMoney(value: number, currency: Invoice["currency"]) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
  }).format(value);
}

function formatDate(iso: string) {
  return iso.slice(0, 10);
}

export function InvoiceModal({ open, invoice, onClose }: Props) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // esc to close + lock scroll + focus close button on open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    // focus the close button for keyboard users
    closeBtnRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open || !invoice) return null;

  const { customer, amounts, items, currency, createdAt, status } = invoice;

  return (
    <dialog
      className={styles.overlay}
      role="dialog"
      // click outside closes
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modal}>
        <div className={styles.modal_header}>
          <h2 className={styles.title}>Invoice {invoice.number}</h2>
          <p className={`${styles.status} ${STATUS_CLASS[status]}`}>
            {status[0].toUpperCase() + status.slice(1)}
          </p>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.meta}>Created: {formatDate(createdAt)}</span>
          <span className={styles.meta}>Currency: {currency}</span>
        </div>

        <div className={styles.divider} />

        <div className={styles.customerInfo}>
          <p className={styles.customerName}>{customer.name}</p>
          <p className={styles.customerEmail}>{customer.email}</p>
          {/* Use your current route for now, rename later */}
          <Link
            className={styles.customerLink}
            href={`/customer/${customer.id}`}
          >
            View customer →
          </Link>
        </div>

        <section className={styles.items}>
          <div className={styles.itemsHeader}>
            <div className={styles.colDescr}>
              <p className={styles.p_header}>Description</p>
            </div>
            <div className={styles.colQty}>
              <p className={styles.p_header}>Qty</p>
            </div>
            <div className={styles.colUnit}>
              <p className={styles.p_header}>Unit</p>
            </div>
            <div className={styles.colTotal}>
              <p className={styles.p_header}>Total</p>
            </div>
          </div>

          <div className={styles.divider} />

          {items.map((it, idx) => {
            const rowTotal = it.quantity * it.unitPrice;
            return (
              <div key={`${invoice.id}-${idx}`} className={styles.itemRow}>
                <div className={styles.colDescr}>
                  <p className={styles.p_body}>{it.description}</p>
                </div>
                <div className={styles.colQty}>
                  <p className={styles.p_body}>{it.quantity}</p>
                </div>
                <div className={styles.colUnit}>
                  <p className={styles.p_body}>
                    {formatMoney(it.unitPrice, currency)}
                  </p>
                </div>
                <div className={styles.colTotal}>
                  <p className={styles.p_body}>
                    {formatMoney(rowTotal, currency)}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <div className={styles.totals}>
          <div className={styles.totalRow}>
            <p className={styles.total_label}>Subtotal</p>
            <p className={styles.total_value}>
              {formatMoney(amounts.subtotal, currency)}
            </p>
          </div>

          <div className={styles.totalRow}>
            <p className={styles.total_label}>Tax</p>
            <p className={styles.total_value}>
              {formatMoney(amounts.tax, currency)}
            </p>
          </div>

          <div className={styles.totalRow}>
            <p className={styles.total_label_strong}>Total</p>
            <p className={styles.total_value_strong}>
              {formatMoney(amounts.total, currency)}
            </p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
