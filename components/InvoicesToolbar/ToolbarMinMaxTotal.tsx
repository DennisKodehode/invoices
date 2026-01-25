import styles from "./InvoicesToolbar.module.css"

type MinTotalProps = {
  value: string;
  onChange: (val: string) => void;
};

export const ToolbarMinTotal = ({ value, onChange }: MinTotalProps) => {
    return <input type="number" name="minTotal" value={value} onChange={(e) => onChange(e.target.value)} id={styles.mintotal} min={0} className={styles.minmaxtotal} />
}

type MaxTotalProps = {
  value: string;
  onChange: (val: string) => void;
};

export const ToolbarMaxTotal = ({ value, onChange }: MaxTotalProps) => {
    return <input type="number" name="maxTotal" value={value} onChange={(e) => onChange(e.target.value)} id={styles.maxtotal} className={styles.minmaxtotal} />
}