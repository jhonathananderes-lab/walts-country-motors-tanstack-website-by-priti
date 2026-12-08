import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import ServicesPage, { metadata } from "@/pages/ServicesPage";

export const Route = createFileRoute("/services/")({
  head: () => headMeta(metadata),
  component: ServicesPage,
});
