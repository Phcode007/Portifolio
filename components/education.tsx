import { Reveal } from "@/components/reveal"
import { SectionTitle } from "@/components/section-title"
import { education } from "@/lib/data"

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-24 md:px-8">
      <SectionTitle>Formação</SectionTitle>

      <ul className="mt-12 flex flex-col gap-6">
        {education.map((item, index) => (
          <Reveal as="li" key={item.title} delay={index * 120}>
            <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6 shadow-lg shadow-black/40">
              <span className="font-mono text-sm font-bold text-primary">{item.date}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm font-semibold text-foreground/80">{item.institution}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
