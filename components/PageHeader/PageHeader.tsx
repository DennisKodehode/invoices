import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <div className={styles.page_header_wrapper}>
      <h1 className={styles.page_title}>{title}</h1>
      <p className={styles.p_small}>{subtitle}</p>
    </div>
  );
};
