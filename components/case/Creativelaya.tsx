import Reveal from "../Reveal";
import Figure from "../Figure";
import { creativelaya } from "@/lib/content";
import { ArrowUpRight } from "../icons";

export default function Creativelaya() {
  return (
    <section className="pb-20 pt-10 sm:pb-28">
      <div className="container-content space-y-20">
        {/* Header */}
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Creativelaya</h1>
            <span className="chip">{creativelaya.category}</span>
          </div>
          <p className="mt-3 text-sm font-medium text-accentSoft">{creativelaya.subtitle}</p>
          <p className="prose-copy mt-4 max-w-2xl">{creativelaya.shortDescription}</p>
          <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span>
              <span className="text-white">Role:</span> {creativelaya.role}
            </span>
            <span>
              <span className="text-white">Involvement:</span> {creativelaya.involvement}
            </span>
          </div>
        </Reveal>

        <Reveal>
          <Figure {...creativelaya.homepageImage} priority />
        </Reveal>

        {/* My role */}
        <Reveal>
          <div className="card">
            <h2 className="text-xl font-semibold text-white">{creativelaya.myRole.title}</h2>
            <p className="prose-copy mt-3 max-w-2xl">{creativelaya.myRole.intro}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {creativelaya.myRole.responsibilities.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-accentSoft">{creativelaya.myRole.distinction}</p>
          </div>
        </Reveal>

        {/* The story */}
        <Reveal>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            From developer to engineer who leads developers
          </h2>
          <p className="prose-copy mt-3 max-w-2xl">{creativelaya.story.narrative}</p>
        </Reveal>

        {/* Design + engineering collaboration */}
        <Reveal>
          <h2 className="text-xl font-semibold text-white">{creativelaya.collaboration.heading}</h2>
          <p className="prose-copy mt-3 max-w-2xl">{creativelaya.collaboration.blurb}</p>
          <div className="mt-6 rounded-2xl border border-line bg-panel/40 p-6">
            <div className="flex flex-wrap items-center gap-2">
              {creativelaya.collaboration.flow.map((step, i) => (
                <span key={step} className="flex items-center gap-2">
                  <span className="rounded-lg bg-surface px-3 py-1.5 text-sm text-white">{step}</span>
                  {i < creativelaya.collaboration.flow.length - 1 && (
                    <span className="text-muted" aria-hidden>
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Leading fresher engineers */}
        <Reveal>
          <div className="card border-accent/30">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              {creativelaya.leading.heading}
            </h2>
            <p className="prose-copy mt-3 max-w-2xl">{creativelaya.leading.blurb}</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {creativelaya.leading.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-accentSoft" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Lead from the front */}
        <Reveal>
          <h2 className="text-xl font-semibold text-white">{creativelaya.refinement.heading}</h2>
          <p className="prose-copy mt-3 max-w-2xl">{creativelaya.refinement.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {creativelaya.refinement.visual.map((item) => (
              <span key={item} className="chip border-accent/40 text-accentSoft">
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        {/* Real-world delivery */}
        <Reveal>
          <div className="card">
            <p className="prose-copy">{creativelaya.delivery.blurb}</p>
            <p className="mt-4 text-xs text-muted">{creativelaya.delivery.note}</p>
          </div>
        </Reveal>

        {/* What I learned */}
        <Reveal>
          <h2 className="text-xl font-semibold text-white">What this project taught me</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {creativelaya.lessons.map((lesson, i) => (
              <div key={lesson.index} className="card">
                <span className="font-mono text-sm text-accentSoft">{lesson.index}</span>
                <h3 className="mt-2 text-base font-semibold text-white">{lesson.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{lesson.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div>
            <a
              href={creativelaya.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Visit Creativelaya <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
