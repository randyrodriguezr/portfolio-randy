import type { Metadata } from "next";

import { isKeystaticReady } from "@/lib/keystatic-status";

import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  title: "Panel | Randy Rodríguez",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  return (
    <html lang="es">
      <body>
        {isKeystaticReady ? (
          <KeystaticApp />
        ) : (
          <p style={{ fontFamily: "sans-serif", padding: 32 }}>
            El panel todavía no está configurado. Faltan sus claves en Netlify.
          </p>
        )}
      </body>
    </html>
  );
}
