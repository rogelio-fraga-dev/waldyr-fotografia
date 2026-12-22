import { Globe } from "@/landing/components/Globe";
import { Header } from "@/landing/components/Header";
import { Hero } from "@/landing/sections/Hero";
import { Strip } from "@/landing/sections/Strip";
import { About } from "@/landing/sections/About";
import { Silver } from "@/landing/sections/Silver";
import { Projects } from "@/landing/sections/Projects";
import { Services } from "@/landing/sections/Services";
import { Film } from "@/landing/sections/Film";
import { System } from "@/landing/sections/System";
import { Faq } from "@/landing/sections/Faq";
import { Footer } from "@/landing/components/Footer";
import { PREVIEW } from "@/shared/asset";
import { exampleTestimonials } from "@/landing/content/site";

export default function Page() {
  // Depoimentos de exemplo: só no desenvolvimento e enquanto o site for prévia.
  const showExamples = process.env.NODE_ENV === "development" || PREVIEW;
  return (
    <>
      <Globe />
      <Header />
      <main>
        <Hero />
        <Strip />
        <About />
        <Silver />
        <Projects />
        <Services />
        <Film />
        <System />
        {showExamples && (
          <section className="said wrap" aria-label="Depoimentos de exemplo">
            <h2>Quem já colou</h2>
            {exampleTestimonials.map((text) => (
              <blockquote key={text}>
                <b>EXEMPLO</b>
                <p>{text}</p>
              </blockquote>
            ))}
          </section>
        )}
        <Faq />
      </main>
      <Footer />
    </>
  );
}
