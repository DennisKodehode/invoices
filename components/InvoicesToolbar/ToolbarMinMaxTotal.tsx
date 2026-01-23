import styles from "./InvoicesToolbar.module.css"

export const ToolbarMinTotal = () => {
    return <input type="number" name="mintotal" id={styles.mintotal} min={0} className={styles.minmaxtotal} />
}

export const ToolbarMaxTotal = () => {
    return <input type="number" name="maxtotal" id={styles.maxtotal} className={styles.minmaxtotal} />
}