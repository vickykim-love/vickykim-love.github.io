import { useMemoizedFn } from "ahooks";
import {
	createContext,
	type ReactNode,
	use,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { toast } from "sonner";
import { asset, site } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";

type PortfolioEvent =
	| "project_open"
	| "project_engagement"
	| "image_zoom"
	| "resume_download"
	| "email_click"
	| "linkedin_click"
	| "language_switch";
export function track(
	name: PortfolioEvent,
	params: Record<string, string | number> = {},
) {
	const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
	analytics.gtag?.("event", name, {
		site_language: document.documentElement.lang,
		...params,
	});
}

interface ActionsContextValue {
	emailOpen: boolean;
	setEmailOpen: (open: boolean) => void;
	commandOpen: boolean;
	setCommandOpen: (open: boolean) => void;
	openEmail: () => void;
	copyEmail: () => Promise<void>;
	downloadResume: () => void;
	scrollTo: (id: string) => void;
}

const ActionsContext = createContext<ActionsContextValue | null>(null);

export function ActionsProvider({ children }: { children: ReactNode }) {
	const { t, lang } = useLang();
	const previous = useRef(lang);
	useEffect(() => {
		if (previous.current !== lang) {
			track("language_switch", {
				from_language: previous.current,
				to_language: lang,
				site_language: lang,
			});
			previous.current = lang;
		}
	}, [lang]);
	useEffect(() => {
		const linkedin = (event: MouseEvent) => {
			if (
				event.target instanceof Element &&
				event.target.closest("a")?.href === site.linkedin
			)
				track("linkedin_click");
		};
		document.addEventListener("click", linkedin, true);
		return () => document.removeEventListener("click", linkedin, true);
	}, []);
	const [emailOpen, setEmailOpen] = useState(false);
	const [commandOpen, setCommandOpen] = useState(false);

	const openEmail = useMemoizedFn(() => {
		track("email_click");
		setEmailOpen(true);
	});

	const copyEmail = useMemoizedFn(async () => {
		try {
			await navigator.clipboard.writeText(site.email);
		} catch {
			// Fallback for older browsers / insecure contexts
			const input = document.createElement("textarea");
			input.value = site.email;
			document.body.appendChild(input);
			input.select();
			document.execCommand("copy");
			input.remove();
		}
		toast.success(t.emailDialog.copied, { description: site.email });
	});

	const downloadResume = useMemoizedFn(() => {
		if (site.resumeFile) {
			track("resume_download");
			window.open(asset(site.resumeFile), "_blank", "noopener");
		} else {
			// No PDF yet → the page has a print stylesheet that doubles as a résumé.
			window.print();
		}
	});

	const scrollTo = useMemoizedFn((id: string) => {
		if (id === "top") {
			window.scrollTo({ top: 0, behavior: "smooth" });
			history.replaceState(
				null,
				"",
				window.location.pathname + window.location.search,
			);
			return;
		}
		const el = document.getElementById(id);
		if (!el) return;
		el.scrollIntoView({ behavior: "smooth", block: "start" });
		history.replaceState(null, "", `#${id}`);
	});

	const value = useMemo(
		() => ({
			emailOpen,
			setEmailOpen,
			commandOpen,
			setCommandOpen,
			openEmail,
			copyEmail,
			downloadResume,
			scrollTo,
		}),
		[emailOpen, commandOpen, openEmail, copyEmail, downloadResume, scrollTo],
	);

	return <ActionsContext value={value}>{children}</ActionsContext>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useActions() {
	const ctx = use(ActionsContext);
	if (!ctx) throw new Error("useActions must be used inside <ActionsProvider>");
	return ctx;
}
