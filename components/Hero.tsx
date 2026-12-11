"use client";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site, heroImage } from "@/content";

const ease = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay }: { text: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em]" aria-hidden>
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease, delay: delay + i * 0.05 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const [first, last] = site.name.split(" ");

  return (
    <section
      id="top"
      ref={ref}
      className="relative grid min-h-svh place-items-center overflow-hidden bg-espresso px-6 pb-16 pt-28 text-ivory"
    >
      <h1 className="sr-only">{site.name}, {site.role}</h1>

      <div className="relative w-full max-w-6xl">
        {/* Photo, revealed like a curtain lifting */}
        <motion.div
          className="relative mx-auto aspect-[4/5] w-[68vw] max-w-[440px] overflow-hidden md:w-[34vw]"
          initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.4, ease, delay: 0.5 }}
        >
          <motion.div className="absolute inset-0" style={reduce ? undefined : { y: imgY, scale: imgScale }}>
            <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(min-width: 768px) 34vw, 68vw" className="object-cover" />
          </motion.div>
        </motion.div>

        {/* Name overlapping the photo */}
        <p
          className="pointer-events-none absolute left-0 top-[6%] font-display text-[22vw] font-light leading-[0.8] tracking-[-0.03em] md:left-[2%] md:text-[13vw]"
          aria-hidden
        >
          <Letters text={first} delay={1.1} />
        </p>
        <p
          className="pointer-events-none absolute bottom-[4%] right-0 font-display text-[22vw] font-light italic leading-[0.8] tracking-[-0.03em] md:right-[2%] md:text-[13vw]"
          aria-hidden
        >
          <Letters text={last} delay={1.35} />
        </p>
      </div>

      <motion.div
        className="mt-10 flex w-full max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-end"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <div>
          <p className="font-display text-2xl italic text-champagne">{site.role}, {site.location}</p>
          <p className="mt-2 max-w-md text-ivory/70">{site.intro}</p>
        </div>
        <a href="#looks" className="rounded-full border border-ivory/40 px-7 py-3 text-sm transition hover:bg-ivory hover:text-espresso">
          See her work
        </a>
      </motion.div>
    </section>
  );
}
