"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/**
 * One delegated listener for the clicks worth counting during the campaign.
 * Explicit `data-track` wins; retailer links, downloads and mailto links are
 * recognised by href. No-op off Vercel.
 */
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const name =
        a.getAttribute("data-track") ??
        (/^https:\/\/(www\.)?(amazon\.|a\.co\/|bookshop\.org)/.test(href)
          ? "retailer"
          : a.hasAttribute("download")
            ? "download"
            : href.startsWith("mailto:")
              ? "email"
              : null);
      if (name) track(name, { href, page: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
