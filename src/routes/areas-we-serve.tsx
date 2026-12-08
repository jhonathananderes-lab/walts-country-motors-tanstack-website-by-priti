import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import AreasWeServePage, { metadata } from "@/pages/AreasWeServePage";

export const Route = createFileRoute("/areas-we-serve")({
  head: () => headMeta(metadata),
  component: AreasWeServePage,
});
