import { Globe } from "@/landing/components/Globe";
import { Header } from "@/landing/components/Header";
import { Hero } from "@/landing/sections/Hero";
import { Strip } from "@/landing/sections/Strip";
import { About } from "@/landing/sections/About";
import { Silver } from "@/landing/sections/Silver";
import { Projects } from "@/landing/sections/Projects";
import { Services } from "@/landing/sections/Services";
import { Film } from "@/landing/sections/Film";
import { Player } from "@/landing/components/Player";
import { Phone } from "@/landing/sections/Phone";
import { Footer } from "@/landing/components/Footer";
import { BASE } from "@/shared/asset";
import { exampleTestimonials, faq } from "@/landing/content/site";

export default function Page() {
  // Depoimentos de exemplo: só no desenvolvimento e na prévia do GitHub Pages, nunca no domínio final.
  const showExamples = process.env.NODE_ENV === "development" || BASE !== "";
  return (
    <>
      <Globe />
      <Header />
      <Player />
      <main>
        <Hero />
        <Strip />
        <About />
        <Silver />
        <Projects />
        <Services />
        <Film />
        <Phone />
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
        <section className="faq wrap" id="faq">
          <h2>Antes de fechar</h2>
          <div>
            {faq.map(({ q, a }) => (
              <details key={q} name="faq">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
