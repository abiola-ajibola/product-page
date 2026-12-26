"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { products } from "@/data/products";
import styles from "./page.module.css";

const modelSummaries: Record<number, string> = {
  1: "A stylized animated companion with a playful, compact silhouette.",
  2: "A dark sneaker study focused on layered materials and everyday form.",
  3: "A customized Silvia S15 with tuned proportions and automotive detail.",
  5: "A soft collectible interpreted through rounded, tactile geometry.",
  6: "A practical safety object with a clean, industrial construction.",
  7: "Khronos' classic reference duck, rendered as an interactive 3D sample.",
};

export default function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-labelledby="bundle-title">
        <motion.div
          className={styles.heroCopy}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.eyebrow}>Interactive product showcase</p>
          <h1 id="bundle-title">
            One bundle.
            <br />
            Seven objects.
          </h1>
          <p className={styles.lede}>
            A composed product experience for browsing dimensional assets,
            comparing forms, and moving naturally from overview to detail.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/preview">
              Open the preview
              <span aria-hidden="true">&#8599;</span>
            </Link>
            <a className={styles.secondaryAction} href="#components">
              View components
            </a>
          </div>
        </motion.div>

        <motion.div
          className={styles.productStage}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.75,
            delay: 0.08,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <div className={styles.stageGrid} aria-hidden="true" />
          {products.slice(0, 5).map((product, index) => (
            <motion.div
              className={`${styles.stageItem} ${styles[`item${index + 1}`]}`}
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20, rotate: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 1, y: 0, rotate: index % 2 === 0 ? -4 : 4 }
                  : {
                      opacity: 1,
                      y: [0, index % 2 === 0 ? -7 : 6, 0],
                      rotate: [
                        index % 2 === 0 ? -4 : 4,
                        index % 2 === 0 ? -2 : 6,
                        index % 2 === 0 ? -4 : 4,
                      ],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  : {
                      opacity: { duration: 0.55, delay: 0.18 + index * 0.08 },
                      y: {
                        duration: 4.2 + index * 0.32,
                        delay: 0.7 + index * 0.12,
                        ease: "easeInOut",
                        repeat: Infinity,
                      },
                      rotate: {
                        duration: 5 + index * 0.28,
                        delay: 0.7 + index * 0.12,
                        ease: "easeInOut",
                        repeat: Infinity,
                      },
                    }
              }
            >
              <Image
                src={product.image}
                alt=""
                width={280}
                height={210}
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section
        className={styles.componentSection}
        id="components"
        aria-labelledby="components-title"
      >
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Inside the preview</p>
          <h2 id="components-title">Built as a single visual system.</h2>
        </div>

        <motion.div
          className={styles.componentGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={
            reduceMotion
              ? undefined
              : {
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08 } },
                }
          }
        >
          {products.map((product) => (
            <motion.article
              className={styles.componentCard}
              key={product.id}
              variants={
                reduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 16 },
                      visible: { opacity: 1, y: 0 },
                    }
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3>{product.name}</h3>
              <p>{modelSummaries[product.id]}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className={styles.bundleStrip}>
          <div>
            <span className={styles.stripLabel}>Catalog</span>
            <strong>Seven distinct objects</strong>
          </div>
          <div className={styles.stripNames}>
            {products.map((product) => (
              <span key={product.id}>{product.name}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
