import { createFileRoute } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import BookingPage, { metadata } from "@/pages/BookingPage";

export const Route = createFileRoute("/booking")({
  head: () => headMeta(metadata),
  component: BookingPage,
});
