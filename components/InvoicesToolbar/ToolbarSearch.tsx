import styles from "./InvoicesToolbar.module.css"

type Props = {
  value: string;
  onChange: (val: string) => void;
};

export const ToolbarSearch = ({value, onChange}: Props) => {
    return <input
            type="search"
            name="q"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            id={styles.search}
            placeholder="Search invoice number or customer..."
          />
}