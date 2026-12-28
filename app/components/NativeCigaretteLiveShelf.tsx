import Link from "next/link";
import SafeImage from "./SafeImage";
import type { ItemProduct } from "../lib/products";
import styles from "./AuthorityLanding.module.css";

export default function NativeCigaretteLiveShelf({ items }: { items: ItemProduct[] }) {
  return (
    <>
      <section className={styles.packsNote} aria-labelledby="packs-cartons-heading">
        <h2 id="packs-cartons-heading">Packs &amp; Cartons Only</h2>
        <p>
          Gas City Cannabis sells cigarette packs and cartons only. Adults 19+ need valid photo ID.
          Live stock and pricing update from the store menu.
        </p>
      </section>
      <section className={styles.liveShelf} aria-labelledby="live-cigarette-grid-heading">
        <h2 id="live-cigarette-grid-heading">Live cigarette menu</h2>
        <p>
          These cards come from the current Gas City cigarette category at 985 O&apos;Connor Dr in East York.
          Open a card for the listed name and price. Cigarette sales are packs and cartons only.
        </p>
        {items.length > 0 ? (
          <div className={styles.liveGrid}>
            {items.map((item) => (
              <Link key={item.sku || item.slug} href={`/item/${item.slug}`} className={styles.liveCard}>
                <span className={styles.liveCardMedia}>
                  {item.image ? (
                    <SafeImage src={item.image} alt={item.name} loading="lazy" />
                  ) : (
                    <span>{item.name.slice(0, 1)}</span>
                  )}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  {item.price ? (
                    <small>{item.price.startsWith("$") ? item.price : `$${item.price}`}</small>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p>
            The live cigarette menu is empty right now.{" "}
            <Link href="/items/cigarettes" className={styles.liveFallback}>
              Check the cigarette category
            </Link>
          </p>
        )}
      </section>
    </>
  );
}
