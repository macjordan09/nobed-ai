import Link from "next/link";
import { ROLE_LABELS, type Role } from "@/lib/rbac";
import type { Session } from "@/lib/auth";
import { MobileMenu } from "@/components/site/MobileMenu";
import { NavLinks } from "@/components/site/NavLinks";

function portalLink(session: Session | null) {
  if (!session) return null;
  switch (session.role) {
    case "HOSPITAL_STAFF":
    case "HOSPITAL_ADMIN":
      return { href: "/dashboard", label: "Hospital portal" };
    case "AMBULANCE_DISPATCHER":
      return { href: "/ambulance", label: "Ambulance portal" };
    case "REGIONAL_ADMIN":
    case "NATIONAL_ADMIN":
    case "SUPER_ADMIN":
    case "AUDITOR":
      return { href: "/admin", label: "Admin portal" };
    default:
      return null;
  }
}

function SignOut({ className }: { className?: string }) {
  return (
    <form action="/api/auth/logout" method="post">
      <button type="submit" className={className}>
        Sign out
      </button>
    </form>
  );
}

export function SiteHeader({ session }: { session: Session | null }) {
  const portal = portalLink(session);
  return (
    <header className="nb-head">
      <div className="nb-wrap">
        <div className="nb-head__bar">
          <Link href="/" className="flex min-h-[44px] items-center gap-2" aria-label="NoBed.ai home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/nobed-mark-dark.svg" alt="" width={34} height={34} />
            <span className="text-lg font-extrabold tracking-tight">
              NoBed<span style={{ color: "var(--logo-green)" }}>.ai</span>
            </span>
          </Link>

          <nav className="nb-head__links" aria-label="Main">
            <NavLinks />
            {portal && <Link href={portal.href}>{portal.label}</Link>}
          </nav>

          <div className="flex items-center gap-1.5">
            <a href="tel:112" className="nb-112" aria-label="Emergency: call 112">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
              Call 112
            </a>
            <div className="hidden items-center gap-1.5 lg:flex">
              {session ? (
                <>
                  <span className="max-w-[180px] px-2 text-right text-[13px] leading-tight">
                    <b className="block">{session.name}</b>
                    {ROLE_LABELS[session.role as Role]}
                  </span>
                  <SignOut className="min-h-[44px] rounded-full px-4 text-[15px] font-semibold hover:bg-white/10" />
                </>
              ) : (
                <>
                  <Link href="/login" className="inline-flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-semibold hover:bg-white/10">
                    Sign in
                  </Link>
                  <Link href="/demo" className="nb-btn !min-h-[44px] !px-5 !text-[15px]">
                    See the demo
                  </Link>
                </>
              )}
            </div>
            <MobileMenu>
              <nav className="nb-head__panel" aria-label="Main">
                <NavLinks />
                {portal && <Link href={portal.href}>{portal.label}</Link>}
                {session ? <SignOut /> : <Link href="/login">Sign in to the staff demo</Link>}
              </nav>
            </MobileMenu>
          </div>
        </div>
      </div>
    </header>
  );
}
