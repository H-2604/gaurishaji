import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Looks from "@/components/Looks";
import BehindTheChair from "@/components/BehindTheChair";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Looks />
        <BehindTheChair />
        <About />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
