import { makeRouteHandler } from "@keystatic/next/route-handler";

import keystaticConfig from "@/keystatic.config";
import { isKeystaticReady } from "@/lib/keystatic-status";

const notReady = () => new Response("El panel no está configurado.", { status: 503 });

export const { GET, POST } = isKeystaticReady
  ? makeRouteHandler({ config: keystaticConfig })
  : { GET: notReady, POST: notReady };
