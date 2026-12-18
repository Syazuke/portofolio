import Image from "next/image";

export default function BrowserFrame({
  src,
  alt,
  domain,
  sizes,
  eager = false,
  active = false,
  className = "",
  imageClassName = "",
}) {
  return (
    <div
      className={`rounded-[10px] border bg-paper-raised p-1.5 shadow-[0_24px_50px_-32px_rgba(21,24,16,0.45)] transition-colors duration-200 ${
        active ? "border-ink/35" : "border-rule"
      } ${className}`}
    >
      <div className="flex items-center border-b border-rule px-2.5 pb-2 pt-1">
        <span className="truncate rounded-full bg-paper px-3 py-1 text-[11px] leading-none tracking-[0.01em] text-ink-soft">
          {domain}
        </span>
      </div>
      <div className="relative mt-1.5 aspect-[16/10] overflow-hidden rounded-[6px] bg-paper">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          className={`object-cover object-top ${imageClassName}`}
        />
      </div>
    </div>
  );
}
