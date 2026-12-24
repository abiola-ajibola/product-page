"use client";

import { useState } from "react";

import { ProductHero } from "../../components/ProductHero";
import { ProductList } from "../../components/ProductList";
import { products } from "../../data/products";
import styles from "./preview.module.css";

export default function Home() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const selected = products.find((product) => product.id === selectedId) ?? products[0];

  return (
    <main className={styles.page}>
      <ProductHero product={selected} />
      <ProductList
        products={products}
        selectedId={selectedId}
        onSelectAction={setSelectedId}
      />
    </main>
  );
}
