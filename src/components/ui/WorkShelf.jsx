"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import BrowserFrame from "@/components/ui/BrowserFrame";

const LAYOUT = [
  "relative z-10 w-[86%]",
  "relative z-20 -mt-[13%] ml-auto w-[64%]",
];

const SIZES = [
  "(min-width: 1024px) 480px, (min-width: 640px) 420px, 86vw",
  "(min-width: 1024px) 360px, (min-width: 640px) 320px, 64vw",
];

export default function WorkShelf({ projects }) {
  const [active, setActive] = useState(null);
  const reduce = useReducedMotion();

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setActive(null);
    }
  }

  return (
    <nav
      aria-label="Work preview"
      className="relative mx-auto w-full max-w-[540px] lg:max-w-none"
      onPointerLeave={() => setActive(null)}
      onBlur={handleBlur}
    >
      {projects.map((project, index) => {
        const isActive = active === index;
        return (
          <motion.a
            key={project.slug}
            href={`#work-${project.slug}`}
            aria-label={`${project.domain} — see the ${project.name} case study`}
            className={`shelf-card block ${LAYOUT[index] ?? "relative w-full"}`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setActive(index);
            }}
            onFocus={() => setActive(index)}
            animate={{
              y: !reduce && isActive ? -8 : 0,
              opacity: active === null || isActive ? 1 : 0.7,
            }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    y: { type: "spring", stiffness: 260, damping: 26 },
                    opacity: { duration: 0.25 },
                  }
            }
          >
            <BrowserFrame
              src={project.image}
              alt=""
              domain={project.domain}
              sizes={SIZES[index] ?? "86vw"}
              eager={index === 0}
              active={isActive}
            />
          </motion.a>
        );
      })}
    </nav>
  );
}
