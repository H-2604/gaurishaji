import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { site, whatsappLink } from "@/content";

const linkClass =
  "inline-flex items-center gap-3 text-ivory transition hover:text-champagne";

export default function Contact() {
  return (
    <footer id="contact" className="bg-espresso px-6 pb-10 pt-28 text-ivory md:px-10 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <h2 className="mt-4 font-display text-[15vw] font-light leading-[0.9] md:text-[9vw]">
          Work with Gauri
        </h2>

        <div className="mt-14 flex flex-col gap-5 text-lg md:flex-row md:items-center md:gap-12 md:text-xl">
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start rounded-full bg-champagne px-6 py-3 text-base text-espresso transition hover:bg-ivory">
            <FaWhatsapp className="h-5 w-5" aria-hidden />
            Message on WhatsApp
          </a>
          <a href={`mailto:${site.email}`} className={linkClass}>
            <FiMail className="h-5 w-5" aria-hidden />
            {site.email}
          </a>
          <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <FaInstagram className="h-5 w-5" aria-hidden />
            @{site.instagram}
          </a>
        </div>

        <p className="mt-28 border-t border-ivory/15 pt-6 text-sm text-ivory/50">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}