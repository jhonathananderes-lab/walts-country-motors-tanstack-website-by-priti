import { HeadContent, Scripts, createRootRoute } from "@tanstack/react-router";
import { RootLayout } from "@/layouts/RootLayout";
import NotFoundPage from "@/pages/NotFoundPage";
import { business } from "@/data/business";
import globalsCss from "@/styles/globals.css?url";
import fontsCss from "@/styles/fonts.css?url";

// Runs before paint: enables motion pre-states only when JS + motion are allowed.
const motionBootstrap = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('motion')}}catch(e){}})();`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { title: "Auto Repair & Used Cars in Colchester, CT | Walt's Country Motors" },
      {
        name: "description",
        content:
          "Walt's Country Motors offers auto repair, engine rebuilding, collision repair, vehicle maintenance and used car sales in Colchester, CT. Call (860) 537-1178.",
      },
      { name: "theme-color", content: "#0A0A0A" },
      { name: "color-scheme", content: "dark" },
      { name: "format-detection", content: "telephone=no" },
      {
        name: "keywords",
        content:
          "auto repair Colchester CT, engine rebuilding Colchester CT, collision repair Colchester CT, used cars Colchester CT, vehicle diagnostics Colchester CT, auto body estimates Colchester CT, Walt's Country Motors",
      },
      { property: "og:site_name", content: business.name },
      { property: "og:locale", content: "en_US" },
    ],
    links: [
      { rel: "stylesheet", href: fontsCss },
      { rel: "stylesheet", href: globalsCss },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "apple-touch-icon", href: "/icon.png" },
      {
        rel: "preload",
        href: "/fonts/manrope-latin-wght-normal.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/instrument-serif-latin-400-italic.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [{ children: motionBootstrap }],
  }),
  component: RootDocument,
  notFoundComponent: () => <NotFoundPage />,
});

function RootDocument() {
  return (
    <html lang="en-US">
      <head>
        <HeadContent />
      </head>
      <body className="bg-ink text-bone antialiased">
        <RootLayout />
        <Scripts />
      </body>
    </html>
  );
}
