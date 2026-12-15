import { Fragment, type SVGProps } from "react"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* RichText — **bold** → ink-coloured strong, *italic* → em             */
/* ------------------------------------------------------------------ */
export function RichText({ text, strongClassName }: { text: string; strongClassName?: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className={cn("font-semibold text-ink", strongClassName)}>
              {part.slice(2, -2)}
            </strong>
          )
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return <em key={i}>{part.slice(1, -1)}</em>
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* SectionHeading: charcoal label block + red rule (from the reference) */
/* ------------------------------------------------------------------ */
export function SectionHeading({ label, id, className }: { label: string; id?: string; className?: string }) {
  return (
    <div className={cn("mb-10 flex items-center sm:mb-14", className)}>
      <h2
        id={id}
        className="display border-l-[6px] border-brand bg-ink px-5 py-3.5 text-xl font-black tracking-[0.12em] text-white uppercase sm:px-7 sm:py-4 sm:text-[28px] [:lang(ko)_&]:tracking-[0.04em]"
      >
        {label}
      </h2>
      <span aria-hidden className="h-[3px] w-full max-w-[220px] flex-1 bg-brand" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Brand icons (lucide no longer ships them)                           */
/* ------------------------------------------------------------------ */
export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}
