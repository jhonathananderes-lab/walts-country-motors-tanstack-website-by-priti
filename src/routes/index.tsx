import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import HomePage from "@/pages/HomePage";
import { homeMetadata } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => headMeta(homeMetadata),
  component: HomePage,
});
