import styles from "./InvoicesToolbar.module.css";
import { InvoicesDropdown } from "./InvoicesDropdown";
import { STATUS_OPTIONS } from "@/lib/contstants";

export const InvoicesToolbar = () => {
  return (
    <div className={styles.toolbar_wrapper}>
      <div className={styles.toolbar_left}>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Search</p>
          <input
            type="search"
            name="search"
            id={styles.search}
            placeholder="Search invoice number or customer..."
          />
        </div>
        <div className={styles.toolbar_item_wrapper}></div>
        <p className={styles.label}>Status</p>
        <InvoicesDropdown value={status} options={STATUS_OPTIONS} />
      </div>
      <div className={styles.toolbar_right}></div>
    </div>
  );
};
