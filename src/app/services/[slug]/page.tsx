import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES } from "@/features/services/data/services.data";
import { ServiceDetailTemplate } from "@/features/services/components/ServiceDetailTemplate";
import { constructMetadata } from "@/lib/seo";

interface ServicePageProps {
  params: {
    slug: string;
  };
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return constructMetadata({ title: "Service Not Found" });

  return constructMetadata({
    title: `${service.title} Service Details`,
    description: service.shortDesc,
  });
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailTemplate service={service} />;
}
