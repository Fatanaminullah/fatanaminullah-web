import Header from "@/components/header";
import Hero from "@/components/hero";
import Work from "@/components/work";
import Services from "@/components/services";
import Experience from "@/components/experience";
import Contact from "@/components/contact";
import Motion from "@/components/motion";

export default function Home() {
  return (
    <>
      <a href="#work" className="skip">
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Experience />
      </main>
      <Contact />
      <Motion />
    </>
  );
}
