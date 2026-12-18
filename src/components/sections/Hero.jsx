import { ArrowDown } from "lucide-react";
import { projects, site } from "@/lib/content";
import WorkShelf from "@/components/ui/WorkShelf";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="shell scroll-mt-24 pb-[clamp(64px,9vw,128px)] pt-[clamp(48px,7vw,104px)]"
    >
      <div className="grid grid-cols-12 items-start gap-x-6 gap-y-14 lg:gap-x-8">
        <div className="col-span-12 lg:col-span-7 lg:pr-10">
          <p className="rise text-[0.8125rem] font-medium text-ink-soft">{site.role}</p>
          <h1 id="hero-title" className="rise rise-1 display mt-6 max-w-[14ch] text-ink">
            I build calm, reliable websites for small organizations.
          </h1>
          <p className="rise rise-2 mt-8 max-w-[46ch] text-ink-soft">
            I&apos;m Fariz Alwasi. I&apos;m studying, and I take on freelance builds with Next.js,
            React, and Tailwind.
          </p>
          <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#work"
              className="link-underline inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink"
            >
              See the work <ArrowDown aria-hidden="true" size={16} className="text-forest" />
            </a>
            <a
              href={`mailto:${site.email}`}
              className="link-underline text-[0.9375rem] text-ink-soft"
            >
              {site.email}
            </a>
          </div>
        </div>
        <div className="rise rise-4 col-span-12 lg:col-span-6 lg:col-start-7">
          <WorkShelf projects={projects} />
        </div>
      </div>
    </section>
  );
}
