"use client";

import ModeRemoteCheckoutLink from "@/components/modo-remoto/ModeRemoteCheckoutLink";
import ModeRemoteWhatsAppLink from "@/components/modo-remoto/ModeRemoteWhatsAppLink";
import { modeRemoteConfig } from "@/data/modeRemoteContent";

const linkClass =
  "text-sm text-mr-warm-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mr-sky-blue";

export default function ModeRemoteFooterContactLinks() {
  return (
    <ul className="mt-4 space-y-2.5">
      <li>
        <ModeRemoteWhatsAppLink location="footer" className={linkClass}>
          WhatsApp
        </ModeRemoteWhatsAppLink>
      </li>
      {modeRemoteConfig.samuelInstagramUrl ? (
        <li>
          <a
            href={modeRemoteConfig.samuelInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram — Samuel
          </a>
        </li>
      ) : null}
      {modeRemoteConfig.aguasantaInstagramUrl ? (
        <li>
          <a
            href={modeRemoteConfig.aguasantaInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Instagram — Aguasanta
          </a>
        </li>
      ) : null}
      <li>
        <ModeRemoteCheckoutLink location="footer" className={linkClass}>
          Acceder al curso
        </ModeRemoteCheckoutLink>
      </li>
    </ul>
  );
}
