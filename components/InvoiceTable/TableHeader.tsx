import styles from "./InvoiceTable.module.css"

export const TableHeader = () => {
return <div className={styles.header_row} >
            <div className={styles.number_col} >
                <p className={styles.table_header}>Number</p>
            </div>
            <div className={styles.customer_col}>
                <p className={styles.table_header}>Customer</p>
            </div>
            <div className={styles.status_col}>
                <p className={styles.table_header}>Status</p>
            </div>
            <div className={styles.total_col}>
                <p className={styles.table_header}>Total</p>
            </div>
            <div className={styles.created_col}>
                <p className={styles.table_header}>Created</p>
            </div>
        </div>
}