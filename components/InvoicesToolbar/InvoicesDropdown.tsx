import styles from "./InvoicesToolbar.module.css";

interface InvoiceToolbarProps {
  value: string;
  options: string;
}

export const InvoicesDropdown = ({ value, options }: InvoiceToolbarProps) => {
  return <select name="status" id={styles.status}></select>;
};
