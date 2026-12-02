import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/features/portfolio/data/projects.data";
import { ProjectDetailTemplate } from "@/features/portfolio/components/ProjectDetailTemplate";
import { constructMetadata } from "@/lib/seo";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return constructMetadata({ title: "Project Not Found" });

  return constructMetadata({
    title: `${project.title} — Case Study`,
    description: project.summary,
    image: project.heroImage,
  });
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const currentIndex = PROJECTS.findIndex((p) => p.slug === params.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : undefined;

  return (
    <ProjectDetailTemplate
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
