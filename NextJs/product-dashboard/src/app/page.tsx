import Link from "next/link";
import { products } from "@/data/products";
import styles from "@/styles/pages.module.css";

export default function Home() {
  const totalProducts = products.length;
  const activeProducts = products.filter((p) => p.isActive).length;
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const stats = [
    { label: "Total products", value: totalProducts },
    { label: "Active products", value: activeProducts },
    { label: "Total stock", value: totalStock },
  ];

  return (
    <>
      <h1 className={styles.heading}>Product Inventory Dashboard</h1>
      <p className={styles.tagline}>
        Keep track of every product, its price and its stock in one place.
      </p>

      <section className={styles.stats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <p className={styles.statValue}>{stat.value}</p>
            <p className={styles.statLabel}>{stat.label}</p>
          </div>
        ))}
      </section>

      <Link href="/products" className={styles.button}>
        Browse products
      </Link>
    </>
  );
}
