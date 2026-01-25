"use client";

import styles from "./InvoiceTable.module.css"
import { TableHeader } from "./TableHeader"
import { useInvoiceActions } from "@/lib/hooks/useInvoiceActions";

export const InvoiceTableNoResult = () => {

    const { clearFilters } = useInvoiceActions();

  return  <div className={styles.invoice_table}>
        <TableHeader />
        <div className={styles.state_wrapper}>
            <p className={styles.state_title}>No invoices match your filters</p>
            <p className={styles.state_subtitle}>Try adjusting or clearing your filters</p>
            <button type="button" className={styles.state_btn} onClick={clearFilters}>Clear filters</button>
        </div>
    </div>

}