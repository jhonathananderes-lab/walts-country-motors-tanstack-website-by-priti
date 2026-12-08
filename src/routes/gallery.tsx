import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import GalleryPage, { metadata } from "@/pages/GalleryPage";

export const Route = createFileRoute("/gallery")({
  head: () => headMeta(metadata),
  component: GalleryPage,
});
