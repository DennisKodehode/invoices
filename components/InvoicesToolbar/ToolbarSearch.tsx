import styles from "./InvoicesToolbar.module.css"

export const ToolbarSearch = () => {
    return <input
            type="search"
            name="search"
            id={styles.search}
            placeholder="Search invoice number or customer..."
          />
}