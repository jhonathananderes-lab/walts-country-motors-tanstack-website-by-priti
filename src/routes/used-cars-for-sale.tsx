import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import UsedCarsPage, { metadata } from "@/pages/UsedCarsPage";

export const Route = createFileRoute("/used-cars-for-sale")({
  head: () => headMeta(metadata),
  component: UsedCarsPage,
});
