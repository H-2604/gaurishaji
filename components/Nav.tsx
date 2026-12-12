const links = [
  { href: "#looks", label: "Looks" },
  { href: "#behind", label: "Behind the chair" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 text-white mix-blend-difference md:px-10">
      <a href="#top" className="font-display text-2xl tracking-wide">GS</a>
      <nav aria-label="Main" className="flex items-center gap-5 text-sm md:gap-8">
        {links.map((l) => (
          <a key={l.href} href={l.href} className={`hover:opacity-60 ${l.href === "#behind" ? "hidden sm:inline" : ""}`}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}