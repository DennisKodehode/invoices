import styles from "./InvoiceTable.module.css"
import { TableHeader } from "./TableHeader"

export const InvoiceTableNoData = () => {
  return  <div className={styles.invoice_table}>
        <TableHeader />
        <div className={styles.state_wrapper}>
            <p className={styles.state_title}>No invoices exist</p>
            <p className={styles.state_subtitle}>Invoices will appear here once created</p>
        </div>
    </div>

}