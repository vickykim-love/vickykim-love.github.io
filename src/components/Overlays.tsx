import { useEffect, useState } from "react"
import { CopyIcon, DownloadIcon, ExternalLinkIcon, MailIcon, SendIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { site } from "@/content/site"
import { useLang } from "@/i18n/LanguageProvider"
import { useActions } from "@/lib/actions"
import { cn } from "@/lib/utils"

/* ------------------------------------------------------------------ */
/* Email dialog — copy / Gmail / mail app (mirrors the reference UX)    */
/* ------------------------------------------------------------------ */
export function EmailDialog() {
  const { t } = useLang()
  const { emailOpen, setEmailOpen, copyEmail } = useActions()
  const [copied, setCopied] = useState(false)
  const d = t.emailDialog

  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`

  return (
    <Dialog
      open={emailOpen}
      onOpenChange={(open) => {
        setEmailOpen(open)
        if (!open) setCopied(false)
      }}
    >
      <DialogContent className="gap-0 overflow-hidden rounded-2xl border-0 p-0 sm:max-w-md [&>button:last-child]:top-4 [&>button:last-child]:right-4 [&>button:last-child]:rounded-full [&>button:last-child]:bg-white/15 [&>button:last-child]:p-1.5 [&>button:last-child]:text-white [&>button:last-child]:opacity-100 [&>button:last-child]:hover:bg-white/25">
        <div className="relative bg-ink px-6 pt-7 pb-6 text-white">
          <div aria-hidden className="absolute bottom-0 left-0 h-1 w-24 bg-brand" />
          <span className="grid size-11 place-items-center rounded-xl bg-brand">
            <MailIcon className="size-5" />
          </span>
          <DialogHeader className="mt-4 text-left">
            <DialogTitle className="display text-2xl font-black">{d.title}</DialogTitle>
            <DialogDescription className="text-white/70">{d.description}</DialogDescription>
          </DialogHeader>
        </div>
        <div className="grid gap-3 p-6">
          <div className="flex items-center gap-2 rounded-xl border border-line bg-panel p-1.5 pl-4">
            <span className="flex-1 truncate font-semibold text-ink select-all">{site.email}</span>
            <Button
              onClick={async () => {
                await copyEmail()
                setCopied(true)
              }}
              className={cn("h-9 rounded-lg px-3 font-semibold", copied ? "bg-ink text-white" : "bg-brand text-white hover:bg-brand-dark")}
            >
              <CopyIcon /> {copied ? "✓" : d.copy}
            </Button>
          </div>
          <p aria-live="polite" className={cn("text-xs font-medium text-brand transition-opacity", copied ? "opacity-100" : "opacity-0")}>
            ✓ {d.copied}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={gmail} target="_blank" rel="noopener noreferrer" />}
              className="h-11 rounded-xl border-2 border-ink font-semibold text-ink hover:bg-ink hover:text-white"
            >
              <ExternalLinkIcon /> {d.openGmail}
            </Button>
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={`mailto:${site.email}`} />}
              className="h-11 rounded-xl border-2 border-ink font-semibold text-ink hover:bg-ink hover:text-white"
            >
              <SendIcon /> {d.openMail}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile bottom action bar                                            */
/* ------------------------------------------------------------------ */
export function MobileBar() {
  const { t } = useLang()
  const { openEmail, downloadResume } = useActions()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact")
      const contactVisible = contact ? contact.getBoundingClientRect().top < window.innerHeight - 80 : false
      setShow(window.scrollY > 480 && !contactVisible)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      className={cn(
        "no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 sm:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <Button onClick={openEmail} className="h-11 rounded-lg bg-brand font-semibold text-white hover:bg-brand-dark">
        <MailIcon /> {t.hero.ctaEmail}
      </Button>
      <Button onClick={downloadResume} variant="outline" className="h-11 rounded-lg border-2 border-ink font-semibold text-ink">
        <DownloadIcon /> {t.nav.resume}
      </Button>
    </div>
  )
}
