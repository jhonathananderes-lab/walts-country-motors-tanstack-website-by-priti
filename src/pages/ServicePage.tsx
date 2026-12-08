import { ServiceDetail } from "@/components/sections/ServiceDetail";

export function ServicePage({ slug }: { slug: string }) {
  return <ServiceDetail slug={slug} />;
}
