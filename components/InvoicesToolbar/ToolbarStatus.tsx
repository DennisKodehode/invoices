import styles from "./InvoicesToolbar.module.css";
import { SelectStatusOption } from "@/lib/constants";

type Props = {
  value: string;
  options: SelectStatusOption[];
  onChange: (val: string) => void;
};

export const ToolbarStatus = ({ value, options, onChange }: Props) => {
  return <select name="status" value={value} onChange={(e) => onChange(e.target.value)} id={styles.status}>
    {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
  </select>;
};
