import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Evita que Turbopack tome otro lockfile (p. ej. en el home del usuario) y falle al resolver módulos. */
const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
};

export default nextConfig;
