"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/singles", label: "Singles" },
  { href: "/merch", label: "Merch" },
  { href: "/#contact", label: "Booking" },
];

export default function NavTabs() {
  const pathname = usePathname();

  return (
    <nav className="tabs" aria-label="Primary navigation">
      {tabs.map((t) => {
        const isActive =
          t.href === "/"
            ? pathname === "/"
            : t.href.startsWith("/#")
              ? false
              : pathname.startsWith(t.href);

        const cls = `tab ${isActive ? "tabActive" : ""}`.trim();

        return (
          <Link key={t.href} className={cls} href={t.href}>
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
