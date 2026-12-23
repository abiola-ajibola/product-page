"use client";

import { motion, useReducedMotion } from "motion/react";

import styles from "./ProductHero.module.css";
import type { Product } from "../../data/products";
import { ProductViewer } from "../ProductViewer/ProductViewer";

type ProductHeroProps = {
  product: Product;
};

export function ProductHero({ product }: ProductHeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.hero} aria-label="Featured product">
      <motion.div
        key={`details-${product.id}`}
        className={styles.details}
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className={styles.eyebrow}>{product.category} / 2026</p>
        <h1>{product.name}</h1>
        <p className={styles.description}>
          Sculptural comfort, considered proportions and tactile materials for the modern room.
        </p>
        <div className={styles.actions}>
          <button className={styles.shopButton} type="button">
            Shop now
            <span aria-hidden="true">↗</span>
          </button>
          <span className={styles.price}>{product.price}</span>
        </div>
        <p className={styles.attribution}>
          “
          <a href={product.attribution.sourceUrl} target="_blank" rel="noreferrer">
            {product.attribution.title}
          </a>
          ” by{" "}
          <a href={product.attribution.authorUrl} target="_blank" rel="noreferrer">
            {product.attribution.author}
          </a>
          {" "}licensed under{" "}
          <a href={product.attribution.licenseUrl} target="_blank" rel="noreferrer">
            {product.attribution.license}
          </a>
        </p>
      </motion.div>
      <motion.div
        key={`canvas-${product.id}`}
        className={styles.viewer}
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <ProductViewer product={product} />
      </motion.div>
    </section>
  );
}
