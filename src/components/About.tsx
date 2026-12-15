import { RichText, SectionHeading } from "@/components/primitives"
import { useLang } from "@/i18n/LanguageProvider"

export function About() {
  const { t } = useLang()
  const a = t.about
  return (
    <section id="about" aria-labelledby="about-title" className="bg-panel py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading label={a.label} id="about-title" />
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="text-lg font-medium text-subtle">{a.greeting}</p>
            <h3 className="display mt-1 text-[clamp(30px,4vw,44px)] leading-tight font-black text-brand">{a.name}</h3>
            <div className="mt-6 max-w-[56ch] space-y-5 text-[16px] leading-[1.78] text-body">
              {a.paragraphs.map((p, i) => (
                <p key={i}>
                  <RichText text={p} />
                </p>
              ))}
            </div>
          </div>

          <div className="lg:pt-12">
            <div className="overflow-hidden rounded-2xl border border-line">
              <h3 className="bg-ink px-6 py-4 text-sm font-bold text-white">{a.factsLabel}</h3>
              <dl className="divide-y divide-line bg-white">
                {a.facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-4 px-6 py-4 text-[15px] sm:grid-cols-[9rem_1fr]">
                    <dt className="text-subtle">{f.label}</dt>
                    <dd className="font-semibold text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
