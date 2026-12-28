"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PUBLIC_LINKS = [
  { href: "/demo", label: "Demo" },
  { href: "/about", label: "Evidence" },
  { href: "/trust", label: "Trust" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {PUBLIC_LINKS.map((l) => (
        <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </>
  );
}
