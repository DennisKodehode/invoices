import { MOCK_INVOICES } from "@/lib/mock/invoices";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./page.module.css";
import { InvoiceTable } from "@/components/InvoiceTable/InvoiceTable";

export default async function CustomerPage(
  props: PageProps<"/customer/[id]">,
) {
  const { id: customerId } = await props.params;

  const customerInvoices = MOCK_INVOICES.filter(
    (inv) => inv.customer.id === customerId,
  );

  if (customerInvoices.length === 0) notFound();

  const newestFirst = [...customerInvoices].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );

  const customer = newestFirst[0].customer;
  const billingAddress = newestFirst[0].billing.address;

  return (
    <main className={styles.customer_page}>
      <PageHeader title={customer.name} subtitle={customer.email} />
      <div className={styles.billing}>
        <p className={styles.billingLabel}>Billing address</p>
        <p className={styles.billingLine}>{billingAddress.line1}</p>
        <p className={styles.billingLine}>{billingAddress.city}</p>
        <p className={styles.billingLine}>{billingAddress.country}</p>
      </div>
      <div className={styles.title_table_wrapper}>
        <div className={styles.title_wrapper}>
          <h2 className={styles.section_title}>Invoices</h2>
        </div>
        <InvoiceTable invoices={newestFirst} />
      </div>
    </main>
  );
}