import { useMemo, useState } from "react"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { RichText, SectionHeading } from "@/components/primitives"
import { asset } from "@/content/site"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { CaseStudy } from "@/content/types"
import { useLang } from "@/i18n/LanguageProvider"
import { cn } from "@/lib/utils"

/* Abstract, data-flavoured cover art — one motif per case study */
function CoverArt({ variant }: { variant: number }) {
  const v = variant % 6
  return (
    <svg viewBox="0 0 320 180" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {v === 0 &&
        [28, 44, 38, 62, 56, 84, 78, 110, 128].map((hgt, i) => (
          <rect
            key={i}
            x={150 + i * 18}
            y={170 - hgt}
            width="11"
            height={hgt}
            rx="2"
            className="origin-bottom transition-transform duration-500 group-hover:scale-y-110 [transform-box:fill-box]"
            style={{ transitionDelay: `${i * 30}ms` }}
            fill={i === 8 ? "var(--brand)" : "rgb(255 255 255 / 0.16)"}
          />
        ))}
      {v === 1 && (
        <g transform="translate(250 90)">
          {[80, 62, 44, 26].map((r, i) => (
            <circle key={r} r={r} fill="none" stroke={i === 3 ? "var(--brand)" : "rgb(255 255 255 / 0.18)"} strokeWidth={i === 3 ? 10 : 1.5} className="transition-transform duration-700 group-hover:rotate-45" strokeDasharray={i === 3 ? "60 104" : undefined} />
          ))}
        </g>
      )}
      {v === 2 &&
        Array.from({ length: 8 * 5 }).map((_, i) => {
          const col = i % 8
          const row = Math.floor(i / 8)
          const red = col + row > 7 && (col * row) % 3 === 0
          return <circle key={i} cx={170 + col * 18} cy={30 + row * 30} r={red ? 5 : 3} fill={red ? "var(--brand)" : "rgb(255 255 255 / 0.2)"} />
        })}
      {v === 3 && (
        <g>
          <path d="M160 150 L215 70 L250 110 L300 30" fill="none" stroke="rgb(255 255 255 / .2)" strokeWidth="1.5" strokeDasharray="4 5" />
          <circle cx="215" cy="70" r="7" fill="rgb(255 255 255 / .25)" />
          <circle cx="160" cy="150" r="7" fill="rgb(255 255 255 / .25)" />
          <circle cx="300" cy="30" r="12" fill="var(--brand)" className="transition-transform duration-500 group-hover:scale-125 [transform-box:fill-box] origin-center" />
          <circle cx="250" cy="110" r="7" fill="rgb(255 255 255 / .25)" />
        </g>
      )}
      {v === 4 && (
        <g>
          <rect x="170" y="40" width="58" height="100" rx="6" fill="rgb(255 255 255 / .12)" />
          <rect x="240" y="40" width="58" height="100" rx="6" fill="var(--brand)" className="transition-transform duration-500 group-hover:-translate-y-2" />
          <text x="199" y="160" textAnchor="middle" fontSize="12" fill="rgb(255 255 255 / .5)" fontWeight="700">A</text>
          <text x="269" y="160" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="700">B</text>
        </g>
      )}
      {v === 5 && (
        <g>
          {Array.from({ length: 5 }).map((_, i) => (
            <rect key={i} x={160 + i * 22} y={40 + i * 14} width="90" height="56" rx="8" fill={i === 4 ? "var(--brand)" : `rgb(255 255 255 / ${0.06 + i * 0.04})`} className="transition-transform duration-500 group-hover:translate-x-1" />
          ))}
        </g>
      )}
    </svg>
  )
}

function CaseCard({ item, index, onOpen, cta }: { item: CaseStudy; index: number; onOpen: () => void; cta: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition-[translate,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-[0_16px_32px_-24px_rgb(35_37_41/0.5)] active:translate-y-0"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-ink">
        {item.cover ? (
          <>
            <img
              src={asset(item.cover)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/20" />
          </>
        ) : (
          <CoverArt variant={index} />
        )}
        <div className="relative flex h-full flex-col justify-end p-5">
          <p className="display max-w-[60%] text-[26px] leading-[1.05] font-black text-white">{item.metrics[0]}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="display text-lg leading-snug font-black text-ink">{item.title}</h3>
        <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-body">{item.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.metrics.slice(1).map((m) => (
            <span key={m} className="rounded-full border border-brand/25 bg-brand-tint px-2.5 py-1 text-xs font-semibold text-brand">
              {m}
            </span>
          ))}
        </div>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink transition-colors group-hover:text-brand">
          {cta}
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  )
}

export function Work() {
  const { t } = useLang()
  const w = t.work
  const categories = useMemo(() => Array.from(new Set(w.items.map((i) => i.category))), [w.items])
  const [filter, setFilter] = useState<string>("__all")
  const [openId, setOpenId] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  // Reset filter if the language changes and the category no longer exists
  const activeFilter = filter === "__all" || categories.includes(filter) ? filter : "__all"
  const items = w.items.map((item, index) => ({ item, index })).filter(({ item }) => activeFilter === "__all" || item.category === activeFilter)
  const open = w.items.find((i) => i.id === openId) ?? null

  return (
    <section id="work" aria-labelledby="work-title" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading label={w.label} id="work-title" />
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-[16.5px] leading-relaxed text-body">{w.intro}</p>
          <div>
            <ToggleGroup
              value={[activeFilter]}
              onValueChange={(v) => setFilter(v[0] ?? "__all")}
              className="no-print flex flex-wrap gap-2"
              aria-label="Filter case studies"
            >
              {[{ value: "__all", label: w.all }, ...categories.map((c) => ({ value: c, label: c }))].map((c) => (
                <ToggleGroupItem
                  key={c.value}
                  value={c.value}
                  className="h-10 flex-none rounded-full! border border-line bg-white px-3.5 text-xs font-semibold text-body hover:border-ink hover:bg-white hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
                >
                  {c.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ item, index }) => (
            <li key={item.id}>
              <CaseCard
                item={item}
                index={index}
                cta={w.viewCase}
                onOpen={() => {
                  setOpenId(item.id)
                  setDialogOpen(true)
                }}
              />
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={dialogOpen && !!open} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto rounded-2xl border-0 bg-white p-0 sm:max-w-2xl [&>button:last-child]:top-4 [&>button:last-child]:right-4 [&>button:last-child]:rounded-full [&>button:last-child]:bg-white/15 [&>button:last-child]:p-1.5 [&>button:last-child]:text-white [&>button:last-child]:opacity-100 [&>button:last-child]:hover:bg-white/25">
          {open && (
            <>
              <div className="relative overflow-hidden bg-ink px-6 pt-7 pb-6 sm:px-8 sm:pt-9">
                <div aria-hidden className="absolute bottom-0 left-0 h-1 w-28 bg-brand" />
                <div className="relative">
                  <p className="eyebrow text-brand">{open.category}</p>
                  <DialogTitle className="display mt-2 max-w-[85%] text-2xl leading-tight font-black text-white sm:text-3xl">{open.title}</DialogTitle>
                  <DialogDescription className="mt-2 max-w-[80%] text-sm text-white/70">{open.summary}</DialogDescription>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {open.metrics.map((m) => (
                      <span key={m} className="display rounded-lg bg-white px-3 py-2 text-base font-black text-ink">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid gap-7 px-6 py-7 sm:px-8 sm:py-8">
                {(open.video || open.gallery?.length || open.cover) && (
                  <div className={cn("grid gap-3", open.video && (open.gallery?.length || open.cover) && "sm:grid-cols-2")}>
                    {open.video && (
                      <video
                        src={asset(open.video.src)}
                        poster={open.video.poster ? asset(open.video.poster) : undefined}
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-[420px] w-full rounded-xl border border-line bg-ink object-cover"
                      />
                    )}
                    {(open.gallery?.length ? open.gallery : open.cover ? [open.cover] : []).map((img) => (
                      <img
                        key={img}
                        src={asset(img)}
                        alt={open.title}
                        className="max-h-[420px] w-full rounded-xl border border-line object-cover object-top"
                      />
                    ))}
                  </div>
                )}
                <div>
                  <h4 className="text-sm font-bold text-ink">{w.challengeLabel}</h4>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{open.challenge}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-ink">{w.approachLabel}</h4>
                  <ol className="mt-3 grid gap-2.5">
                    {open.approach.map((s, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-body">
                        <span className="display grid size-6 shrink-0 place-items-center rounded-md bg-ink text-xs font-black text-white">{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className={cn("rounded-xl border-l-4 border-brand bg-brand-tint px-5 py-4")}>
                  <h4 className="text-sm font-bold text-brand">{w.resultLabel}</h4>
                  <p className="mt-1.5 text-[15.5px] leading-relaxed text-ink">
                    <RichText text={open.result} strongClassName="text-brand font-black" />
                  </p>
                </div>
                {open.links && open.links.length > 0 && (
                  <div className="flex flex-wrap gap-2.5">
                    {open.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                      >
                        {l.label}
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {open.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-panel px-2.5 py-1 text-xs font-medium text-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
