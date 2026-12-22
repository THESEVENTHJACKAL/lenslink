"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function isActive(href: string, pathname: string) {
  const path = href.split("?")[0];
  if (path === "/register") {
    return pathname === "/register" || pathname === "/onboarding" || pathname === "/dashboard/photographer";
  }
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

export function ActiveNavMarker() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>("[data-nav-href]").forEach((link) => {
      if (isActive(link.dataset.navHref ?? "", pathname)) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }, [pathname]);

  return null;
}
