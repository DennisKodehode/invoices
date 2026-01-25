import styles from "./InvoicesToolbar.module.css"
import { SelectPageOptions } from "@/lib/constants";

type Props = {
  value: string; // "10" | "25"
  options: SelectPageOptions[];
  onChange: (val: string) => void;
};

export const ToolbarPageSize = ({ options, value, onChange }: Props) => {
    return <select name="pageSize" id={styles.toolbar_pagesize} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
}