import styles from "@/styles/pages.module.css";

export default function HelpPage() {
  return (
    <section className={styles.panel}>
      <h1 className={styles.heading}>Help</h1>
      <ul className={styles.list}>
        <li>
          <strong>Home</strong> shows totals calculated from the product list.
        </li>
        <li>
          <strong>Products</strong> shows every product as a card.
        </li>
        <li>
          Click <strong>View details</strong> on a card to open that
          product&apos;s page.
        </li>
        <li>
          An unknown product id (for example <code>/products/999</code>) shows
          the not-found page.
        </li>
      </ul>
    </section>
  );
}
