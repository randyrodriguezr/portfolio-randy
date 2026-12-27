import { primaryButton, secondaryButton, textLink } from "../ui/button-styles";

const WHATSAPP =
  "https://wa.me/593969324161?text=Hola%20Randy,%20vi%20tu%20portafolio%20y%20quisiera%20contactarte.";

export default function Footer() {
  return (
    <footer id="contacto" className="px-5 py-14 md:px-10 lg:px-16 lg:pb-14 lg:pt-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
        <h2 className="text-3xl font-semibold leading-tight tracking-tight lg:text-[42px]">
          ¿Tienes un proyecto en mente? Escríbeme.
        </h2>

        <div className="flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={primaryButton}>
            Escribir por WhatsApp
          </a>
          <a href="mailto:randy.rodriguez.ec@gmail.com" className={secondaryButton}>
            Enviar un correo
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-7 border-t border-line pt-4 text-base text-muted lg:mt-10">
          <span>© {new Date().getFullYear()} Randy Jimmy Rodríguez</span>
          <span className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/randyrodriguezec/"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/randyrodriguezr"
              target="_blank"
              rel="noopener noreferrer"
              className={textLink}
            >
              GitHub
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
