import { createFileRoute, notFound } from "@tanstack/react-router";
import { headMeta } from "@/components/seo/Meta";
import { services } from "@/data/services";
import { serviceMetadata } from "@/lib/seo";
import { ServicePage } from "@/pages/ServicePage";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => headMeta(serviceMetadata(params.slug)),
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useParams();
  if (!services.some((service) => service.slug === slug)) {
    throw notFound();
  }
  return <ServicePage slug={slug} />;
}
