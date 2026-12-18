import { MailIcon, MapPinIcon } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/primitives";
import { Button } from "@/components/ui/button";
import { asset, site } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";
import { useActions } from "@/lib/actions";

function Portrait() {
	const { t } = useLang();
	const b = t.hero.badge;
	return (
		<div className="relative mx-auto aspect-[4/5] w-full max-w-[400px] lg:mr-0">
			{/* offset frame */}
			<div
				aria-hidden
				className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-[28px] border-2 border-ink sm:translate-x-4 sm:translate-y-4"
			/>
			<div className="relative h-full overflow-hidden rounded-[28px] bg-ink">
				{site.photoFile ? (
					<img
						src={asset(site.photoFile)}
						alt={t.hero.photoAlt}
						className="h-full w-full object-cover object-top"
					/>
				) : (
					<div
						role="img"
						aria-label={t.hero.photoAlt}
						className="flex h-full flex-col p-7 text-white"
					>
						<div className="mt-4 flex flex-col items-end">
							<span className="display-wide block text-[clamp(110px,20vw,176px)] leading-[0.8] font-black tracking-tighter">
								C<span className="text-brand">K</span>
							</span>
							<span className="mt-5 block h-1.5 w-16 bg-brand" />
						</div>
					</div>
				)}

				{/* Minimal editorial caption badge */}
				<div className="absolute right-3.5 bottom-3.5 left-3.5 rounded-2xl border border-white/80 bg-white/94 px-3.5 py-2.5 shadow-[0_16px_36px_-14px_rgb(17_19_24/0.45)] backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-500 duration-700 sm:px-4 sm:py-3">
					<div className="flex items-center justify-between gap-2 text-[11.5px] font-bold text-ink">
						<span className="inline-flex min-w-0 items-center gap-1.5 truncate">
							<span className="size-1.5 shrink-0 rounded-full bg-brand" />
							<span className="truncate">{b.status}</span>
						</span>
						<span className="shrink-0 text-[10.5px] font-bold tracking-[0.06em] text-brand">
							{b.languages}
						</span>
					</div>
					<p className="mt-0.5 truncate text-[11px] font-medium text-subtle">
						{b.subtitle}
					</p>
				</div>
			</div>
		</div>
	);
}

export function Hero() {
	const { t } = useLang();
	const { openEmail } = useActions();
	const h = t.hero;

	return (
		<section
			id="top"
			className="relative overflow-hidden"
			aria-label={`${h.firstName} ${h.lastName}`}
		>
			{/* decorative blocks (echoing the reference's colour blocks) */}
			<div
				aria-hidden
				className="absolute top-0 right-0 h-[90px] w-[150px] bg-brand sm:h-[120px] sm:w-[220px]"
			/>
			<div
				aria-hidden
				className="absolute top-[90px] right-[150px] hidden h-[34px] w-[34px] bg-ink sm:top-[120px] sm:right-[220px] sm:block"
			/>

			<div className="wrap relative grid items-end gap-10 pt-10 pb-0 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
				<div className="pb-4 sm:pb-12 lg:pb-20">
					<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
						<p className="eyebrow inline-flex items-center gap-1.5 text-brand">
							<MapPinIcon className="size-3.5" /> {h.location}
						</p>
						<span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-body">
							<span className="size-2 rounded-full bg-brand" />
							{h.availability}
						</span>
					</div>

					<h1 className="display mt-5 text-[clamp(44px,6.8vw,92px)] leading-[0.94] font-black tracking-[-0.02em] text-ink">
						<span className="block overflow-hidden">
							<span className="block animate-in fill-mode-both duration-700 slide-in-from-bottom-full">
								{h.firstName}
							</span>
						</span>
						<span className="block overflow-hidden">
							<span className="block animate-in fill-mode-both delay-150 duration-700 slide-in-from-bottom-full">
								{h.lastName}
								<span className="text-brand">.</span>
							</span>
						</span>
					</h1>

					<p className="mt-5 text-[clamp(14px,1.6vw,17px)] font-bold tracking-[0.14em] text-ink uppercase animate-in fade-in fill-mode-both delay-300 duration-700 [:lang(ko)_&]:tracking-[0.04em]">
						{h.role}
					</p>

					<p className="mt-4 border-l-[3px] border-brand pl-3.5 text-[16px] font-semibold text-ink animate-in fade-in fill-mode-both delay-300 duration-700">
						{h.tagline}
					</p>

					<p className="mt-4 max-w-[50ch] text-[15px] leading-[1.7] text-body animate-in fade-in fill-mode-both delay-300 duration-700">
						{h.specialties}
					</p>

					<div
						id="hero-ctas"
						className="no-print mt-7 grid grid-cols-2 gap-2.5 animate-in fade-in fill-mode-both delay-500 duration-700 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3"
					>
						<Button
							onClick={openEmail}
							className="col-span-2 h-11 cursor-pointer rounded-lg bg-brand px-5 font-semibold text-white hover:bg-brand-dark sm:col-span-1"
						>
							<MailIcon /> {h.ctaEmail}
						</Button>
						<Button
							variant="outline"
							nativeButton={false}
							render={
								<a
									href={site.linkedin}
									target="_blank"
									rel="noopener noreferrer"
								/>
							}
							className="h-11 rounded-lg border-2 border-ink px-4 font-semibold text-ink hover:bg-ink hover:text-white sm:px-5"
						>
							<LinkedInIcon className="size-4" /> {h.ctaLinkedIn}
						</Button>
						<Button
							variant="outline"
							nativeButton={false}
							render={
								<a
									href={site.instagram}
									target="_blank"
									rel="noopener noreferrer"
								/>
							}
							className="h-11 rounded-lg border-2 border-ink px-4 font-semibold text-ink hover:bg-ink hover:text-white sm:px-5"
						>
							<InstagramIcon className="size-4" /> {h.ctaInstagram}
						</Button>
					</div>
				</div>

				{/* visual */}
				<div className="relative pb-12 sm:pb-16 lg:pb-20">
					<div className="animate-in fade-in zoom-in-95 fill-mode-both delay-200 duration-1000">
						<Portrait />
					</div>
				</div>
			</div>
		</section>
	);
}
