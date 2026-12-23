"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

import styles from "./ProductList.module.css";
import type { Product } from "../../data/products";

type ProductListProps = {
  products: Product[];
  selectedId: number;
  onSelectAction: (id: number) => void;
};

export function ProductList({
  products,
  selectedId,
  onSelectAction,
}: ProductListProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={styles.productList} aria-label="Product collection">
      {products.map((product) => {
        const isSelected = product.id === selectedId;
        return (
          <motion.button
            key={product.id}
            type="button"
            className={`${styles.productCard} ${isSelected ? styles.activeCard : ""}`}
            onClick={() => onSelectAction(product.id)}
            aria-pressed={isSelected}
            whileHover={reduceMotion ? undefined : { y: -8 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className={styles.productImage}
              whileHover={
                reduceMotion ? undefined : { scale: 1.04, rotate: -2 }
              }
              transition={{ duration: 0.35 }}
            >
              <Image
                src={product.image}
                alt=""
                width={240}
                height={180}
                aria-hidden="true"
              />
            </motion.div>
            <span className={styles.productMeta}>
              <span>
                <strong>{product.name}</strong>
                <small>{product.category}</small>
              </span>
              <span className={styles.cardPrice}>{product.price}</span>
            </span>
          </motion.button>
        );
      })}
    </section>
  );
}
