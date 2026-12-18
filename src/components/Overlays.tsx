import {
	CopyIcon,
	DownloadIcon,
	ExternalLinkIcon,
	MailIcon,
	SendIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LinkedInIcon } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { site } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";
import { useActions } from "@/lib/actions";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Email dialog — copy / Gmail / mail app (mirrors the reference UX)    */
/* ------------------------------------------------------------------ */
export function EmailDialog() {
	const { t } = useLang();
	const { emailOpen, setEmailOpen, copyEmail } = useActions();
	const [copied, setCopied] = useState(false);
	const d = t.emailDialog;

	const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`;

	return (
		<Dialog
			open={emailOpen}
			onOpenChange={(open) => {
				setEmailOpen(open);
				if (!open) setCopied(false);
			}}
		>
			<DialogContent className="gap-0 overflow-hidden rounded-2xl border-0 p-0 sm:max-w-md [&>button:last-child]:top-3 [&>button:last-child]:right-3 [&>button:last-child]:bg-white/15 [&>button:last-child]:text-white [&>button:last-child]:opacity-100 [&>button:last-child]:hover:bg-white/25">
				<div className="relative bg-ink px-6 pt-7 pb-6 text-white">
					<div
						aria-hidden
						className="absolute bottom-0 left-0 h-1 w-24 bg-brand"
					/>
					<span className="grid size-11 place-items-center rounded-xl bg-brand">
						<MailIcon className="size-5" />
					</span>
					<DialogHeader className="mt-4 text-left">
						<DialogTitle className="display text-2xl font-black">
							{d.title}
						</DialogTitle>
						<DialogDescription className="text-white/70">
							{d.description}
						</DialogDescription>
					</DialogHeader>
				</div>
				<div className="grid gap-3 p-6">
					<div className="flex items-center gap-2 rounded-xl border border-line bg-panel p-1.5 pl-4">
						<span className="flex-1 truncate font-semibold text-ink select-all">
							{site.email}
						</span>
						<Button
							onClick={async () => {
								await copyEmail();
								setCopied(true);
							}}
							className={cn(
								"h-9 rounded-lg px-3 font-semibold",
								copied
									? "bg-ink text-white"
									: "bg-brand text-white hover:bg-brand-dark",
							)}
						>
							<CopyIcon /> {copied ? "✓" : d.copy}
						</Button>
					</div>
					<p
						aria-live="polite"
						className={cn(
							"text-xs font-medium text-brand transition-opacity",
							copied ? "opacity-100" : "opacity-0",
						)}
					>
						✓ {d.copied}
					</p>
					<div className="grid grid-cols-2 gap-3">
						<Button
							variant="outline"
							nativeButton={false}
							render={
								<a href={gmail} target="_blank" rel="noopener noreferrer" />
							}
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
	);
}

/* ------------------------------------------------------------------ */
/* Mobile bottom action bar                                            */
/* ------------------------------------------------------------------ */
export function MobileBar() {
	const { t } = useLang();
	const { openEmail, downloadResume } = useActions();
	const [show, setShow] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			const contact = document.getElementById("contact");
			const contactVisible = contact
				? contact.getBoundingClientRect().top < window.innerHeight - 80
				: false;
			setShow(window.scrollY > 480 && !contactVisible);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return (
		<div
			className={cn(
				"no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 sm:hidden",
				show ? "translate-y-0" : "translate-y-full",
			)}
		>
			<Button
				onClick={openEmail}
				className="h-11 rounded-lg bg-brand font-semibold text-white hover:bg-brand-dark"
			>
				<MailIcon /> {t.hero.ctaEmail}
			</Button>
			<Button
				onClick={downloadResume}
				variant="outline"
				className="h-11 rounded-lg border-2 border-ink font-semibold text-ink"
			>
				<DownloadIcon /> {t.nav.resume}
			</Button>
		</div>
	);
}

/* ------------------------------------------------------------------ */
/* Floating Contact FAB — docks right below header when Hero scrolls   */
/* ------------------------------------------------------------------ */
export function ContactFab() {
	const { t } = useLang();
	const { openEmail } = useActions();
	const [docked, setDocked] = useState(false);

	useEffect(() => {
		const target = document.getElementById("hero-ctas");
		if (!target) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setDocked(!entry.isIntersecting && entry.boundingClientRect.top < 80);
			},
			{
				rootMargin: "-68px 0px 0px 0px",
				threshold: 0,
			},
		);

		observer.observe(target);
		return () => observer.disconnect();
	}, []);

	return (
		<aside
			aria-label={t.hero.ctaEmail}
			className={cn(
				"no-print fixed top-[76px] right-4 z-40 hidden flex-col items-end gap-2.5 sm:flex md:right-6",
				docked ? "pointer-events-auto" : "pointer-events-none",
			)}
		>
			{/* Email FAB (Top) */}
			<button
				type="button"
				onClick={openEmail}
				aria-label={t.hero.ctaEmail}
				className={cn(
					"group relative flex size-11 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_24px_-6px_rgb(215_25_31/0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
					docked
						? "translate-x-0 translate-y-0 scale-100 opacity-100"
						: "-translate-y-4 translate-x-2 scale-90 opacity-0",
				)}
			>
				<span
					aria-hidden
					className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100"
				>
					{t.hero.ctaEmail}
				</span>
				<MailIcon className="size-[18px]" />
			</button>

			{/* LinkedIn FAB (Bottom) */}
			<a
				href={site.linkedin}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={t.hero.ctaLinkedIn}
				className={cn(
					"group relative flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white/95 text-ink shadow-[0_10px_24px_-8px_rgb(17_19_24/0.22)] backdrop-blur-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] delay-75 hover:scale-105 hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
					docked
						? "translate-x-0 translate-y-0 scale-100 opacity-100"
						: "-translate-y-4 translate-x-2 scale-90 opacity-0",
				)}
			>
				<span
					aria-hidden
					className="pointer-events-none absolute right-full mr-2.5 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100"
				>
					{t.hero.ctaLinkedIn}
				</span>
				<LinkedInIcon className="size-[18px]" />
			</a>
		</aside>
	);
}
