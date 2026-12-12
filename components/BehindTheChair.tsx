"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { working } from "@/content";

/* Plays only while on screen, so clips don't drain data or battery */
function Clip({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={alt}
      className="absolute inset-0 h-full w-full object-cover" />
  );
}

const layout = [
  "md:col-span-5 md:row-span-2 aspect-[4/5] md:aspect-auto",
  "md:col-span-4 aspect-[4/5]",
  "md:col-span-3 aspect-[3/4] md:mt-24",
  "md:col-span-7 aspect-[16/10]",
];

export default function BehindTheChair() {
  return (
    <section id="behind" className="px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 grid gap-6 md:grid-cols-12">
          <h2 className="font-display text-5xl font-light md:col-span-7 md:text-7xl">Behind the chair</h2>
          <p className="max-w-sm self-end text-mink md:col-span-5">
            Skin prep, blending, hairstyling and the final touches.
            <br />
            A look at how she works.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {working.map((w, i) => (
            <div key={w.src} className={`relative overflow-hidden bg-linen ${layout[i % layout.length]}`}>
              {w.type === "video"
                ? <Clip src={w.src} poster={w.poster} alt={w.alt} />
                : <Image src={w.src} alt={w.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
