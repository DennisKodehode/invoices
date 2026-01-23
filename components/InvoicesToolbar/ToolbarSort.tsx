import styles from "./InvoicesToolbar.module.css"
import { SelectSortOptions } from "@/lib/constants"

interface ToolbarSortProps {
  options: SelectSortOptions[];
  defaultSort: string;
}

export const ToolbarSort = ({ options, defaultSort }: ToolbarSortProps) => {
    return <select name="sort" id={styles.sort} value={defaultSort}>
        {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
}

export const ToolbarSortButton = () => {
    return <button className={styles.sort_button}>⇅</button>
}