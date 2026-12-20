import {
	ArrowUpIcon,
	BriefcaseIcon,
	CopyIcon,
	DownloadIcon,
	LanguagesIcon,
	LayersIcon,
	MailIcon,
	SparklesIcon,
	UserIcon,
	WrenchIcon,
} from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/primitives";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
	CommandShortcut,
} from "@/components/ui/command";
import { site } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";
import { track, useActions } from "@/lib/actions";
import { SECTION_IDS } from "@/lib/sections";

/* ------------------------------------------------------------------ */
/* ⌘K command menu                                                     */
/* ------------------------------------------------------------------ */
const SECTION_ICONS = {
	about: UserIcon,
	role: SparklesIcon,
	experience: BriefcaseIcon,
	work: LayersIcon,
	skills: WrenchIcon,
	contact: MailIcon,
} as const;

export default function CommandMenu() {
	const { t, lang, toggleLang } = useLang();
	const {
		commandOpen,
		setCommandOpen,
		scrollTo,
		openEmail,
		copyEmail,
		downloadResume,
	} = useActions();
	const c = t.command;

	const run = (fn: () => void) => () => {
		setCommandOpen(false);
		// let the dialog close (and restore focus) before acting
		window.setTimeout(fn, 60);
	};

	return (
		<CommandDialog
			open={commandOpen}
			onOpenChange={setCommandOpen}
			title={c.trigger}
			description={c.placeholder}
			className="rounded-2xl sm:max-w-lg"
		>
			<CommandInput placeholder={c.placeholder} />
			<CommandList className="max-h-[min(60vh,420px)]">
				<CommandEmpty>{c.empty}</CommandEmpty>
				<CommandGroup heading={c.navigate}>
					{SECTION_IDS.map((id) => {
						const Icon = SECTION_ICONS[id];
						return (
							<CommandItem
								key={id}
								value={`${id} ${t.nav[id]}`}
								onSelect={run(() => scrollTo(id))}
							>
								<Icon />
								{t.nav[id]}
							</CommandItem>
						);
					})}
					<CommandItem value="top home" onSelect={run(() => scrollTo("top"))}>
						<ArrowUpIcon />
						{c.backToTop}
					</CommandItem>
				</CommandGroup>
				<CommandSeparator />
				<CommandGroup heading={c.actions}>
					<CommandItem value="email contact" onSelect={run(openEmail)}>
						<MailIcon /> {c.emailMe}
					</CommandItem>
					<CommandItem
						value="copy email"
						onSelect={run(() => void copyEmail())}
					>
						<CopyIcon /> {c.copyEmail}
						<CommandShortcut className="tracking-normal">
							{site.email}
						</CommandShortcut>
					</CommandItem>
					<CommandItem
						value="linkedin"
						onSelect={run(() => {
							track("linkedin_click");
							window.open(site.linkedin, "_blank", "noopener");
						})}
					>
						<LinkedInIcon className="size-4 text-muted-foreground" />{" "}
						{c.openLinkedIn}
					</CommandItem>
					<CommandItem
						value="instagram vickyful"
						onSelect={run(() =>
							window.open(site.instagram, "_blank", "noopener"),
						)}
					>
						<InstagramIcon className="size-4 text-muted-foreground" />{" "}
						{c.openInstagram}
					</CommandItem>
					<CommandItem
						value="resume pdf download print"
						onSelect={run(downloadResume)}
					>
						<DownloadIcon /> {c.printResume}
					</CommandItem>
				</CommandGroup>
				<CommandSeparator />
				<CommandGroup heading={c.language}>
					<CommandItem
						value="language korean english 한국어 영어"
						onSelect={run(toggleLang)}
					>
						<LanguagesIcon /> {c.switchTo}
						<CommandShortcut>{lang === "en" ? "KO" : "EN"}</CommandShortcut>
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</CommandDialog>
	);
}
