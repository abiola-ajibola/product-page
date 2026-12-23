"use client";

import { useState } from "react";

import { ProductHero } from "../components/ProductHero";
import { ProductList } from "../components/ProductList";
import { SiteHeader } from "../components/SiteHeader";
import { products } from "../data/products";
import styles from "./page.module.css";

export default function Home() {
  const [selectedId, setSelectedId] = useState(products[0].id);
  const selected = products.find((product) => product.id === selectedId) ?? products[0];

  return (
    <main className={styles.page}>
      <SiteHeader />
      <ProductHero product={selected} />
      <ProductList
        products={products}
        selectedId={selectedId}
        onSelectAction={setSelectedId}
      />
    </main>
  );
}
