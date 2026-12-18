import Image from "next/image";
import { capabilities } from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-rule focus:outline-none"
    >
      <div className="shell section-pad">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-8">
          <h2 id="about-title" className="section-title col-span-12 text-ink lg:col-span-3">
            About
          </h2>

          <div className="col-span-12 lg:col-span-5 lg:col-start-5">
            <div className="flex items-start gap-5">
              <div className="relative isolate size-28 shrink-0 overflow-hidden rounded-[4px] bg-forest">
                <Image
                  src="/riz.jpeg"
                  alt="Fariz Alwasi"
                  width={112}
                  height={112}
                  sizes="112px"
                  className="size-full object-cover object-[50%_32%] opacity-95 mix-blend-luminosity"
                />
              </div>
              <p className="text-ink">
                I&apos;m Fariz Alwasi, a web developer in Indonesia. I&apos;m studying, and I take
                on freelance builds for small organizations that need a website to do a real job.
              </p>
            </div>
            <p className="mt-5 text-ink-soft">
              I work solo from the first sketch to deployment. I care about pages that load
              quickly, typography you can read on a phone, and flows that don&apos;t make people
              think.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-10">
            <dl className="border-t border-rule">
              {capabilities.map((capability) => (
                <div key={capability.label} className="border-b border-rule py-3.5">
                  <dt className="text-[0.9375rem] font-medium text-ink">{capability.label}</dt>
                  <dd className="mt-0.5 text-[0.9375rem] leading-[1.55] text-ink-soft">
                    {capability.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
