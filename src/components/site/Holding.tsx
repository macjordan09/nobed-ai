import Link from "next/link";
import type { ImageKey } from "@/lib/images";
import { Arrow, Emergency, Photo } from "@/components/site/bits";

/** Stands in for a page whose facts are not confirmed yet. Not linked, not indexed. */
export function Holding({ title, body, image }: { title: string; body: string; image: ImageKey }) {
  return (
    <main id="main" className="nb">
      <section className="nb-sec nb-sec--green">
        <div className="nb-wrap nb-split">
          <div>
            <h1 className="!text-[clamp(2.2rem,1.2rem+3.9vw,4.2rem)]">{title}</h1>
            <p className="nb-lead">{body}</p>
            <div className="nb-hero__cta">
              <Link href="/demo" className="nb-btn">
                See the 2-minute demo <Arrow />
              </Link>
            </div>
            <Emergency className="mt-8" />
          </div>
          <Photo image={image} priority sizes="(min-width: 1024px) 60vw, 92vw" className="aspect-[4/3]" />
        </div>
      </section>
    </main>
  );
}
