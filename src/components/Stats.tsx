import CountUp from "@/components/CountUp"
import { useLang } from "@/i18n/LanguageProvider"

export function Stats() {
  const { t } = useLang()
  return (
    <div className="bg-ink">
      <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
        {t.stats.map((s, i) => (
          <div
            key={i}
            className="flex flex-col-reverse justify-end border-white/10 px-5 py-7 sm:px-7 sm:py-9 [&:not(:first-child)]:border-l max-lg:[&:nth-child(3)]:border-l-0 max-lg:[&:nth-child(n+3)]:border-t"
          >
            <dt className="mt-3 max-w-[26ch] text-[13.5px] leading-[1.45] text-white/80">{s.label}</dt>
            <dd className="display text-[clamp(34px,4.2vw,48px)] leading-none font-black text-white tabular-nums">
              {s.prefix && <span className="text-brand">{s.prefix}</span>}
              <CountUp to={s.value} decimals={s.decimals ?? 0} delay={i * 0.08} duration={1.5} easing="spring" />
              {s.suffix && <span className="text-brand">{s.suffix}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
