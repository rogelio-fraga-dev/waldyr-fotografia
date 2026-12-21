import { Globe } from "@/components/Globe";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Strip } from "@/components/Strip";
import { Silver } from "@/components/Silver";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Film } from "@/components/Film";
import { Player } from "@/components/Player";
import { Phone } from "@/components/Phone";
import { Footer } from "@/components/Footer";
import { exampleTestimonials, faq } from "@/content/site";

export default function Page() {
  // Depoimentos fictícios nunca vão para o site publicado.
  const showExamples = process.env.NODE_ENV === "development";
  return (
    <>
      <Globe />
      <Header />
      <Player />
      <main>
        <Hero />
        <Strip />
        <Silver />
        <Projects />
        <Services />
        <Film />
        <Phone />
        {showExamples && (
          <section className="said wrap" aria-label="Depoimentos de exemplo">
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
