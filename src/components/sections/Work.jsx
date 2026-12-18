import { projects } from "@/lib/content";
import CaseStudy from "@/components/ui/CaseStudy";

export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-rule focus:outline-none"
    >
      <div className="shell section-pad">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-4">
          <h2 id="work-title" className="section-title col-span-12 text-ink md:col-span-6">
            Selected work
          </h2>
          <p className="col-span-12 text-ink-soft md:col-span-5 md:col-start-8">
            Two products in production. Both built solo.
          </p>
        </div>
        <div className="mt-[clamp(48px,6vw,80px)] flex flex-col gap-[clamp(72px,9vw,128px)]">
          {projects.map((project, index) => (
            <CaseStudy key={project.slug} project={project} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
