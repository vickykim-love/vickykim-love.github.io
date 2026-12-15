import { lazy, Suspense, useEffect, useState } from "react"
import { About } from "@/components/About"
import { Contact, Footer } from "@/components/Contact"
import { CurrentRole } from "@/components/CurrentRole"
import { Experience } from "@/components/Experience"
import { Hero } from "@/components/Hero"
import { Nav } from "@/components/Nav"
import { EmailDialog, MobileBar } from "@/components/Overlays"
import { Skills } from "@/components/Skills"
import { Stats } from "@/components/Stats"
import { Work } from "@/components/Work"
import { Toaster } from "@/components/ui/sonner"
import { useLang } from "@/i18n/LanguageProvider"
import { useActions } from "@/lib/actions"

// cmdk + its dialog only load when needed (prefetched when the browser is idle)
const loadCommandMenu = () => import("@/components/CommandMenu")
const CommandMenu = lazy(loadCommandMenu)

function useCommandShortcut() {
  const { commandOpen, setCommandOpen } = useActions()
  const [mounted, setMounted] = useState(false)
  if (commandOpen && !mounted) setMounted(true) // mount once, keep mounted for exit animations

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCommandOpen(!commandOpen)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [commandOpen, setCommandOpen])

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 2000))
    idle(() => void loadCommandMenu())
  }, [])

  return mounted
}

function useConsoleHello() {
  useEffect(() => {
    console.log(
      "%cChaeYoung%c.%cKim%c  👋  Thanks for peeking under the hood. Press ⌘K / Ctrl+K for the quick menu.",
      "font:900 20px Archivo, sans-serif;color:#232529",
      "font:900 20px Archivo, sans-serif;color:#d7191f",
      "font:900 20px Archivo, sans-serif;color:#232529",
      "font:13px sans-serif;color:#6b6f78",
    )
  }, [])
}

export default function App() {
  const { t } = useLang()
  useConsoleHello()
  const commandMounted = useCommandShortcut()

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {t.a11y.skip}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <CurrentRole />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <EmailDialog />
      {commandMounted && (
        <Suspense fallback={null}>
          <CommandMenu />
        </Suspense>
      )}
      <MobileBar />
      <Toaster position="bottom-center" />
    </>
  )
}
