import Reveal from "../Reveal";
import Figure from "../Figure";
import { paylexer } from "@/lib/content";
import { ArrowUpRight } from "../icons";

export default function PayLexer() {
  return (
    <section className="pb-20 pt-10 sm:pb-28">
      <div className="container-content space-y-16">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">PayLexer</h1>
            <span className="chip">{paylexer.category}</span>
          </div>
          <p className="prose-copy mt-4 max-w-2xl">{paylexer.blurb}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span>
              <span className="text-white">Role:</span> {paylexer.role}
            </span>
            <span>
              <span className="text-white">Involvement:</span> {paylexer.involvement}
            </span>
            <span>
              <span className="text-white">Stack:</span> {paylexer.technologies.join(", ")}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={paylexer.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit PayLexer <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-sm text-muted">
              <span className="font-semibold text-accentSoft">{paylexer.stat.value}</span>
              <span className="block text-xs">{paylexer.stat.note}</span>
            </p>
          </div>
        </Reveal>

        <Reveal>
          <Figure {...paylexer.productImage} priority framed={false} />
        </Reveal>

        <Reveal>
          <div className="card border-accent/30">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">{paylexer.gatewaysHeadline}</h2>
            <p className="prose-copy mt-3 max-w-2xl">{paylexer.gatewaysBlurb}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {paylexer.gateways.map((gateway) => (
                <span key={gateway} className="chip">
                  {gateway}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <Figure {...paylexer.configureImage} />
        </Reveal>

        <Reveal>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">{paylexer.detailsHeadline}</h2>
          <p className="prose-copy mt-3 max-w-2xl">{paylexer.detailsBlurb}</p>
          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {paylexer.details.map((detail) => (
              <div key={detail.title}>
                <h3 className="text-base font-semibold text-white">{detail.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{detail.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Figure {...paylexer.listingImage} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
