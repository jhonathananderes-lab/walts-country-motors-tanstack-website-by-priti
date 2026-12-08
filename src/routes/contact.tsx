import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import ContactPage, { metadata } from "@/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => headMeta(metadata),
  component: ContactPage,
});
