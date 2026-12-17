import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { ActionsProvider } from "@/lib/actions";
import App from "./App.tsx";

const rootEl = document.getElementById("root");
if (rootEl) {
	createRoot(rootEl).render(
		<StrictMode>
			<LanguageProvider>
				<ActionsProvider>
					<App />
				</ActionsProvider>
			</LanguageProvider>
		</StrictMode>,
	);
}
