import type { Metadata } from "next";
import { IMAGES, type ImageKey } from "@/lib/images";
import { Photo } from "@/components/site/bits";

export const metadata: Metadata = {
  title: "Photo credits and licences · NoBed.ai",
  description: "Photographers, sources and licences for every photograph on NoBed.ai.",
};

export default function CreditsPage() {
  return (
    <main id="main" className="nb">
      <section className="pb-20 pt-10 lg:pb-28 lg:pt-16">
        <div className="nb-wrap">
          <h1 className="!text-[clamp(2rem,1.2rem+3vw,3.5rem)]">Photo credits and licences</h1>
          <p className="nb-lead">
            All photographs come from Wikimedia Commons. We resized and compressed them, crop them to fit the
            page, and darken some behind text. Those adapted versions stay under the same licence as the
            original. A photograph here does not mean the hospital is a partner or supports NoBed.ai.
          </p>
          <ul className="mt-10 grid gap-3">
            {(Object.keys(IMAGES) as ImageKey[]).map((key) => {
              const i = IMAGES[key];
              return (
              <li key={key} className="nb-card grid items-center gap-5 sm:grid-cols-[150px_1fr]">
                <Photo image={key} sizes="(min-width: 640px) 150px, 88vw" className="aspect-[4/3] w-full !rounded-2xl" />
                <div>
                  <h2 className="!text-xl">{i.subject}</h2>
                  <p>
                    Photo by <b>{i.artist}</b>,{" "}
                    <a className="nb-link" href={i.licenceUrl} rel="license">
                      {i.licence}
                    </a>
                    .{" "}
                    <a className="nb-link" href={i.source}>
                      See the original
                    </a>
                  </p>
                </div>
              </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}
