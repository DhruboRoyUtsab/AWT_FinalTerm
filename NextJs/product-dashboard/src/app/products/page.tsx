import ProductCard from "@/custom_components/ProductCard";
import { products } from "@/data/products";
import styles from "@/styles/pages.module.css";

export default function ProductsPage() {
  return (
    <>
      <h1 className={styles.heading}>Products</h1>
      <p className={styles.tagline}>{products.length} products in inventory</p>

      <section className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  );
}
