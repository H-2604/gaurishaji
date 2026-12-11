import { site } from "@/content";

export default function Contact() {
  return (
    <footer id="contact" className="bg-espresso px-6 pb-10 pt-28 text-ivory md:px-10 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="text-champagne">Open to salon, studio and freelance roles</p>
        <h2 className="mt-4 font-display text-[15vw] font-light leading-[0.9] md:text-[9vw]">
          Work with Gauri
        </h2>
        <div className="mt-14 flex flex-col gap-4 font-display text-3xl md:flex-row md:gap-16 md:text-4xl">
          <a href={`mailto:${site.email}`} className="underline decoration-champagne/50 underline-offset-8 hover:text-champagne">
            {site.email}
          </a>
          <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer"
            className="underline decoration-champagne/50 underline-offset-8 hover:text-champagne">
            Instagram @{site.instagram}
          </a>
        </div>
        <p className="mt-28 border-t border-ivory/15 pt-6 text-sm text-ivory/50">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
