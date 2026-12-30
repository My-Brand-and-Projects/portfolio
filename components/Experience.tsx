import Reveal from "./Reveal";
import { education, experience } from "@/lib/content";

export default function Experience() {
  return (
    <section className="scroll-mt-20 py-20 sm:py-28">
      <div className="container-content">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-heading mt-3">Where I work and study.</h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="card mt-10 border-l-2 border-l-accent">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-white">{experience.company}</h3>
                <p className="mt-1 font-mono text-sm text-muted">{experience.period}</p>
              </div>
              <span className="chip">{experience.role}</span>
            </div>
            <p className="prose-copy mt-4 max-w-2xl">{experience.description}</p>
            <p className="mt-4 text-xs text-muted">{experience.note}</p>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="card mt-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-xl font-semibold text-white">{education.school}</h3>
                <p className="mt-1 font-mono text-sm text-muted">{education.period}</p>
              </div>
              <span className="chip">{education.degree}</span>
            </div>
            <p className="mt-4 text-sm text-muted">{education.note}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
