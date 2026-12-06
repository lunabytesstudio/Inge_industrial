import { Header } from "@/components/Header";
import { LoginCard } from "@/components/LoginCard";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="landing">
        <section className="hero" id="inicio">
          <div className="hero__shade" />
          <div className="container hero__inner">
            <div className="hero__copy">
              <h1>
                INGENIERÍA A <span>TU ALCANCE</span>
              </h1>
              <p>
                Servicios de ingeniería y mantenimiento industrial.
                <br />
                Impulsamos tu producción con soluciones innovadoras y eficaces.
              </p>
            </div>
            <LoginCard />
          </div>
        </section>
      </main>
    </>
  );
}
