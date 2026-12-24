import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <button className={styles.brand} type="button" aria-label="Open atelier menu">
        <span className={styles.brandMark} />
        <span>ORBIT</span>
      </button>
    </header>
  );
}
