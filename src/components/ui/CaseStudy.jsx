import { ArrowUpRight } from "lucide-react";
import BrowserFrame from "@/components/ui/BrowserFrame";

export default function CaseStudy({ project, reverse = false }) {
  const isIris = project.accent === "iris";
  const dotClass = isIris ? "bg-iris" : "bg-forest";
  const linkClass = isIris ? "text-iris" : "text-forest";

  return (
    <article
      id={`work-${project.slug}`}
      aria-labelledby={`${project.slug}-title`}
      className="group grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 lg:gap-x-8"
    >
      <div
        className={`col-span-12 lg:row-start-1 lg:self-center ${
          reverse ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9"
        }`}
      >
        <h3
          id={`${project.slug}-title`}
          className="flex items-start gap-3 font-serif text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[1.05] tracking-[-0.015em] text-ink"
        >
          <span aria-hidden="true" className={`mt-[0.42em] block size-2 shrink-0 ${dotClass}`} />
          <span>{project.name}</span>
        </h3>
        <p className="mt-4 font-medium leading-[1.5] text-ink">{project.summary}</p>
        <p className="mt-3 max-w-[42ch] text-ink-soft">{project.body}</p>
        <p className="mt-6 text-[0.8125rem] leading-[1.5] text-ink-soft">{project.meta}</p>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit site: ${project.name} (opens in a new tab)`}
          className={`link-underline mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium ${linkClass}`}
        >
          Visit site <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </div>

      <figure
        className={`col-span-12 lg:row-start-1 ${
          reverse ? "lg:col-span-7 lg:col-start-6" : "lg:col-span-7 lg:col-start-1"
        }`}
      >
        <BrowserFrame
          src={project.image}
          alt={project.alt}
          domain={project.domain}
          sizes="(min-width: 1024px) 700px, 100vw"
          imageClassName="transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.02] motion-safe:group-focus-within:scale-[1.02] motion-reduce:transition-none"
        />
      </figure>
    </article>
  );
}
