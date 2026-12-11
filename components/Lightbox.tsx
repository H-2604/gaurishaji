"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";

type Item = { src: string; title: string; tag: string };

export default function Lightbox({
  items, index, onChange,
}: { items: readonly Item[]; index: number | null; onChange: (i: number | null) => void }) {
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") onChange(((index ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") onChange(((index ?? 0) - 1 + items.length) % items.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [isOpen, index, items.length, onChange]);

  const item = isOpen ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/95 text-ivory"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
          data-lenis-prevent
        >
          <button className="absolute right-5 top-4 p-2 text-4xl font-light" aria-label="Close" onClick={() => onChange(null)}>×</button>
          <button
            className="absolute left-2 p-4 text-4xl font-light md:left-6" aria-label="Previous look"
            onClick={(e) => { e.stopPropagation(); onChange((index! - 1 + items.length) % items.length); }}
          >‹</button>

          <motion.figure
            key={item.src}
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[78vh] w-[86vw] max-w-[720px]">
              <Image src={item.src} alt={item.title} fill sizes="86vw" className="object-contain" />
            </div>
            <figcaption className="flex gap-4">
              <span className="font-display text-xl">{item.title}</span>
              <span className="text-champagne">{item.tag}</span>
            </figcaption>
          </motion.figure>

          <button
            className="absolute right-2 p-4 text-4xl font-light md:right-6" aria-label="Next look"
            onClick={(e) => { e.stopPropagation(); onChange((index! + 1) % items.length); }}
          >›</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
