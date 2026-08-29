import CoursePillars from "@/components/modo-remoto/CoursePillars";
import { MR_CONTAINER, MR_SECTION_ANCHOR } from "@/components/modo-remoto/designTokens";

export default function HowItWorksSection() {
  return (
    // La sección narrativa anterior hace de introducción: acá los pilares
    // entran directamente, con el kicker como único encabezado.
    // FRAME 0 (“¿Quién te enseña…?”) vive al inicio de #nosotros.
    <section
      id="como-funciona"
      className={`relative overflow-hidden bg-mr-warm-white ${MR_SECTION_ANCHOR} pb-20 pt-10 sm:pb-24 sm:pt-12 lg:pb-28 lg:pt-14`}
      aria-label="Los tres pilares de Modo Remoto"
    >
      <div className={`relative ${MR_CONTAINER}`}>
        <CoursePillars />
      </div>
    </section>
  );
}
