import styles from "./InvoicesToolbar.module.css";
import { SelectStatusOption, SelectSortOptions } from "@/lib/constants";
import { ToolbarStatus } from "./ToolbarStatus";
import { ToolbarSearch } from "./ToolbarSearch";
import { ToolbarMinTotal, ToolbarMaxTotal } from "./ToolbarMinMaxTotal";
import { ToolbarSort, ToolbarSortButton } from "./ToolbarSort";

interface InvoiceToolbarProps {
  statusValue: string;
  statusOptions: SelectStatusOption[];
  defaultSort: string;
  sortOptions: SelectSortOptions[];
}

export const InvoicesToolbar = ({ statusValue, statusOptions, sortOptions, defaultSort }:InvoiceToolbarProps) => {
  return (
    <div className={styles.toolbar_wrapper}>
      <div className={styles.toolbar_left}>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Search</p>
          <ToolbarSearch />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Status</p>
        <ToolbarStatus value={statusValue} options={statusOptions} />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Min total</p>
          <ToolbarMinTotal />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Max total</p>
          <ToolbarMaxTotal />
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <p className={styles.label}>Sort</p>
          <ToolbarSort defaultSort={defaultSort} options={sortOptions}/>
        </div>
        <div className={styles.toolbar_item_wrapper}>
          <div className={styles.nolabel}></div>
          <ToolbarSortButton />
        </div>
      </div>
      <div className={styles.toolbar_right}></div>
    </div>
  );
};
