import { ArrowUpRightIcon, MailIcon, MapPinIcon } from "lucide-react"
import CountUp from "@/components/CountUp"
import { Button } from "@/components/ui/button"
import { InstagramIcon, LinkedInIcon } from "@/components/primitives"
import { asset, site } from "@/content/site"
import { useLang } from "@/i18n/LanguageProvider"
import { useActions } from "@/lib/actions"
import { useInView } from "@/hooks/use-scroll"
import { cn } from "@/lib/utils"

const CHANNEL_COLOURS = ["var(--brand)", "var(--ink)", "#8a8e96", "#c9cbd1"]
const SPARK = [18, 22, 20, 27, 25, 31, 29, 36, 34, 41, 39, 47, 45, 53, 58, 56, 64, 70]

function Sparkline({ play }: { play: boolean }) {
  const w = 280
  const h = 76
  const max = Math.max(...SPARK)
  const min = Math.min(...SPARK)
  const pts = SPARK.map((v, i) => [(i / (SPARK.length - 1)) * w, h - ((v - min) / (max - min)) * (h - 10) - 5])
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")
  const area = `${line} L${w},${h} L0,${h} Z`
  const [lx, ly] = pts[pts.length - 1]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-[76px] w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="spark-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => (
        <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--line)" strokeDasharray="3 4" />
      ))}
      <path d={area} fill="url(#spark-fill)" className={cn("transition-opacity delay-700 duration-1000", play ? "opacity-100" : "opacity-0")} />
      <path
        d={line}
        fill="none"
        stroke="var(--brand)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={play ? 0 : 1}
        style={{ transition: "stroke-dashoffset 1.8s cubic-bezier(.3,.7,.2,1) .2s" }}
      />
      <circle cx={lx} cy={ly} r="4.5" fill="var(--brand)" className={cn("transition-opacity delay-[1.9s]", play ? "opacity-100" : "opacity-0")} />
    </svg>
  )
}

function Dashboard() {
  const { t } = useLang()
  const d = t.hero.dashboard
  const [ref, inView] = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className="mx-auto w-full max-w-[340px] rounded-2xl border border-line bg-white p-5 shadow-[0_24px_60px_-20px_rgb(35_37_41/0.4)] sm:w-[328px] lg:mx-0"
    >
      <p className="text-sm font-bold text-ink">{d.title}</p>
      <p className="text-xs text-subtle">{d.revenue}</p>
      <div className="flex items-baseline gap-2">
        <span className="display mt-2 text-3xl font-black text-ink tabular-nums">
          {(() => {
            const m = d.revenueValue.match(/^([^0-9]*)([0-9]+(?:\.[0-9]+)?)(.*)$/)
            if (!m) return d.revenueValue
            return (
              <>
                {m[1]}
                <CountUp to={Number(m[2])} decimals={(m[2].split(".")[1] ?? "").length} duration={1.4} easing="spring" trigger="load" />
                {m[3]}
              </>
            )
          })()}
        </span>
        <span className="inline-flex items-center text-xs font-bold text-brand">
          <ArrowUpRightIcon className="size-3.5" />
          {d.revenueDelta}
        </span>
      </div>
      <div className="mt-2">
        <Sparkline play={inView} />
      </div>
      <p className="mt-4 mb-2 text-[11px] font-semibold text-subtle">{d.channelsTitle}</p>
      <div className="flex h-2 overflow-hidden rounded-full bg-panel">
        {d.channels.map((c, i) => (
          <span
            key={c.name}
            title={`${c.name} · ${c.value}`}
            className="h-full transition-[width] duration-1000 ease-out"
            style={{
              width: inView ? `${c.share}%` : "0%",
              transitionDelay: `${600 + i * 150}ms`,
              background: CHANNEL_COLOURS[i],
            }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
        {d.channels.map((c, i) => (
          <li key={c.name} className="flex min-w-0 items-center gap-1.5 text-[11px] text-body">
            <span className="size-2 shrink-0 rounded-[2px]" style={{ background: CHANNEL_COLOURS[i] }} />
            <span className="truncate">{c.name}</span>
            <span className="ml-auto shrink-0 font-semibold text-ink tabular-nums">{c.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Portrait() {
  const { t } = useLang()
  return (
    <div className="relative mx-auto aspect-[1/1] w-full max-w-[420px] sm:aspect-[4/5] lg:mr-0">
      {/* offset frame */}
      <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border-2 border-ink" />
      <div className="relative h-full overflow-hidden rounded-[28px] bg-ink">
        {site.photoFile ? (
          <img src={asset(site.photoFile)} alt={t.hero.photoAlt} className="h-full w-full object-cover object-top" />
        ) : (
          <div role="img" aria-label={t.hero.photoAlt} className="flex h-full flex-col p-7 text-white">
            <div className="mt-4 flex flex-col items-end">
              <span className="display-wide block text-[clamp(110px,20vw,176px)] leading-[0.8] font-black tracking-tighter">
                C<span className="text-brand">K</span>
              </span>
              <span className="mt-5 block h-1.5 w-16 bg-brand" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function Hero() {
  const { t } = useLang()
  const { openEmail } = useActions()
  const h = t.hero

  return (
    <section id="top" className="relative overflow-hidden" aria-label={`${h.firstName} ${h.lastName}`}>
      {/* decorative blocks (echoing the reference's colour blocks) */}
      <div aria-hidden className="absolute top-0 right-0 h-[90px] w-[150px] bg-brand sm:h-[120px] sm:w-[220px]" />
      <div aria-hidden className="absolute top-[90px] right-[150px] hidden h-[34px] w-[34px] bg-ink sm:top-[120px] sm:right-[220px] sm:block" />

      <div className="wrap relative grid items-end gap-10 pt-10 pb-0 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="pb-4 sm:pb-12 lg:pb-20">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="eyebrow inline-flex items-center gap-1.5 text-brand">
              <MapPinIcon className="size-3.5" /> {h.location}
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-body">
              <span className="size-2 rounded-full bg-brand" />
              {h.availability}
            </span>
          </div>

          <h1 className="display mt-5 text-[clamp(44px,6.8vw,92px)] leading-[0.94] font-black tracking-[-0.02em] text-ink">
            <span className="block overflow-hidden">
              <span className="block animate-in fill-mode-both duration-700 slide-in-from-bottom-full">{h.firstName}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="block animate-in fill-mode-both delay-150 duration-700 slide-in-from-bottom-full">
                {h.lastName}
                <span className="text-brand">.</span>
              </span>
            </span>
          </h1>

          <p className="mt-5 text-[clamp(14px,1.6vw,17px)] font-bold tracking-[0.14em] text-ink uppercase animate-in fade-in fill-mode-both delay-300 duration-700 [:lang(ko)_&]:tracking-[0.04em]">
            {h.role}
          </p>

          <p className="mt-4 border-l-[3px] border-brand pl-3.5 text-[16px] font-semibold text-ink animate-in fade-in fill-mode-both delay-300 duration-700">
            {h.tagline}
          </p>

          <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.7] text-body animate-in fade-in fill-mode-both delay-300 duration-700">
            {h.specialties}
          </p>

          <div className="no-print mt-7 grid grid-cols-2 gap-2.5 animate-in fade-in fill-mode-both delay-500 duration-700 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
            <Button onClick={openEmail} className="col-span-2 h-11 rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark sm:col-span-1">
              <MailIcon /> {h.ctaEmail}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={site.linkedin} target="_blank" rel="noopener noreferrer" />}
              className="h-11 rounded-lg border-2 border-ink px-4 font-semibold text-ink hover:bg-ink hover:text-white sm:px-5"
            >
              <LinkedInIcon className="size-4" /> {h.ctaLinkedIn}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={site.instagram} target="_blank" rel="noopener noreferrer" />}
              className="h-11 rounded-lg border-2 border-ink px-4 font-semibold text-ink hover:bg-ink hover:text-white sm:px-5"
            >
              <InstagramIcon className="size-4" /> {h.ctaInstagram}
            </Button>
          </div>
        </div>

        {/* visual */}
        <div className="relative pb-12 sm:pb-16 lg:pb-20">
          <div className="animate-in fade-in zoom-in-95 fill-mode-both delay-200 duration-1000">
            <Portrait />
          </div>
          <div className="relative z-10 -mt-16 px-2 animate-in fade-in slide-in-from-bottom-8 fill-mode-both delay-700 duration-1000 sm:-mt-32 sm:px-0 lg:absolute lg:bottom-12 lg:-left-6 lg:mt-0 xl:-left-14">
            <Dashboard />
          </div>
        </div>
      </div>

    </section>
  )
}
