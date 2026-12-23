import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <button className={styles.brand} type="button" aria-label="Open atelier menu">
        <span className={styles.brandMark} />
        <span>ORBIT</span>
      </button>
      <nav className={styles.nav} aria-label="Primary navigation">
        <button className={styles.navButton} type="button">Collection</button>
        <button className={styles.navButton} type="button">Journal</button>
      </nav>
      <button className={styles.menuButton} type="button" aria-label="Open menu">
        <span />
        <span />
      </button>
    </header>
  );
}
