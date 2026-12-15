import { ArrowUpIcon, DownloadIcon, MailIcon } from "lucide-react"
import { InstagramIcon, LinkedInIcon } from "@/components/primitives"
import { Logo } from "@/components/Nav"
import { Button } from "@/components/ui/button"
import { site } from "@/content/site"
import { useLang } from "@/i18n/LanguageProvider"
import { useActions } from "@/lib/actions"

const YEAR = new Date().getFullYear()

export function Contact() {
  const { t } = useLang()
  const { openEmail, downloadResume } = useActions()
  const c = t.contact
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div aria-hidden className="absolute top-0 right-0 h-24 w-40 bg-brand sm:h-32 sm:w-64" />
      <div aria-hidden className="absolute bottom-0 left-0 h-16 w-24 bg-brand" />

      <div className="wrap relative">
        <div>
          <p className="eyebrow flex items-center gap-3 text-brand">
            <span className="h-px w-8 bg-brand" />
            {c.label}
          </p>
          <h2 id="contact-title" className="display-wide mt-6 text-[clamp(32px,5vw,64px)] leading-[0.98] font-black uppercase [:lang(ko)_&]:leading-[1.1]">
            {c.heading}
            <br />
            <span className="text-brand">{c.headingAccent}</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <p className="max-w-2xl text-[17px] leading-relaxed text-white/75">{c.body}</p>
          <div className="no-print flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <Button onClick={openEmail} className="h-14 justify-between rounded-xl bg-brand px-6 text-base font-bold text-white hover:bg-brand-dark">
              <span className="inline-flex items-center gap-2">
                <MailIcon className="size-5" /> {c.emailCta}
              </span>
              <span className="hidden font-normal text-white/80 sm:inline">{site.email}</span>
            </Button>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href={site.linkedin} target="_blank" rel="noopener noreferrer" />}
                className="h-12 flex-1 rounded-xl border-2 border-white/25 bg-transparent font-semibold text-white hover:border-white hover:bg-white hover:text-ink"
              >
                <LinkedInIcon className="size-4" /> {c.linkedinCta}
              </Button>
              <Button
                variant="outline"
                nativeButton={false}
                render={<a href={site.instagram} target="_blank" rel="noopener noreferrer" />}
                className="h-12 flex-1 rounded-xl border-2 border-white/25 bg-transparent font-semibold text-white hover:border-white hover:bg-white hover:text-ink"
              >
                <InstagramIcon className="size-4" /> {c.instagramCta}
              </Button>
              <Button
                variant="outline"
                onClick={downloadResume}
                className="h-12 flex-1 rounded-xl border-2 border-white/25 bg-transparent font-semibold text-white hover:border-white hover:bg-white hover:text-ink"
              >
                <DownloadIcon /> {c.resumeCta}
              </Button>
            </div>
          </div>
        </div>

        {/* print-only contact line */}
        <p className="mt-8 hidden text-sm print:block">
          {site.email} · {site.linkedin} · {site.instagram}
        </p>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  const { scrollTo } = useActions()
  return (
    <footer className="border-t border-white/10 bg-ink pb-24 text-white/60 sm:pb-0">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-8 text-xs sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <Logo className="text-base text-white" />
          <p>
            © {YEAR} {t.footer.rights}
          </p>
        </div>
        <button
          type="button"
          onClick={() => scrollTo("top")}
          className="no-print inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-brand"
        >
          {t.footer.backToTop}
          <span className="grid size-8 place-items-center rounded-full border border-white/20">
            <ArrowUpIcon className="size-4" />
          </span>
        </button>
      </div>
    </footer>
  )
}
