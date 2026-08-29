import { permanentRedirect } from "next/navigation";

/** Compatibilidad: la landing vive en `/`. */
export default function ModoRemotoRedirectPage() {
  permanentRedirect("/");
}
