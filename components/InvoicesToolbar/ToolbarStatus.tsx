import styles from "./InvoicesToolbar.module.css";
import { SelectStatusOption } from "@/lib/constants";

interface ToolbarStatusProps {
  value: string;
  options: SelectStatusOption[];
}

export const ToolbarStatus = ({ value, options }: ToolbarStatusProps) => {
  return <select name="status" value={value} id={styles.status}>
    {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
  </select>;
};
