import styles from "@/styles/pages.module.css";

export default function AboutPage() {
  return (
    <section className={styles.panel}>
      <h1 className={styles.heading}>About</h1>
      <p className={styles.text}>
        Product Inventory Dashboard is a Next.js App Router project built for
        the Advanced Web Technology lab. It lists products with their category,
        price, stock and status, and shows a details page for each product using
        a dynamic route.
      </p>

      <h2 className={styles.subheading}>Developer</h2>
      <ul className={styles.list}>
        <li>
          <strong>Name:</strong> Dhrubo Roy
        </li>
        <li>
          <strong>ID:</strong> 23-53492-3
        </li>
      </ul>
    </section>
  );
}
