import Link from "next/link";
import styles from "@/styles/pages.module.css";

export default function NotFound() {
  return (
    <section className={styles.panel}>
      <h1 className={styles.heading}>404 - Not Found</h1>
      <p className={styles.text}>
        The page or product you are looking for does not exist.
      </p>
      <Link href="/products" className={styles.button}>
        ← Back to products
      </Link>
    </section>
  );
}
