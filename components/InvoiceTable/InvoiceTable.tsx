import styles from "./InvoiceTable.module.css"
import type { Invoice } from "@/lib/types"
import { TableHeader } from "./TableHeader";

type Props = {
  invoices: Invoice[];
  onRowClick?: (id: string) => void;
};

export const InvoiceTable = ({ invoices, onRowClick }: Props) => {
    const isClickable = Boolean(onRowClick);

    return <div className={styles.invoice_table}>
        <TableHeader />
        {invoices.map((inv) => (
            <div key={inv.id}
             className={styles.row}
              onClick={onRowClick ? () => onRowClick(inv.id) : undefined}
               role={onRowClick ? "button" : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                 onKeyDown={
                    onRowClick
                        ? (e) => {
                            if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(inv.id);
          }
        }
      : undefined
  }
>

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
                        {new Intl.DateTimeFormat("no-NO", { timeZone: "UTC" }).format(
                            new Date(inv.createdAt),
                        )}
                    </p>
                </div>
            </div>
        ))}


    </div>

}