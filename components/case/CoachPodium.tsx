import Image from "next/image";
import Reveal from "../Reveal";
import { coachpodium } from "@/lib/content";
import { ArrowUpRight } from "../icons";

export default function CoachPodium() {
  return (
    <section className="pb-20 pt-10 sm:pb-28">
      <div className="container-content space-y-16">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">CoachPodium</h1>
            <span className="chip">{coachpodium.category}</span>
          </div>
          <p className="prose-copy mt-4 max-w-2xl">{coachpodium.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span>
              <span className="text-white">Role:</span> {coachpodium.role}
            </span>
            <span>
              <span className="text-white">Involvement:</span> {coachpodium.involvement}
            </span>
            <span>
              <span className="text-white">Stack:</span> {coachpodium.technologies.join(", ")}
            </span>
          </div>
          <a
            href={coachpodium.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            Visit CoachPodium <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal>
          <Figure {...coachpodium.productImage} priority />
        </Reveal>

        {coachpodium.stories.map((story) => (
          <Reveal key={story.id}>
            <div className="grid gap-x-12 gap-y-5 border-t border-line pt-10 lg:grid-cols-[1fr_1.6fr]">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">{story.title}</h2>
              <div className="space-y-4">
                {story.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="prose-copy">
                    {paragraph}
                  </p>
                ))}
                {story.id === "email-verification" && (
                  <div className="max-w-md pt-4">
                    <Figure {...coachpodium.formImage} />
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="border-t border-line pt-10">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">{coachpodium.detailsHeadline}</h2>
            <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {coachpodium.details.map((detail) => (
                <div key={detail.title}>
                  <h3 className="text-base font-semibold text-white">{detail.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{detail.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type FigureProps = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  priority?: boolean;
};

function Figure({ src, width, height, alt, caption, priority = false }: FigureProps) {
  return (
    <figure>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        priority={priority}
        className="h-auto w-full rounded-card border border-line"
      />
      <figcaption className="mt-3 text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}
