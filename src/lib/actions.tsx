import { useMemoizedFn } from "ahooks";
import { createContext, type ReactNode, use, useMemo, useState } from "react";
import { toast } from "sonner";
import { asset, site } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";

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
	const { t } = useLang();
	const [emailOpen, setEmailOpen] = useState(false);
	const [commandOpen, setCommandOpen] = useState(false);

	const openEmail = useMemoizedFn(() => setEmailOpen(true));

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
