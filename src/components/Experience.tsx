import { RichText, SectionHeading } from "@/components/primitives"
import { useLang } from "@/i18n/LanguageProvider"
import { cn } from "@/lib/utils"

export function Experience() {
  const { t } = useLang()
  const e = t.experience
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading label={e.label} id="experience-title" />
        <ol className="relative">
          {/* rail */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[calc(12rem+7px)]" />
          {e.items.map((item) => (
            <li key={item.title + item.period} className="relative grid gap-2 pb-12 pl-9 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-10 md:pl-0">
              <p
                className={cn(
                  "text-[13px] font-bold tracking-wide tabular-nums md:pt-0.5 md:pr-8 md:text-right",
                  item.current ? "text-brand" : "text-subtle",
                )}
              >
                {item.period}
              </p>
              <span aria-hidden className="absolute top-1 left-0 md:left-[12rem]">
                <span className={cn("flex size-[15px] items-center justify-center rounded-full border-2 bg-white", item.current ? "border-brand" : "border-ink")}>
                  <span className={cn("size-[5px] rounded-full", item.current ? "bg-brand" : "bg-ink")} />
                </span>
              </span>
              <div className="md:pl-10">
                <h3 className="text-xl font-extrabold tracking-[-0.02em] text-ink sm:text-[22px]">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-body">
                  {item.org} <span className="text-line">·</span> <span className="font-normal text-subtle">{item.location}</span>
                </p>
                <ul className="mt-4 max-w-[66ch] space-y-2.5">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-[1.7] text-body">
                      <span aria-hidden className="mt-[11px] size-1 shrink-0 rounded-full bg-brand" />
                      <span>
                        <RichText text={b} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
