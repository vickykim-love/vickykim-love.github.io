import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { LanguageProvider } from "@/i18n/LanguageProvider"
import { ActionsProvider } from "@/lib/actions"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <ActionsProvider>
        <App />
      </ActionsProvider>
    </LanguageProvider>
  </StrictMode>,
)
