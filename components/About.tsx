"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { about, portrait, setup } from "@/content";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} className="bg-linen px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-12">
        <div className="relative mb-24 md:mb-0 md:col-span-6">
          <div className="relative aspect-[3/4] w-[82%] overflow-hidden bg-ivory">
            <Image src={portrait.src} alt={portrait.alt} fill sizes="(min-width: 768px) 40vw, 80vw" className="object-cover" />
          </div>
          <motion.div
            style={reduce ? undefined : { y }}
            className="absolute -bottom-10 right-0 aspect-square w-[46%] overflow-hidden border-8 border-linen bg-ivory"
          >
            <Image src={setup.src} alt={setup.alt} fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover" />
          </motion.div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <h2 className="mb-8 font-display text-5xl font-light md:text-7xl">About Gauri</h2>
          <div className="space-y-5 text-lg leading-relaxed text-cocoa">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Skills">
            {about.skills.map((s) => (
              <li key={s} className="rounded-full border border-cocoa/25 px-4 py-1.5 text-sm">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
