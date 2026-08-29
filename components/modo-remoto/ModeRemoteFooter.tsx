import Image from "next/image";
import Link from "next/link";
import ModeRemoteFooterContactLinks from "@/components/modo-remoto/ModeRemoteFooterContactLinks";
import { MODE_REMOTE_FOOTER } from "@/data/modeRemoteContent";

const LOGO_SRC = "/mode-remoto/images/logo-modo-remoto.png";

export default function ModeRemoteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-mr-soft-black/10 bg-mr-soft-black text-mr-warm-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <Link
              href="/"
              className="inline-flex rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue focus-visible:ring-offset-2 focus-visible:ring-offset-mr-soft-black"
              aria-label="Modo Remoto — inicio"
            >
              <Image
                src={LOGO_SRC}
                alt="Modo Remoto"
                width={186}
                height={22}
                className="h-7 w-auto brightness-0 invert sm:h-8"
              />
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-mr-warm-white/70">
              {MODE_REMOTE_FOOTER.description}
            </p>
          </div>

          <nav aria-label="Enlaces de la landing">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-warm-white/45">
              Navegación
            </p>
            <ul className="mt-4 space-y-2.5">
              {MODE_REMOTE_FOOTER.internalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mr-warm-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mr-warm-white/45">
              Contacto
            </p>
            <ModeRemoteFooterContactLinks />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-sm text-mr-warm-white/45">
            © {currentYear} Modo Remoto. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
