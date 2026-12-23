import FadeIn from "../FadeIn";
import ScrubText from "./ScrubText";

export default function NuevoWhy() {
  return (
    <section
      id="por-que"
      className="relative bg-[linear-gradient(180deg,#020207_0%,#1b1650_55%,#4c3aa8_100%)] px-5 pb-10 pt-28 text-white sm:px-8 lg:pt-40"
    >
      <h2 className="nv-title max-w-[18ch] text-[clamp(2.25rem,6.5vw,5.5rem)] uppercase">
        <ScrubText text="Diseñamos lo que tu mercado percibe" />
      </h2>

      <FadeIn className="mt-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <p className="text-xs font-normal uppercase tracking-[0.18em]">Por qué importa</p>
          <div>
            <p className="max-w-xl text-xl leading-relaxed sm:text-2xl">
              Clientes, socios y futuros colaboradores juzgan tu marca, tu sitio y tus redes en segundos. Esa primera
              impresión decide si te escriben. Es un problema de diseño, y es el que resolvemos.
            </p>
            <div className="mt-10 flex max-w-[16rem] flex-col gap-6">
              <a href="#metodo" className="nv-link">
                <span>Cómo trabajamos</span>
                <span aria-hidden>→</span>
              </a>
              <a href="#formas" className="nv-link">
                <span>Formas de empezar</span>
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
