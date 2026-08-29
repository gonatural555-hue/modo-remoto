"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUrl } from "@/data/modeRemoteContent";

type ModeRemoteWhatsAppLinkProps = {
  location: string;
  className?: string;
  children: ReactNode;
};

export default function ModeRemoteWhatsAppLink({
  location,
  className,
  children,
}: ModeRemoteWhatsAppLinkProps) {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackEvent("mode_remote_whatsapp_click", {
          cta_location: location,
          page_path: "/",
        })
      }
    >
      {children}
    </a>
  );
}
