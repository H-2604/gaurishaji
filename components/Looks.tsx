"use client";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { looks } from "@/content";
import Lightbox from "./Lightbox";

function Card({ look, index, onOpen }: { look: (typeof looks)[number]; index: number; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="group relative w-[72vw] shrink-0 snap-center text-left sm:w-[46vw] md:w-[30vw] md:max-w-[420px]"
      aria-label={`Open ${look.title}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cocoa">
        <Image
          src={look.src}
          alt={look.title || `${look.tag} look by Gauri Shaji`}
          fill
          loading="eager"
          sizes="(min-width: 768px) 30vw, 72vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <span className="font-display text-2xl">{look.title}</span>
        <span className="text-sm text-champagne">{look.tag}</span>
      </div>
      <span className="sr-only">Look {index + 1} of {looks.length}</span>
    </button>
  );
}

export default function Looks() {
  const [open, setOpen] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const heading = (
    <div className="flex items-end justify-between gap-6 px-6 md:px-10">
      <h2 className="font-display text-5xl font-light md:text-7xl">The looks</h2>
      <p className="max-w-xs pb-2 text-sm text-ivory/60">
        {looks.length} looks across bridal, editorial, glam and hair. Tap any to see it full size.
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop: vertical scroll drives a sideways gallery */}
      <section
        id="looks"
        ref={section}
        className="relative hidden bg-espresso text-ivory md:block"
        style={{ height: reduce ? "auto" : `calc(100vh + ${distance}px)` }}
      >
        <div className={reduce ? "py-24" : "sticky top-0 flex h-screen flex-col justify-center gap-12 overflow-hidden"}>
          {heading}
          <motion.div
            ref={track}
            style={reduce ? undefined : { x }}
            className={`flex gap-8 px-10 ${reduce ? "overflow-x-auto no-scrollbar" : ""}`}
          >
            {looks.map((l, i) => <Card key={l.src} look={l} index={i} onOpen={() => setOpen(i)} />)}
          </motion.div>
          <div className="mx-10 h-px bg-ivory/15">
            <motion.div className="h-px bg-champagne" style={{ width: progress }} />
          </div>
        </div>
      </section>

      {/* Mobile: native swipe */}
      <section className="bg-espresso py-20 text-ivory md:hidden">
        {heading}
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6">
          {looks.map((l, i) => <Card key={l.src} look={l} index={i} onOpen={() => setOpen(i)} />)}
        </div>
      </section>

      <Lightbox items={looks} index={open} onChange={setOpen} />
    </>
  );
}
