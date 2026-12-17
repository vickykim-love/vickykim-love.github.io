import {
	createContext,
	type ReactNode,
	use,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { flushSync } from "react-dom";
import { en } from "@/content/en";
import { ko } from "@/content/ko";
import type { Content, Lang } from "@/content/types";

const dictionaries: Record<Lang, Content> = { en, ko };
const STORAGE_KEY = "vk-lang";

function readInitialLang(): Lang {
	if (typeof window === "undefined") return "en";
	const fromUrl = new URLSearchParams(window.location.search).get("lang");
	if (fromUrl === "ko" || fromUrl === "en") return fromUrl;
	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		if (stored === "ko" || stored === "en") return stored;
	} catch {
		/* storage disabled */
	}
	return "en"; // English is the default
}

interface LanguageContextValue {
	lang: Lang;
	t: Content;
	setLang: (lang: Lang) => void;
	toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
	const [lang, setLangState] = useState<Lang>(readInitialLang);
	const t = dictionaries[lang];

	const setLang = useCallback((next: Lang) => {
		const apply = () => flushSync(() => setLangState(next));
		const reduce = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (!reduce && "startViewTransition" in document) {
			document.startViewTransition(apply);
		} else {
			apply();
		}
	}, []);

	const toggleLang = useCallback(
		() => setLang(lang === "en" ? "ko" : "en"),
		[lang, setLang],
	);

	// Sync <html lang>, title, meta description, storage and a shareable ?lang= URL.
	useEffect(() => {
		document.documentElement.lang = lang;
		document.title = t.meta.title;
		document
			.querySelector('meta[name="description"]')
			?.setAttribute("content", t.meta.description);
		try {
			window.localStorage.setItem(STORAGE_KEY, lang);
		} catch {
			/* ignore */
		}
		const url = new URL(window.location.href);
		if (lang === "en") url.searchParams.delete("lang");
		else url.searchParams.set("lang", lang);
		window.history.replaceState(null, "", url);
	}, [lang, t]);

	const value = useMemo(
		() => ({ lang, t, setLang, toggleLang }),
		[lang, t, setLang, toggleLang],
	);

	return <LanguageContext value={value}>{children}</LanguageContext>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
	const ctx = use(LanguageContext);
	if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
	return ctx;
}
