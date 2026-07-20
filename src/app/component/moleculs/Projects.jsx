"use client";

import { CardProjects, LogoInCard } from "@/app/libs/AllArrayData";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Projects = () => {
  return (
    <div id="projects" className="min-h-screen p-6 md:8">
      <div className="flex flex-col gap-4">
        <p className="text-primary font-sans text-xs">-- SELECTED WORK</p>
        <div className="flex flex-col gap-4">
          <h2 className="text-white text-4xl font-semibold">
            Things I"ve built
          </h2>
          <p className="text-zinc-500">
            A handful of projects I'm proud of - open souce tools, experiments,
            and client work.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CardProjects.map((i) => (
            <Link
              key={i.id}
              href={i.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl overflow-hidden bg-linear-to-br from-cyan-400/5 to-purple-500/5 border border-cyan-400/12 flex flex-col transform transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_40px_rgba(34,211,238,0.05)]"
            >
              <div className="relative overflow-hidden w-full aspect-video">
                <Image
                  src={i.img}
                  alt={i.title}
                  className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out flex flex-row items-center gap-2">
                  {LogoInCard.map((logoItem) => (
                    <a
                      key={logoItem.name}
                      href={logoItem.href}
                      rel="noopener noreferrer"
                      target="_blank"
                      className=" bg-black/50 backdrop-blur-sm px-2 py-1.5 rounded-md z-"
                    >
                      {" "}
                      <span className="flex items-center justify-center font-mono text-xs hover:text-white w-8 h-8 transition-all duration-500">
                        {logoItem.logo}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-2 p-6">
                <h3 className="text-white text-lg font-semibold">{i.title}</h3>
                <p className="text-sm text-zinc-500">{i.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
