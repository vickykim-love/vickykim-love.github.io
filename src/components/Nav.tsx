import { useState } from "react"
import { CommandIcon, DownloadIcon, MenuIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useScrollSpy } from "@/hooks/use-scroll"
import type { Lang } from "@/content/types"
import { useLang } from "@/i18n/LanguageProvider"
import { useActions } from "@/lib/actions"
import { SECTION_IDS } from "@/lib/sections"
import { cn } from "@/lib/utils"


export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("display text-[19px] font-black tracking-[0.04em] text-ink uppercase", className)}>
      Vicky<span className="text-brand">.</span>Kim
    </span>
  )
}

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <ToggleGroup
      aria-label={t.a11y.langToggle}
      value={[lang]}
      onValueChange={(v) => v[0] && setLang(v[0] as Lang)}
      className={cn("rounded-full border border-line bg-white p-0.5", className)}
    >
      {(["en", "ko"] as const).map((l) => (
        <ToggleGroupItem
          key={l}
          value={l}
          aria-label={l === "en" ? "English" : "한국어"}
          className="h-10 min-w-11 rounded-full! px-2.5 text-xs font-bold lg:h-7 lg:min-w-10 text-subtle hover:bg-transparent hover:text-ink data-[pressed]:bg-ink data-[pressed]:text-white"
        >
          {l === "en" ? "EN" : "한"}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function Nav() {
  const { t } = useLang()
  const { scrollTo, setCommandOpen, openEmail, downloadResume } = useActions()
  const active = useScrollSpy(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMac] = useState(() => /Mac|iPhone|iPad/.test(navigator.userAgent))

  const links = SECTION_IDS.map((id) => ({ id, label: t.nav[id] }))

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(id)
  }

  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <a href="#top" onClick={go("top")} className="shrink-0 rounded-sm" aria-label="Vicky Kim — home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={go(id)}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative rounded-md px-3 py-2 text-[13.5px] font-medium text-body transition-colors hover:text-ink",
                  "after:absolute after:inset-x-3 after:-bottom-[1px] after:h-[2px] after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300",
                  active === id && "text-ink after:scale-x-100",
                )}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="hidden h-8 items-center gap-2 rounded-full border border-line px-2.5 text-xs font-medium text-subtle transition-colors hover:border-ink hover:text-ink md:inline-flex"
            aria-label={t.command.trigger}
          >
            <CommandIcon className="size-3.5" />
            <span className="hidden xl:inline">{t.command.trigger}</span>
            <Kbd className="h-5 bg-panel text-[10px]">{isMac ? "⌘K" : "Ctrl K"}</Kbd>
          </button>
          <LanguageToggle />
          <Button
            onClick={downloadResume}
            className="hidden h-9 rounded-lg bg-brand px-4 font-semibold text-white hover:bg-brand-dark sm:inline-flex"
          >
            <DownloadIcon /> {t.nav.resume}
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" className="size-11 lg:hidden" aria-label={t.a11y.openMenu}>
                  <MenuIcon className="size-5" />
                </Button>
              }
            />
            <SheetContent side="right" className="w-[86vw] max-w-sm gap-0 border-l-0 p-0 [&>button:last-child]:hidden">
              <div className="flex h-16 items-center justify-between border-b border-line px-6">
                <SheetTitle render={<div />}>
                  <Logo />
                </SheetTitle>
                <SheetClose
                  render={
                    <Button variant="ghost" size="icon" className="size-11" aria-label={t.a11y.closeMenu}>
                      <XIcon className="size-5" />
                    </Button>
                  }
                />
              </div>
              <SheetDescription className="sr-only">{t.a11y.openMenu}</SheetDescription>
              <ul className="flex flex-col px-3 py-4">
                {links.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      onClick={go(id)}
                      className={cn(
                        "display flex rounded-md px-3 py-3 text-2xl font-black tracking-wide text-ink uppercase transition-colors hover:bg-panel",
                        active === id && "text-brand",
                      )}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-auto grid gap-3 border-t border-line p-6">
                <LanguageToggle className="w-fit" />
                <Button
                  onClick={() => {
                    setMenuOpen(false)
                    openEmail()
                  }}
                  className="h-11 rounded-lg bg-brand font-semibold text-white hover:bg-brand-dark"
                >
                  {t.hero.ctaEmail}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
