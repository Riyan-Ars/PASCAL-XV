import { defaultCache } from "@serwist/next/worker";
import { NetworkOnly, type PrecacheEntry, type SerwistGlobalConfig, Serwist } from "serwist";

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    {
      matcher({ url }) {
        return (
          url.pathname.startsWith("/docs/") ||
          url.pathname.startsWith("/api/dokumen/") ||
          url.pathname.startsWith("/audio/") ||
          url.pathname.endsWith(".pdf") ||
          url.pathname.endsWith(".mp3")
        );
      },
      handler: new NetworkOnly(),
    },
    ...defaultCache,
  ],
  fallbacks: {
    entries: [
      {
        url: "/~offline",
        matcher({ request }) {
          const { pathname } = new URL(request.url);
          if (
            pathname.startsWith("/api/") ||
            pathname.startsWith("/docs/") ||
            pathname.endsWith(".pdf")
          ) {
            return false;
          }
          return request.destination === "document";
        },
      },
    ],
  },
});

serwist.addEventListeners();
