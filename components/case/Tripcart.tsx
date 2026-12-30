import Image from "next/image";
import Reveal from "../Reveal";
import { tripcart } from "@/lib/content";
import { ArrowUpRight } from "../icons";

export default function Tripcart() {
  return (
    <section className="pb-20 pt-10 sm:pb-28">
      <div className="container-content space-y-20">
        {/* Header */}
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Tripcart</h1>
            <span className="chip">{tripcart.category}</span>
          </div>
          <p className="prose-copy mt-4 max-w-2xl">{tripcart.productBlurb}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span>
              <span className="text-white">Role:</span> {tripcart.role}
            </span>
            <span>
              <span className="text-white">Involvement:</span> {tripcart.involvement}
            </span>
            <span>
              <span className="text-white">Stack:</span> {tripcart.technologies.join(", ")}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={tripcart.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit Tripcart <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-sm text-muted">
              <span className="font-semibold text-accentSoft">{tripcart.outcomeStat.value}</span>
              <span className="block text-xs">{tripcart.outcomeStat.note}</span>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <Figure {...tripcart.image} priority />
        </Reveal>

        {/* Stories */}
        {tripcart.stories.map((story) => (
          <Reveal key={story.title}>
            <div className="grid gap-x-12 gap-y-5 border-t border-line pt-10 lg:grid-cols-[1fr_1.6fr]">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">{story.title}</h2>
              <div>
                <div className="space-y-4">
                  {story.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="prose-copy">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {story.options && (
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {story.options.map((option) => (
                      <div key={option.title} className="card">
                        <h3 className="text-base font-semibold text-white">{option.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{option.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                {story.tags && (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-muted">Events include</span>
                    {story.tags.map((tag) => (
                      <span key={tag} className="chip font-mono text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {story.images && (
                  <div className="mt-8 space-y-6">
                    {story.images.map((image) => (
                      <Figure key={image.src} {...image} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}

        {/* Payments */}
        <Reveal>
          <div className="card border-accent/30">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">{tripcart.paymentsHeadline}</h2>
            <p className="prose-copy mt-3 max-w-2xl">{tripcart.paymentsBlurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tripcart.paymentGateways.map((gateway) => (
                <span key={gateway} className="chip">
                  {gateway}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Other owned features */}
        <Reveal>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">{tripcart.featuresHeadline}</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {tripcart.features.map((feature) => (
              <div key={feature.title}>
                <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.body}</p>
              </div>
            ))}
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
