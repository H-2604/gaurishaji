import { experience, site } from "@/content";

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="font-display text-5xl font-light md:text-6xl">Experience</h2>
          <a href={site.cv} download className="mt-8 inline-block rounded-full bg-espresso px-7 py-3 text-sm text-ivory transition hover:bg-cocoa">
            Download CV
          </a>
        </div>
        <ul className="md:col-span-8">
          {experience.map((e) => (
            <li key={e.role + e.when} className="grid gap-1 border-t border-espresso/15 py-6 md:grid-cols-[10rem_1fr] md:gap-8">
              <span className="text-mink">{e.when}</span>
              <div>
                <h3 className="font-display text-2xl">{e.role}</h3>
                <p className="mt-1 text-mink">{e.where}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
