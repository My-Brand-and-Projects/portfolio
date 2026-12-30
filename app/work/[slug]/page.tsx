import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import CursorGlow from "@/components/CursorGlow";
import Footer from "@/components/Footer";
import Tripcart from "@/components/case/Tripcart";
import PayLexer from "@/components/case/PayLexer";
import CoachPodium from "@/components/case/CoachPodium";
import Creativelaya from "@/components/case/Creativelaya";
import Toastmasters from "@/components/case/Toastmasters";
import { profile, projects, seo } from "@/lib/content";

const caseStudies: Record<string, ComponentType> = {
  tripcart: Tripcart,
  paylexer: PayLexer,
  coachpodium: CoachPodium,
  creativelaya: Creativelaya,
  toastmasters: Toastmasters,
};

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = projects.find((p) => p.id === params.slug);
  if (!project) return {};
  const title = `${project.name} case study — ${profile.name}`;
  const url = `/work/${project.id}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      siteName: profile.name,
      type: "article",
      images: [{ url: seo.ogImage, width: 1200, height: 630, alt: profile.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.summary,
      images: [seo.ogImage],
    },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const index = projects.findIndex((p) => p.id === params.slug);
  const CaseStudy = caseStudies[params.slug];
  if (index === -1 || !CaseStudy) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <Nav />
      <CursorGlow />
      <main className="pt-24 sm:pt-28">
        <div className="container-content">
          <a href="/#work" className="link-accent text-sm font-medium">
            ← All work
          </a>
        </div>
        <CaseStudy />
        <nav aria-label="Next case study" className="border-t border-line">
          <Link
            href={`/work/${next.id}`}
            className="container-content group flex items-center justify-between gap-6 py-12"
          >
            <span>
              <span className="block text-sm text-muted">Next case study</span>
              <span className="mt-1 block text-2xl font-semibold text-white transition-colors group-hover:text-accentSoft">
                {next.name}
              </span>
            </span>
            <span className="text-2xl text-accentSoft" aria-hidden>
              →
            </span>
          </Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
