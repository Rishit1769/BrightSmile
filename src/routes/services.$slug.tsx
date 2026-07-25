import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServiceDetailLayout } from "@/components/services/ServiceDetailLayout";
import { getService } from "@/content/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const s = loaderData.service;
    const title = `${s.title} in Austin — BrightSmile Dental`;
    return {
      meta: [
        { title },
        { name: "description", content: s.short },
        { property: "og:title", content: title },
        { property: "og:description", content: s.short },
        { property: "og:url", content: `/services/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/services/${params.slug}` }],
    };
  },
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service } = Route.useLoaderData();
  return <ServiceDetailLayout service={service} />;
}
