import Link from "next/link";
import { ROLE_LABELS, type Role } from "@/lib/rbac";
import type { Session } from "@/lib/auth";

const PUBLIC_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/capacity", label: "Capacity" },
  { href: "/sms", label: "SMS demo" },
  { href: "/#partners", label: "Pilot" },
  { href: "/about", label: "About" },
];

function portalLink(session: Session | null) {
  if (!session) return null;
  switch (session.role) {
    case "HOSPITAL_STAFF":
    case "HOSPITAL_ADMIN":
      return { href: "/dashboard", label: "Hospital Portal" };
    case "AMBULANCE_DISPATCHER":
      return { href: "/ambulance", label: "Ambulance Portal" };
    case "REGIONAL_ADMIN":
    case "NATIONAL_ADMIN":
    case "SUPER_ADMIN":
    case "AUDITOR":
      return { href: "/admin", label: "Admin Portal" };
    default:
      return null;
  }
}

export function SiteHeader({ session }: { session: Session | null }) {
  const portal = portalLink(session);
  return (
    <header className="sticky top-0 z-[1000] border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/nobed-mark.svg" alt="" className="h-8 w-8" />
          <span className="text-lg font-extrabold tracking-tight text-brand-ink">
            NoBed<span className="text-brand-green">.ai</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex">
          {PUBLIC_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-ink"
            >
              {l.label}
            </Link>
          ))}
          {portal && (
            <Link
              href={portal.href}
              className="rounded-md px-3 py-1.5 text-sm font-semibold text-brand-green hover:bg-brand-green/10"
            >
              {portal.label}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/#partners"
            className="hidden rounded-lg bg-brand-green px-4 py-2 text-sm font-bold text-white shadow-sm shadow-brand-green/20 transition hover:bg-green-800 active:translate-y-px sm:inline-flex"
          >
            Join the pilot
          </Link>
          {session ? (
            <>
              <div className="hidden text-right lg:block">
                <div className="text-sm font-medium leading-tight">{session.name}</div>
                <div className="text-xs text-slate-500">{ROLE_LABELS[session.role as Role]}</div>
              </div>
              <form action="/api/auth/logout" method="post">
                <button
                  type="submit"
                  className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-md border border-slate-300 px-4 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
