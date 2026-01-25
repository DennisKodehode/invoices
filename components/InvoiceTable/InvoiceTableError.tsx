import styles from "./InvoiceTable.module.css"
import { TableHeader } from "./TableHeader"

export const InvoiceTableError = () => {
    return <div className={styles.invoice_table}>
        <TableHeader />
        <div className={styles.state_wrapper}>
            <p className={styles.state_title}>Something went wrong</p>
            <p className={styles.state_subtitle}></p>
            <button type="button" className={styles.state_btn}>Retry</button>
        </div>
    </div>
}