import { ArrowUpRight } from "lucide-react";
import { site, socials } from "@/lib/content";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      tabIndex={-1}
      className="scroll-mt-24 border-t border-rule focus:outline-none"
    >
      <div className="shell section-pad">
        <h2
          id="contact-title"
          className="max-w-[16ch] font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-normal leading-[1] tracking-[-0.02em] text-ink"
        >
          Have a project, or a role to fill?
        </h2>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={`mailto:${site.email}`}
            className="link-underline inline-flex w-fit items-center gap-2 text-[clamp(1.125rem,2vw,1.5rem)] font-medium text-forest"
          >
            {site.email} <ArrowUpRight aria-hidden="true" size={20} />
          </a>
          <ul aria-label="Social links" className="flex flex-wrap gap-x-7 gap-y-2">
            {socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 text-[0.9375rem] font-medium text-ink"
                >
                  {social.label} <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
