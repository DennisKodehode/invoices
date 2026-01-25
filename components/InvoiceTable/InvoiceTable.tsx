import styles from "./InvoiceTable.module.css"
import type { Invoice } from "@/lib/types"
import { TableHeader } from "./TableHeader";

type Props = {
  invoices: Invoice[];
};

export const InvoiceTable = ({ invoices }: Props) => {
    return <div className={styles.invoice_table}>
        <TableHeader />
        {invoices.map((inv) => (
            <div key={inv.id} className={styles.row}>

                <div className={styles.number_col}>
                    <p className={styles.p_cell}>{inv.number}</p>
                </div>
                
                <div className={styles.customer_col}>
                    <p className={styles.p_cell}>{inv.customer.name}</p>
                </div>

                <div className={styles.status_col}>
                    <p className={styles.p_cell}>{inv.status}</p>
                </div>

                <div className={styles.total_col}>
                    <p className={styles.p_cell}>{inv.currency} {inv.amounts.total.toFixed(2)}</p>
                </div>

                <div className={styles.created_col}>
                    <p className={styles.p_cell}>
                        {new Date(inv.createdAt).toLocaleDateString("no-NO")}
                    </p>
                </div>
            </div>
        ))}


    </div>

}