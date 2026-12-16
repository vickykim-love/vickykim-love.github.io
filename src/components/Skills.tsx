import { AwardIcon, GraduationCapIcon, LanguagesIcon } from "lucide-react"
import { SectionHeading } from "@/components/primitives"
import { useLang } from "@/i18n/LanguageProvider"

export function Skills() {
  const { t } = useLang()
  const s = t.skills
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-panel py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading label={s.label} id="skills-title" />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {s.groups.map((g) => (
            <div key={g.name} className="bg-white p-6 sm:p-8">
              <h3 className="text-[17px] font-extrabold tracking-[-0.015em] text-ink">{g.name}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3 py-1.5 text-[13px] font-medium text-body">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_0.9fr] lg:gap-12">
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-ink">
              <GraduationCapIcon className="size-4 text-brand" /> {s.educationLabel}
            </h3>
            <ul className="grid gap-5">
              {s.education.map((e) => (
                <li key={e.school} className="border-l-2 border-ink pl-4">
                  <p className="font-bold text-ink">{e.school}</p>
                  <p className="text-sm text-body">{e.degree}</p>
                  <p className="mt-0.5 text-xs text-subtle">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-ink">
              <AwardIcon className="size-4 text-brand" /> {s.certsLabel}
            </h3>
            <ul className="grid gap-2.5">
              {s.certs.map((c) => (
                <li key={c} className="flex items-start gap-3 text-[15px] leading-[1.6] text-body">
                  <span aria-hidden className="mt-[10px] size-1 shrink-0 rounded-full bg-brand" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="mb-5 flex items-center gap-2 text-sm font-bold text-ink">
              <LanguagesIcon className="size-4 text-brand" /> {s.languagesLabel}
            </h3>
            <dl className="grid gap-3">
              {s.languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3 text-[15px]">
                  <dt className="font-bold text-ink">{l.name}</dt>
                  <dd className="text-body">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
