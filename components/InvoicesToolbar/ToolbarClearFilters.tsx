import styles from "./InvoicesToolbar.module.css"

type Props = {
  onClick: () => void;
};

export const ToolbarClearFilters = ({ onClick }: Props) => {
    return <button type="button" className={styles.clear_filters_btn} onClick={onClick}>Clear filters</button>
}