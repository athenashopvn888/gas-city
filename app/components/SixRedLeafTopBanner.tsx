"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import styles from "./SixRedLeafTopBanner.module.css";

const OFFSET_VAR = "--sixredleaf-top-offset";

function isTvBoardPath(pathname: string | null): boolean {
  const path = (pathname || "/").replace(/\/+$/, "") || "/";
  return path === "/tv" || path === "/tv2" || path.startsWith("/tv/") || path.startsWith("/tv2/");
}

function setBannerOffset(px: number) {
  document.documentElement.style.setProperty(OFFSET_VAR, `${Math.max(0, Math.round(px))}px`);
}

function clearBannerOffset() {
  document.documentElement.style.removeProperty(OFFSET_VAR);
}

export default function SixRedLeafTopBanner() {
  const pathname = usePathname();
  const hidden = isTvBoardPath(pathname);
  const bannerRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (hidden) {
      clearBannerOffset();
      return;
    }

    const banner = bannerRef.current;
    if (!banner) {
      clearBannerOffset();
      return;
    }

    let frame = 0;
    const syncOffset = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setBannerOffset(banner.getBoundingClientRect().bottom);
      });
    };

    syncOffset();
    const resizeObserver = new ResizeObserver(syncOffset);
    resizeObserver.observe(banner);
    window.addEventListener("scroll", syncOffset, { passive: true });
    window.addEventListener("resize", syncOffset);
    window.addEventListener("load", syncOffset);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncOffset);
      window.removeEventListener("resize", syncOffset);
      window.removeEventListener("load", syncOffset);
      clearBannerOffset();
    };
  }, [hidden, pathname]);

  if (hidden) return null;

  return (
    <a
      ref={bannerRef}
      className={styles.banner}
      data-sixredleaf-top-banner=""
      href="https://sixredleaf.com/delivery"
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label="SixRedLeaf Smoke Shop - Native Smoke Delivery (Sponsored)"
    >
      <span className={styles.frame}>
        <picture>
          <source
            media="(min-width: 768px)"
            srcSet="/images/sixredleaf-delivery-desktop.webp"
            width={1440}
            height={480}
          />
          <img
            src="/images/sixredleaf-delivery-mobile.webp"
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
  );
}
