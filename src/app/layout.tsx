import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import "./nbv.css";
import "leaflet/dist/leaflet.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Emergency } from "@/components/site/bits";
import { getSession } from "@/lib/auth";

// One humanist-geometric family across the site: modern and credible, and
// highly legible at small sizes on low-end devices (the audience often reads
// on basic phones). Self-hosted at build time via next/font, no runtime calls.
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NoBed.ai · Hospital referral coordination for Ghana (demo)",
  description:
    "A working demo that shows which hospital can take a patient: beds with the oxygen, ICU, blood and staff to use them. Runs on sample data. Built to help end No Bed Syndrome in Ghana.",
};

export const viewport: Viewport = { themeColor: "#0d1110" };

const FOOTER = [
  {
    title: "Demo",
    links: [
      ["/demo", "Guided demo"],
      ["/capacity", "Full capacity list"],
      ["/sms", "SMS simulator"],
      ["/login", "Staff demo sign-in"],
    ],
  },
  {
    title: "Evidence and trust",
    links: [
      ["/about", "Evidence and story"],
      ["/trust", "Safety, data and AI"],
      ["/credits", "Photo credits and licences"],
      ["https://github.com/macjordan09/nobed-ai", "Code on GitHub"],
    ],
  },
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const session = getSession();
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[2000] focus:rounded-xl focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
        >
          Skip to content
        </a>
        <SiteHeader session={session} />
        {children}
        <footer className="nb-foot">
          <div className="nb-wrap py-12 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
              <div>
                <p className="text-2xl font-extrabold tracking-tight text-white">
                  NoBed<span style={{ color: "var(--logo-green)" }}>.ai</span>
                </p>
                <p className="mt-3 max-w-[38ch] leading-relaxed">
                  The software is real. The data is sample.
                </p>
                <Emergency className="mt-4 max-w-[38ch] leading-relaxed text-white" />
              </div>
              <nav aria-label="Footer" className="grid gap-8 sm:grid-cols-2">
                {FOOTER.map((g) => (
                  <div key={g.title}>
                    <p className="font-bold text-white">{g.title}</p>
                    <ul className="mt-1">
                      {g.links.map(([href, label]) => (
                        <li key={href}>
                          <Link href={href}>{label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>
            <p className="mt-10 border-t border-white/15 pt-6 text-sm leading-relaxed">
              Hospital photographs from Wikimedia Commons, CC BY 2.0 and CC BY-SA 4.0, cropped to fit:{" "}
              <Link href="/credits" className="!inline !min-h-0 underline underline-offset-4">
                photographers and licences
              </Link>
              . Created by Mac-Jordan Degadjor, © 2026.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
