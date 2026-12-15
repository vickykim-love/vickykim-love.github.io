import { useState } from "react"
import { ArrowUpRightIcon, ExpandIcon } from "lucide-react"
import { RichText, SectionHeading } from "@/components/primitives"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { asset } from "@/content/site"
import type { CampaignItem } from "@/content/types"
import { useLang } from "@/i18n/LanguageProvider"
import { cn } from "@/lib/utils"

function CampaignCard({
  item,
  wide,
  onZoom,
}: {
  item: CampaignItem
  wide: boolean
  onZoom: (img: string, title: string) => void
}) {
  const images = item.gallery?.length ? item.gallery : item.cover ? [item.cover] : []
  const hasMedia = Boolean(item.video || images.length > 0)
  const plainTitle = item.title.replace(/\n/g, " ")

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white",
        wide && hasMedia && "lg:grid lg:grid-cols-[0.95fr_1.05fr]",
      )}
    >
      {/* Media block (if present) */}
      {hasMedia && (
        <div
          className={cn(
            "relative flex flex-col gap-2.5 bg-panel p-3",
            wide ? "justify-center border-b border-line lg:border-r lg:border-b-0 lg:p-5" : "border-b border-line",
          )}
        >
          <div className={cn("grid gap-2.5", item.video && images.length > 0 && "grid-cols-2")}>
            {item.video && (
              <video
                src={asset(item.video.src)}
                poster={item.video.poster ? asset(item.video.poster) : undefined}
                controls
                playsInline
                preload="metadata"
                className={cn(
                  "w-full rounded-xl border border-line bg-ink object-cover",
                  wide ? "max-h-[340px]" : "aspect-[4/3]",
                )}
              />
            )}
            {images.map((img) => (
              <button
                key={img}
                type="button"
                onClick={() => onZoom(img, plainTitle)}
                aria-label={`${plainTitle} — expand image`}
                className="group relative overflow-hidden rounded-xl border border-line bg-white text-left"
              >
                <img
                  src={asset(img)}
                  alt={plainTitle}
                  loading="lazy"
                  className={cn(
                    "w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]",
                    wide && !item.video ? "max-h-[320px]" : "aspect-[16/10]",
                  )}
                />
                <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <ExpandIcon className="size-3" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <span className="text-brand uppercase tracking-[0.08em] [:lang(ko)_&]:tracking-normal">{item.brand}</span>
          {item.period && <span className="text-subtle tabular-nums">{item.period}</span>}
        </div>

        <h4 className="mt-2 whitespace-pre-line text-[18px] leading-[1.32] font-extrabold tracking-[-0.02em] text-ink sm:text-[19px]">
          {item.title}
        </h4>
        <p className="mt-2.5 text-[14.5px] leading-[1.65] text-body">{item.summary}</p>

        {/* Visible outcome metrics — no click required */}
        <dl
          className={cn(
            "mt-5 grid gap-2.5",
            item.metrics.length === 1
              ? "grid-cols-1"
              : wide && item.metrics.length === 3
                ? "grid-cols-2 sm:grid-cols-3"
                : "grid-cols-2",
          )}
        >
          {item.metrics.map((m, idx) => (
            <div
              key={m.label}
              className={cn(
                "min-w-0 rounded-xl border border-line bg-panel/70 px-3.5 py-3",
                !wide && item.metrics.length === 3 && idx === 0 && "col-span-2",
              )}
            >
              <dd
                className={cn(
                  "leading-none font-extrabold tracking-[-0.025em] text-brand tabular-nums",
                  !wide && item.metrics.length === 3 && idx === 0 ? "text-2xl sm:text-[26px]" : "text-lg sm:text-xl",
                )}
              >
                {m.value}
              </dd>
              <dt className="mt-1.5 text-[12px] leading-[1.4] font-medium text-body">{m.label}</dt>
            </div>
          ))}
        </dl>

        {/* Key execution highlights */}
        <ul className="mt-5 flex-1 space-y-2.5">
          {item.highlights.map((h, i) => (
            <li key={i} className="flex gap-2.5 text-[14px] leading-[1.65] text-body">
              <span aria-hidden className="mt-[9px] size-1.5 shrink-0 bg-brand" />
              <span>
                <RichText text={h} />
              </span>
            </li>
          ))}
        </ul>

        {/* External links & tags */}
        {(item.links?.length || item.tags?.length) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            {item.links && item.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand"
                  >
                    {l.label}
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                ))}
              </div>
            )}
            {item.tags && item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-panel px-2 py-0.5 text-[11.5px] font-medium text-subtle">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export function Work() {
  const { t } = useLang()
  const w = t.work
  const [filter, setFilter] = useState<string>("__all")
  const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null)

  const activeFilter = filter === "__all" || w.categories.some((c) => c.id === filter) ? filter : "__all"
  const visible = w.categories.filter((c) => activeFilter === "__all" || c.id === activeFilter)

  return (
    <section id="work" aria-labelledby="work-title" className="bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading label={w.label} id="work-title" />

        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-xl text-[16.5px] leading-relaxed text-body">{w.intro}</p>
          <ToggleGroup
            value={[activeFilter]}
            onValueChange={(v) => setFilter(v[0] ?? "__all")}
            className="no-print flex flex-wrap gap-2"
            aria-label="Filter experience categories"
          >
            <ToggleGroupItem
              value="__all"
              className="h-10 flex-none rounded-full! border border-line bg-white px-4 text-xs font-semibold text-body hover:border-ink hover:bg-white hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
            >
              {w.all}
            </ToggleGroupItem>
            {w.categories.map((c, idx) => (
              <ToggleGroupItem
                key={c.id}
                value={c.id}
                className="h-10 flex-none rounded-full! border border-line bg-white px-4 text-xs font-semibold text-body hover:border-ink hover:bg-white hover:text-ink data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
              >
                <span className="mr-1.5 font-bold opacity-60 tabular-nums">0{idx + 1}</span>
                {c.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="space-y-16 sm:space-y-20">
          {visible.map((cat) => {
            const catNumber = String(w.categories.findIndex((c) => c.id === cat.id) + 1).padStart(2, "0")
            const count = cat.campaigns.length
            return (
              <div key={cat.id} className="scroll-mt-24">
                <div className="mb-6 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-md bg-brand px-2.5 py-1 text-xs font-extrabold tracking-wide text-white tabular-nums">
                        {catNumber}
                      </span>
                      <h3 className="text-xl font-extrabold tracking-[-0.02em] text-ink sm:text-2xl">{cat.headline}</h3>
                    </div>
                    <p className="mt-2 max-w-2xl text-[15px] leading-[1.65] text-body">{cat.description}</p>
                  </div>
                </div>

                <div
                  className={cn(
                    "grid gap-5",
                    count === 1 ? "grid-cols-1" : count === 2 ? "lg:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3",
                  )}
                >
                  {cat.campaigns.map((camp) => (
                    <CampaignCard
                      key={camp.id}
                      item={camp}
                      wide={count === 1}
                      onZoom={(src, title) => setZoom({ src, title })}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Lightbox for expanding campaign creatives */}
      <Dialog open={Boolean(zoom)} onOpenChange={(o) => !o && setZoom(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-4xl gap-0 overflow-hidden rounded-2xl border-0 bg-ink p-2 sm:max-w-4xl [&>button:last-child]:top-3 [&>button:last-child]:right-3 [&>button:last-child]:rounded-full [&>button:last-child]:bg-black/60 [&>button:last-child]:p-1.5 [&>button:last-child]:text-white [&>button:last-child]:opacity-100">
          <DialogTitle className="sr-only">{zoom?.title ?? "Campaign visual"}</DialogTitle>
          {zoom && (
            <img
              src={asset(zoom.src)}
              alt={zoom.title}
              className="max-h-[calc(100dvh-4rem)] w-full rounded-xl object-contain"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
