"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import { modeRemoteConfig } from "@/data/modeRemoteContent";

type ModeRemoteCheckoutLinkProps = {
  location: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

export default function ModeRemoteCheckoutLink({
  location,
  className,
  children,
  ariaLabel,
}: ModeRemoteCheckoutLinkProps) {
  const handleClick = () => {
    trackEvent("mode_remote_begin_checkout", {
      cta_location: location,
      currency: modeRemoteConfig.currency,
      value: modeRemoteConfig.currentPrice,
      page_path: "/",
    });

    if (location === "header") {
      trackEvent("mode_remote_header_cta_click", {
        cta_location: location,
        page_path: "/",
      });
    }

    if (location === "final_cta") {
      trackEvent("mode_remote_final_cta_click", {
        cta_location: location,
        page_path: "/",
      });
    }
  };

  return (
    <a
      href={modeRemoteConfig.checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
