import styles from "./InvoicesToolbar.module.css"
import { SelectSortOptions } from "@/lib/constants"

type Props = {
  value: string; // "createdAt" | "total" is even better
  options: SelectSortOptions[];
  onChange: (val: string) => void;
};

export const ToolbarSort = ({ options, value, onChange }: Props) => {
    return <select name="sort" id={styles.sort} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
}

type ButtonProps = {
  onClick: () => void;
};

export const ToolbarSortButton = ({ onClick }: ButtonProps) => {
    return <button type="button" className={styles.sort_button} onClick={onClick} >⇅</button>
}