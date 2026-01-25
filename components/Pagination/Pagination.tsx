import Link from "next/link";
import styles from "./Pagination.module.css"

type Props = {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
};

export const Pagination = ({ page, totalPages, hrefForPage}: Props) => {
    if (totalPages <= 1) return null;

    const isFirst = page <= 1;
    const isLast = page >= totalPages;

    return (
        <nav className={styles.pagination}>
            {isFirst ? (
                <span className={styles.disabled}>← Prev</span>
            ) : <Link className={styles.link} href={hrefForPage(page - 1)}>← Prev</Link>}

            <span className={styles.text}>Page {page} of {totalPages}</span>

            {isLast ? (
                <span className={styles.disabled}>Next →</span>
            ) : <Link className={styles.link} href={hrefForPage(page + 1)}>Next →</Link>}


        </nav>
    )
}