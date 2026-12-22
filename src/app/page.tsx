"use client";
import { motion } from "motion/react";

import styles from "./page.module.css";

export default function Home() {
  return (
    <motion.div>
      <motion.h1
        className={styles.paragraph}
        initial={{ x: "-5ch" }}
        animate={{ x: "100vw" }}
        transition={{
          duration: 10,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        Hello
      </motion.h1>
    </motion.div>
  );
}
