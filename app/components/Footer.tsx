"use client";

import Link from "next/link";
import styles from "./Footer.module.css";
import { useCigaretteState } from "./CigaretteStateProvider";
import { STORE } from "../lib/storeIdentity";

export default function Footer() {
  const showCigarettes = useCigaretteState().web;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <div className={styles.brand}>GAS CITY CANNABIS</div>
            <p className={styles.desc}>
              Your Local Cannabis Dispensary At 985 O&apos;Connor Dr, East York. Visit
              GAS CITY CANNABIS For Premium Flower, Edibles, Vapes &amp; More.
              {STORE.hoursLabel}.
            </p>
            <div className={styles.buttons}></div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact Info</h3>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Address:</span>
              <span>985 O&apos;Connor Dr</span>
              <span>East York, ON M4B 2T1</span>
              <span>Canada</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Phone:</span>
              <span>
                <a href="tel:+14374660318" style={{ color: "inherit" }}>
                  +1 (437) 466-0318
                </a>
              </span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Hours:</span>
              <span className={styles.highlight}>{STORE.hoursLabel}</span>
            </div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav className={styles.links}>
              <Link href="/">Home</Link>
              <Link href="/exotic">Exotic Flower</Link>
              <Link href="/premium">Premium Flower</Link>
              <Link href="/aaa">AAA+ Flower</Link>
              <Link href="/aa">AA Flower</Link>
              <Link href="/budget">Budget Flower</Link>
              <Link href="/items/edibles">Edibles</Link>
              {showCigarettes ? (<Link href="/items/cigarettes">Cigarettes</Link>) : null}
              <Link href="/items/vapes">Vape Pens</Link>
              <Link href="/info/nicotine-vapes-toronto">Nicotine Vapes East York</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/hours">Store Hours</Link>
              <Link href="/delivery">Delivery Menu</Link>
              <Link href="/visit">Visit Gas City Cannabis</Link>
              <Link href="/weed-dispensary-oconnor-east-york">O&apos;Connor Drive Store Guide</Link>
              {showCigarettes ? (<Link href="/native-cigarettes-oconnor-east-york">Native Cigarettes East York</Link>) : null}
              <Link href="/nicotine-vape-oconnor-east-york">Nicotine Vapes East York</Link>
              <Link href="/info/toronto-weed-dispensary">East York Dispensary</Link>
              <Link href="/info/cheap-weed-toronto">Value Guide East York</Link>
              {showCigarettes ? (<Link href="/info/native-cigarettes-toronto">Native Cigarettes</Link>) : null}
              <Link href="/info/weed-store-near-east-york-o-connor">Weed Store Near East York</Link>
              <Link href="/weed-dispensary-toronto/">GAS CITY CANNABIS Weed Dispensary in East York</Link>
              <Link href="/contact">Contact Us</Link>
              <a
                href="https://www.gascitycannabis.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps
              </a>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            (c) {new Date().getFullYear()} GAS CITY CANNABIS. Must be 19+ to
            enter.
          </p>
        </div>
      </div>
    </footer>
  );
}
