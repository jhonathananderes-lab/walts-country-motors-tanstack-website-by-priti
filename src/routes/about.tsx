import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import AboutPage, { metadata } from "@/pages/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => headMeta(metadata),
  component: AboutPage,
});
