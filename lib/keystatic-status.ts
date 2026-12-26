import { usesGitHub } from "@/keystatic.config";

/**
 * Keystatic lanza un error al cargar si faltan sus claves en producción. Con
 * esta comprobación el sitio se publica igual y solo el panel queda inactivo.
 */
export const isKeystaticReady =
  process.env.NODE_ENV === "development" ||
  !usesGitHub ||
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET &&
      process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG,
  );
