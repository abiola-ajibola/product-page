import Link from "next/link";

import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} href="/" aria-label="Go to homepage">
        <span className={styles.brandMark} />
        <span>ORBIT</span>
      </Link>
    </header>
  );
}
