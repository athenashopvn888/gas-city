"use client";

import { usePathname } from "next/navigation";
import styles from "./SixRedLeafTopBanner.module.css";
import { useSixRedLeafBannerConfig } from "./useSixRedLeafBannerConfig";

function isTvBoardPath(pathname: string | null): boolean {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  return path === "/tv" || path === "/tv2" || path.startsWith("/tv/") || path.startsWith("/tv2/");
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const srl = useSixRedLeafBannerConfig();
  if (isTvBoardPath(pathname) || !srl.visible) return null;

  return (
    <div className={styles.slot} data-sixredleaf-top-banner="">
      <a
        className={styles.banner}
        href={srl.href}
        target="_blank"
        rel="sponsored noopener noreferrer"
        aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
      >
        <span className={styles.frame}>
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={srl.desktopImage ?? "/images/sixredleaf-delivery-desktop.webp"}
              width={1440}
              height={480}
            />
            <img
              src={srl.mobileImage ?? "/images/sixredleaf-delivery-mobile.webp"}
              alt="Native cigarette carton delivery Toronto - Six Red Leaf (Sponsored)"
              width={800}
              height={800}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </span>
      </a>
    </div>
  );
}
