import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import styles from "@/styles/pages.module.css";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // params is a Promise and the id from the URL is a string
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    notFound();
  }

  return (
    <section className={styles.panel}>
      <h1 className={styles.heading}>{product.name}</h1>
      <p className={styles.text}>
        {product.description ?? "No description"}
      </p>

      <dl className={styles.details}>
        <dt>ID</dt>
        <dd>{product.id}</dd>
        <dt>Name</dt>
        <dd>{product.name}</dd>
        <dt>Description</dt>
        <dd>{product.description ?? "No description"}</dd>
        <dt>Price</dt>
        <dd>${product.price.toFixed(2)}</dd>
        <dt>Stock</dt>
        <dd>{product.stock}</dd>
        <dt>Category</dt>
        <dd>{product.category}</dd>
        <dt>Status</dt>
        <dd>{product.isActive ? "Active" : "Inactive"}</dd>
        <dt>Created at</dt>
        <dd>{new Date(product.createdAt).toLocaleString("en-US")}</dd>
        <dt>Updated at</dt>
        <dd>{new Date(product.updatedAt).toLocaleString("en-US")}</dd>
      </dl>

      <Link href="/products" className={styles.button}>
        ← Back to products
      </Link>
    </section>
  );
}
