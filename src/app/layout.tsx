import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { SiteHeader } from "@/components/SiteHeader";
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
  title: "NoBed.ai · Hospital capacity coordination for Ghana (demo)",
  description:
    "An MVP demo of hospital operational-capacity coordination for Ghana — beds, ICU, oxygen, staffing and referrals — running on sample data. Built to help end No Bed Syndrome.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const session = getSession();
  return (
    <html lang="en" className={sans.variable}>
      <head>
        {/* Mark JS-enabled before paint so scroll-reveal only hides content
            when JavaScript can reveal it again (progressive enhancement). The
            timed failsafe reveals everything if React never hydrates (so a
            bundle/hydration failure can't leave content stuck hidden); the
            Reveal component cancels it once it mounts. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');window.__nbRevealFailsafe=setTimeout(function(){if(!document.documentElement.classList.contains('reveal-ready')){var e=document.querySelectorAll('.reveal');for(var i=0;i<e.length;i++){e[i].classList.add('is-visible');}}},2500);",
          }}
        />
      </head>
      <body>
        <SiteHeader session={session} />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">{children}</main>
        <footer className="mt-12 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 text-sm text-slate-500 sm:px-6">
            <p>
              <span className="font-semibold text-slate-700">NoBed.ai</span>. Ghana&apos;s
              hospital operational-capacity platform. MVP demo on sample data. In a real emergency, call{" "}
              <span className="font-semibold text-ghana-red">112</span>.
            </p>
            <p className="mt-1 text-xs">
              All data shown is seeded sample data, not current hospital availability. Referrals are
              keyed to a reference code the system generates, not a patient&apos;s name.
            </p>
            <p className="mt-3 text-xs text-slate-400">
              Created &amp; developed by{" "}
              <span className="font-semibold text-slate-600">Mac-Jordan Degadjor</span> · © 2026 ·{" "}
              <a href="/about" className="font-semibold text-slate-500 hover:text-slate-700 hover:underline">
                About / the story →
              </a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
