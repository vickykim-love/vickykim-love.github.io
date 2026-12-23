import { useEventListener } from "ahooks";
import {
	ArrowRightIcon,
	ArrowUpRightIcon,
	BadgeCheckIcon,
	ExpandIcon,
	MapPinIcon,
	PlayIcon,
	UsersIcon,
	XIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
	InstagramIcon,
	RichText,
	SectionHeading,
} from "@/components/primitives";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { asset } from "@/content/site";
import type {
	CampaignItem,
	IgProfilePreview,
	ReelPreview,
} from "@/content/types";
import { useLang } from "@/i18n/LanguageProvider";
import { track } from "@/lib/actions";
import { cn } from "@/lib/utils";

function PhoneReelMockup({
	reel,
	size,
	title,
}: {
	reel: ReelPreview;
	size: "lg" | "md" | "sm";
	title: string;
}) {
	return (
		<a
			href={reel.href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${title} (${reel.handle}) — watch Instagram Reel`}
			className={cn(
				"group relative mx-auto block transition-transform duration-300 hover:-translate-y-1",
				size === "lg"
					? "w-[224px] sm:w-[244px]"
					: size === "md"
						? "w-full max-w-[196px]"
						: "w-[168px] sm:w-[178px]",
			)}
		>
			{/* iPhone outer frame */}
			<div className="relative overflow-hidden rounded-[24px] border-[4px] border-ink bg-ink shadow-[0_20px_44px_-16px_rgb(35_37_41/0.42)] sm:rounded-[32px] sm:border-[5px]">
				{/* Dynamic Island */}
				<span
					aria-hidden
					className="pointer-events-none absolute top-1.5 left-1/2 z-20 h-2.5 w-11 -translate-x-1/2 rounded-full bg-ink sm:top-2 sm:h-3 sm:w-14"
				/>

				{/* 9:16 screen */}
				<div className="relative aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-ink sm:rounded-[26px]">
					<img
						src={asset(reel.poster)}
						alt={`${title} — ${reel.handle}`}
						loading="lazy"
						className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
					/>

					{/* Top & bottom legibility scrim */}
					<div
						aria-hidden
						className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent via-45% to-black/90"
					/>

					{/* Top Reels indicator */}
					<div className="absolute top-5 left-2 z-10 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9.5px] font-semibold text-white backdrop-blur-sm sm:top-6 sm:left-2.5">
						<InstagramIcon className="size-2.5 shrink-0" />
						<span>{reel.badge ?? "Reels"}</span>
					</div>

					{/* Center play button */}
					<div className="absolute inset-0 z-10 flex items-center justify-center">
						<span className="grid size-11 place-items-center rounded-full bg-black/45 text-white ring-1 ring-white/45 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-brand group-hover:ring-brand">
							<PlayIcon className="ml-0.5 size-4.5 fill-current" />
						</span>
					</div>

					{/* Bottom Reel metadata */}
					<div className="absolute inset-x-2.5 bottom-2.5 z-10 text-left text-white">
						<p className="truncate text-[11px] font-bold tracking-tight">
							{reel.handle}
						</p>
						<p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-white/85">
							{reel.caption}
						</p>
					</div>
				</div>
			</div>
		</a>
	);
}

function PhoneIgProfileMockup({
	profile,
	title,
}: {
	profile: IgProfilePreview;
	title: string;
}) {
	return (
		<a
			href={profile.href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${title} — open ${profile.handle} on Instagram`}
			className="group relative mx-auto block w-[168px] transition-transform duration-300 hover:-translate-y-1 sm:w-[178px]"
		>
			<div className="relative overflow-hidden rounded-[24px] border-[4px] border-ink bg-ink shadow-[0_20px_44px_-16px_rgb(35_37_41/0.42)] sm:rounded-[32px] sm:border-[5px]">
				{/* Dynamic Island */}
				<span
					aria-hidden
					className="pointer-events-none absolute top-1.5 left-1/2 z-20 h-2.5 w-11 -translate-x-1/2 rounded-full bg-ink sm:top-2 sm:h-3 sm:w-14"
				/>

				{/* 9:16 Instagram profile screen */}
				<div className="relative flex aspect-[9/16] w-full flex-col overflow-hidden rounded-[20px] bg-white pt-5 text-left text-ink sm:rounded-[26px] sm:pt-6">
					{/* Top handle bar */}
					<div className="flex items-center justify-center gap-1 border-b border-line/70 px-3 pb-1.5">
						<span className="truncate text-[10.5px] font-bold tracking-tight">
							{profile.handle}
						</span>
						<BadgeCheckIcon className="size-3 shrink-0 fill-[#0095f6] text-white" />
					</div>

					{/* Avatar + header */}
					<div className="px-2.5 pt-2.5 pb-2">
						<div className="flex items-center gap-2">
							<span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-[9px] font-black tracking-tight text-white ring-2 ring-brand/20">
								AirAsia
							</span>
							<div className="min-w-0">
								<p className="truncate text-[10px] font-bold text-ink">
									{profile.displayName}
								</p>
								<p className="truncate text-[9px] font-semibold text-subtle">
									{profile.statsLabel}
								</p>
							</div>
						</div>
						<p className="mt-1.5 line-clamp-2 text-[8.5px] leading-[1.35] text-body">
							{profile.bio}
						</p>
						<div className="mt-1.5 grid grid-cols-2 gap-1 text-center text-[8.5px] font-bold">
							<span className="rounded-md bg-ink py-1 text-white transition-colors group-hover:bg-brand">
								Instagram ↗
							</span>
							<span className="rounded-md bg-panel py-1 text-ink">
								Official
							</span>
						</div>
					</div>

					{/* Mini 3x2 feed grid */}
					<div className="mt-auto grid flex-1 grid-cols-3 gap-[1.5px] bg-line/60">
						{profile.tiles.slice(0, 6).map((tile) => (
							<div key={tile} className="overflow-hidden bg-panel">
								<img
									src={asset(tile)}
									alt={profile.displayName}
									loading="lazy"
									className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
								/>
							</div>
						))}
					</div>
				</div>
			</div>
		</a>
	);
}

function CampaignCard({
	item,
	wide,
	spacious,
	onZoom,
	onOpenDetail,
}: {
	item: CampaignItem;
	wide: boolean;
	spacious?: boolean;
	onZoom: (img: string, title: string) => void;
	onOpenDetail?: (item: CampaignItem) => void;
}) {
	const images = item.gallery?.length
		? item.gallery
		: item.cover
			? [item.cover]
			: [];
	const reels = item.reels?.length ? item.reels : item.reel ? [item.reel] : [];
	const hasMedia = Boolean(
		item.igProfile || reels.length > 0 || item.video || images.length > 0,
	);
	const plainTitle = item.title.replace(/\n/g, " ");

	return (
		<article
			className={cn(
				"flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white",
				wide &&
					hasMedia &&
					(reels.length >= 2 || item.video || images.length >= 2
						? "lg:grid lg:grid-cols-[0.95fr_1.05fr]"
						: "lg:grid lg:grid-cols-[0.82fr_1.18fr]"),
			)}
		>
			{/* Media block (if present) */}
			{hasMedia && (
				<div
					className={cn(
						"relative flex flex-col gap-2.5 bg-panel",
						item.igProfile || reels.length > 0
							? "items-center justify-center px-5 py-6"
							: "p-3",
						wide
							? "justify-center border-b border-line lg:border-r lg:border-b-0 lg:p-6"
							: "border-b border-line",
					)}
				>
					{item.igProfile ? (
						<PhoneIgProfileMockup profile={item.igProfile} title={plainTitle} />
					) : reels.length > 0 ? (
						<div
							className={cn(
								"w-full",
								reels.length >= 2 &&
									"grid grid-cols-2 items-center gap-3 sm:gap-5",
							)}
						>
							{reels.map((r) => (
								<PhoneReelMockup
									key={r.href}
									reel={r}
									size={reels.length >= 2 ? "md" : wide ? "lg" : "sm"}
									title={plainTitle}
								/>
							))}
						</div>
					) : (
						<div
							className={cn(
								"grid gap-2.5",
								(item.video && images.length > 0) ||
									(!wide &&
										!item.video &&
										images.length === 2 &&
										images.every((img) => img.includes("airasia-ad")))
									? "grid-cols-2"
									: undefined,
								item.video && images.length >= 2 && "items-stretch",
							)}
						>
							{item.video && (
								<video
									src={asset(item.video.src)}
									poster={
										item.video.poster ? asset(item.video.poster) : undefined
									}
									controls
									playsInline
									preload="metadata"
									className={cn(
										"w-full rounded-xl border border-line bg-ink object-cover",
										wide && images.length >= 2
											? "row-span-2 h-full max-h-[380px] min-h-[260px]"
											: wide
												? "max-h-[340px]"
												: images.length >= 2
													? "row-span-2 h-full min-h-[210px]"
													: "aspect-[4/3]",
									)}
								>
									<track kind="captions" />
								</video>
							)}
							{images.map((img) => (
								<button
									key={img}
									type="button"
									onClick={() => onZoom(img, plainTitle)}
									aria-label={`${plainTitle} — expand image`}
									className="group relative overflow-hidden rounded-xl border border-line bg-white text-left"
								>
									<img
										src={asset(img)}
										alt={plainTitle}
										loading="lazy"
										className={cn(
											"w-full transition-transform duration-300 group-hover:scale-[1.02]",
											img.includes("veilment") ||
												img.includes("cafe24-furniture") ||
												img.includes("airasia-web-kr")
												? "h-auto bg-panel/40 object-contain"
												: cn(
														"object-cover",
														img.includes("photobooth") ||
															img.includes("starfield") ||
															img.includes("airasia-ad")
															? "object-center"
															: "object-top",
														img.includes("airasia-ad")
															? "aspect-square"
															: wide && item.video && images.length >= 2
																? "aspect-[4/3] h-full"
																: wide && !item.video && images.length >= 2
																	? "aspect-[16/10]"
																	: wide && !item.video
																		? "max-h-[320px]"
																		: "aspect-[16/10]",
													),
										)}
									/>
									<span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
										<ExpandIcon className="size-3" />
									</span>
								</button>
							))}
						</div>
					)}
				</div>
			)}

			{/* Body */}
			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
					<span className="text-brand uppercase tracking-[0.08em] [:lang(ko)_&]:tracking-normal">
						{item.brand}
					</span>
					{item.period && (
						<span className="text-subtle tabular-nums">{item.period}</span>
					)}
				</div>

				<h4 className="mt-2.5 whitespace-pre-line text-[18px] leading-[1.35] font-extrabold tracking-[-0.02em] text-ink sm:text-[19px]">
					{item.title}
				</h4>
				<p className="mt-2.5 text-[14.5px] leading-[1.68] text-body">
					{item.summary}
				</p>

				{/* Visible outcome metrics — clean borderless tiles */}
				<dl
					className={cn(
						"mt-5 grid gap-2",
						item.metrics.length === 1
							? "grid-cols-1"
							: (wide || spacious) && item.metrics.length === 3
								? "grid-cols-2 sm:grid-cols-3"
								: "grid-cols-2",
					)}
				>
					{item.metrics.map((m, idx) => (
						<div
							key={m.label}
							className={cn(
								"min-w-0 rounded-xl bg-panel/80 px-3.5 py-3",
								item.metrics.length === 3 &&
									idx === 0 &&
									(wide || spacious ? "max-sm:col-span-2" : "col-span-2"),
							)}
						>
							<dd
								className={cn(
									"leading-none font-extrabold tracking-[-0.025em] text-brand tabular-nums",
									item.metrics.length === 3 && idx === 0
										? wide || spacious
											? "max-sm:text-2xl text-lg sm:text-xl"
											: "text-2xl sm:text-[26px]"
										: "text-lg sm:text-xl",
								)}
							>
								{m.value}
							</dd>
							<dt className="mt-1.5 text-[12px] leading-[1.4] font-medium text-subtle">
								{m.label}
							</dt>
						</div>
					))}
				</dl>

				{/* Key execution highlights */}
				<ul className="mt-5 flex-1 space-y-2.5">
					{item.highlights.map((h) => (
						<li
							key={h}
							className="flex gap-2.5 text-[14px] leading-[1.68] text-body"
						>
							<span
								aria-hidden
								className="mt-[10px] size-1 shrink-0 rounded-full bg-brand"
							/>
							<span>
								<RichText text={h} />
							</span>
						</li>
					))}
				</ul>

				{/* Footnote (if present) */}
				{item.footnote && (
					<p className="mt-4 border-t border-line/70 pt-3 text-[12px] leading-[1.55] text-subtle">
						{item.footnote}
					</p>
				)}

				{/* Detail modal CTA (for Problem · Action · Result case studies) */}
				{item.details && onOpenDetail && (
					<div className="mt-5 border-t border-line/70 pt-4">
						<button
							type="button"
							onClick={() => onOpenDetail(item)}
							className="group inline-flex w-full cursor-pointer items-center justify-between rounded-xl border border-line bg-panel/70 px-4 py-3 text-left text-[13.5px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
						>
							<span>{item.detailCta ?? "Read Problem · Action · Result"}</span>
							<ArrowUpRightIcon className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
						</button>
					</div>
				)}

				{/* External links only (tags removed to keep cards clean and uncluttered) */}
				{item.links && item.links.length > 0 && (
					<div
						className={cn(
							"mt-4 flex flex-wrap gap-2",
							!item.footnote && "mt-5 border-t border-line/70 pt-4",
						)}
					>
						{item.links.map((l) => (
							<a
								key={l.href}
								href={l.href}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
							>
								{l.label}
								<ArrowUpRightIcon className="size-3.5" />
							</a>
						))}
					</div>
				)}
			</div>
		</article>
	);
}

function CampaignDetailModal({
	item,
	onClose,
	onZoom,
}: {
	item: CampaignItem | null;
	onClose: () => void;
	onZoom: (img: string, title: string) => void;
}) {
	const closeBtnRef = useRef<HTMLButtonElement>(null);
	const bodyRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (item && bodyRef.current) {
			bodyRef.current.scrollTop = 0;
		}
	}, [item]);

	if (!item) return null;
	const plainTitle = item.title.replace(/\n/g, " ");
	const images = item.gallery?.length
		? item.gallery
		: item.cover
			? [item.cover]
			: [];
	const videos = item.videos?.length
		? item.videos
		: item.video
			? [item.video]
			: [];

	return (
		<Dialog open={Boolean(item)} onOpenChange={(o) => !o && onClose()}>
			<DialogContent
				showCloseButton={false}
				initialFocus={closeBtnRef}
				className="flex max-h-[90dvh] max-w-4xl flex-col gap-0 overflow-hidden rounded-2xl border border-line bg-white p-0 sm:max-w-4xl"
			>
				{/* Pinned Header */}
				<div className="shrink-0 border-b border-line bg-panel/60 px-5 py-4 sm:px-8 sm:py-6">
					<div className="flex items-start justify-between gap-3">
						<div className="min-w-0 flex-1">
							<div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold">
								<span className="text-brand uppercase tracking-[0.08em] [:lang(ko)_&]:tracking-normal">
									{item.brand}
								</span>
								{item.period && (
									<span className="text-subtle tabular-nums">
										· {item.period}
									</span>
								)}
							</div>
							<DialogTitle className="mt-1.5 text-xl leading-tight font-extrabold tracking-[-0.02em] text-ink sm:mt-2 sm:text-[26px]">
								{plainTitle}
							</DialogTitle>
						</div>
						<DialogClose
							ref={closeBtnRef}
							aria-label="Close"
							className="-mt-1 -mr-1 grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
						>
							<XIcon className="size-5" />
						</DialogClose>
					</div>
					<DialogDescription className="mt-2 max-w-3xl text-[14px] leading-[1.6] text-body sm:mt-2.5 sm:text-[15px] sm:leading-[1.68]">
						{item.summary}
					</DialogDescription>

					{(item.details?.venue || item.details?.target) && (
						<div className="mt-3 flex flex-wrap gap-1.5 text-[11.5px] font-medium text-body sm:mt-4 sm:gap-2 sm:text-xs">
							{item.details.venue && (
								<span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 sm:px-3">
									<MapPinIcon className="size-3.5 shrink-0 text-brand" />
									{item.details.venue}
								</span>
							)}
							{item.details.target && (
								<span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 sm:px-3">
									<UsersIcon className="size-3.5 shrink-0 text-brand" />
									{item.details.target}
								</span>
							)}
						</div>
					)}
				</div>

				{/* Scrollable Body */}
				<div
					ref={bodyRef}
					className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5 sm:space-y-8 sm:px-8 sm:py-7"
				>
					{/* KPI Row */}
					{item.metrics.length > 0 && (
						<dl
							className={cn(
								"grid gap-2 sm:gap-2.5",
								item.metrics.length >= 3
									? "grid-cols-2 sm:grid-cols-3"
									: "grid-cols-2",
							)}
						>
							{item.metrics.map((m, idx) => (
								<div
									key={m.label}
									className={cn(
										"rounded-xl bg-panel/80 px-3.5 py-3 sm:px-4 sm:py-3.5",
										item.metrics.length >= 3 &&
											idx === 0 &&
											"max-sm:col-span-2",
									)}
								>
									<dd className="text-xl leading-none font-extrabold tracking-[-0.025em] text-brand tabular-nums sm:text-2xl">
										{m.value}
									</dd>
									<dt className="mt-1.5 text-[12px] leading-[1.45] font-medium text-subtle sm:text-[12.5px]">
										{m.label}
									</dt>
								</div>
							))}
						</dl>
					)}

					{/* Problem · Action · Result Case Studies */}
					{item.details?.cases && item.details.cases.length > 0 && (
						<div className="space-y-4">
							{item.details.casesTitle && (
								<h4 className="text-xs font-bold tracking-[0.12em] text-subtle uppercase [:lang(ko)_&]:tracking-normal">
									{item.details.casesTitle}
								</h4>
							)}
							{item.details.cases.map((cs) => (
								<div
									key={cs.badge + cs.title}
									className="overflow-hidden rounded-2xl border border-line bg-white"
								>
									<div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel/60 px-4 py-3 sm:px-5 sm:py-3.5">
										<div className="flex flex-wrap items-center gap-2">
											<span className="rounded-md bg-brand px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-white uppercase">
												{cs.badge}
											</span>
											<h5 className="text-[15px] font-extrabold tracking-[-0.01em] text-ink sm:text-[16px]">
												{cs.title}
											</h5>
										</div>
										{cs.contribution && (
											<span className="text-[11.5px] font-semibold text-subtle">
												{cs.contribution}
											</span>
										)}
									</div>

									<div className="divide-y divide-line/80">
										{/* Problem */}
										<div className="grid gap-1.5 px-4 py-3.5 sm:grid-cols-[5.5rem_1fr] sm:gap-4 sm:px-5 sm:py-4">
											<span className="text-[11px] font-extrabold tracking-[0.1em] text-subtle uppercase sm:pt-0.5">
												Problem
											</span>
											<ul className="space-y-1.5">
												{cs.problem.map((line) => (
													<li
														key={line}
														className="flex gap-2 text-[13.5px] leading-[1.62] text-body"
													>
														<span
															aria-hidden
															className="mt-[9px] size-1 shrink-0 rounded-full bg-subtle/70"
														/>
														<span>
															<RichText text={line} />
														</span>
													</li>
												))}
											</ul>
										</div>

										{/* Action */}
										<div className="grid gap-1.5 px-4 py-3.5 sm:grid-cols-[5.5rem_1fr] sm:gap-4 sm:px-5 sm:py-4">
											<span className="text-[11px] font-extrabold tracking-[0.1em] text-ink uppercase sm:pt-0.5">
												Action
											</span>
											<ul className="space-y-1.5">
												{cs.action.map((line) => (
													<li
														key={line}
														className="flex gap-2 text-[13.5px] leading-[1.62] text-body"
													>
														<span
															aria-hidden
															className="mt-[9px] size-1 shrink-0 rounded-full bg-ink"
														/>
														<span>
															<RichText text={line} />
														</span>
													</li>
												))}
											</ul>
										</div>

										{/* Result */}
										<div className="grid gap-1.5 bg-brand-tint/45 px-4 py-3.5 sm:grid-cols-[5.5rem_1fr] sm:gap-4 sm:px-5 sm:py-4">
											<span className="text-[11px] font-extrabold tracking-[0.1em] text-brand uppercase sm:pt-0.5">
												Result
											</span>
											<ul className="space-y-1.5">
												{cs.result.map((line) => (
													<li
														key={line}
														className="flex gap-2 text-[13.5px] leading-[1.62] text-ink"
													>
														<span
															aria-hidden
															className="mt-[9px] size-1 shrink-0 rounded-full bg-brand"
														/>
														<span>
															<RichText text={line} />
														</span>
													</li>
												))}
											</ul>
										</div>
									</div>
								</div>
							))}
						</div>
					)}

					{/* Booth Programs */}
					{item.details?.programs && item.details.programs.length > 0 && (
						<div>
							<h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-subtle uppercase sm:mb-3.5 [:lang(ko)_&]:tracking-normal">
								{item.details.programsTitle}
							</h4>
							<div className="grid gap-3 sm:grid-cols-2">
								{item.details.programs.map((p, idx) => (
									<div
										key={p.name}
										className="rounded-xl border border-line bg-white p-4"
									>
										<div className="flex items-start justify-between gap-2">
											<h5 className="text-[15px] font-extrabold tracking-[-0.01em] text-ink">
												<span className="mr-1.5 text-brand tabular-nums">
													0{idx + 1}
												</span>
												{p.name}
											</h5>
										</div>
										<p className="mt-2 text-[13px] font-semibold text-ink/90">
											{p.mechanic}
										</p>
										{p.reward && (
											<p className="mt-1 inline-block rounded-md bg-brand-tint px-2 py-0.5 text-[12px] font-semibold text-brand">
												{p.reward}
											</p>
										)}
										<p className="mt-2.5 text-[13.5px] leading-[1.6] text-body">
											<RichText text={p.goal} />
										</p>
									</div>
								))}
							</div>
						</div>
					)}

					{/* Gallery & Videos */}
					{(videos.length > 0 || images.length > 0) && (
						<div>
							<h4 className="mb-3 text-xs font-bold tracking-[0.12em] text-subtle uppercase sm:mb-3.5 [:lang(ko)_&]:tracking-normal">
								{item.details?.mediaTitle ?? "On-site Gallery"}
							</h4>
							{videos.length >= 2 ? (
								<div className="space-y-3">
									<div className="grid grid-cols-2 gap-3">
										{videos.map((v) => (
											<div
												key={v.src}
												className="overflow-hidden rounded-xl border border-line bg-panel"
											>
												<div className="bg-ink">
													<video
														src={asset(v.src)}
														poster={v.poster ? asset(v.poster) : undefined}
														controls
														playsInline
														preload="metadata"
														className="mx-auto aspect-[9/16] max-h-[340px] w-full bg-ink object-cover"
													>
														<track kind="captions" />
													</video>
												</div>
												{v.caption && (
													<p className="px-3 py-2 text-[11.5px] leading-snug font-semibold text-body sm:text-xs">
														{v.caption}
													</p>
												)}
											</div>
										))}
									</div>
									{images.length > 0 && (
										<div className="grid gap-3 sm:grid-cols-2">
											{images.map((img) => (
												<button
													key={img}
													type="button"
													onClick={() => onZoom(img, plainTitle)}
													aria-label={`${plainTitle} — expand image`}
													className="group relative overflow-hidden rounded-xl border border-line bg-panel text-left"
												>
													<img
														src={asset(img)}
														alt={plainTitle}
														loading="lazy"
														className={cn(
															"aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]",
															img.includes("photobooth") ||
																img.includes("starfield") ||
																img.includes("waterbomb") ||
																img.includes("thai-brochure") ||
																img.includes("thai-booth")
																? "object-center"
																: "object-top",
														)}
													/>
													<span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
														<ExpandIcon className="size-3" />
													</span>
												</button>
											))}
										</div>
									)}
								</div>
							) : (
								<div className="grid gap-3 sm:grid-cols-2">
									{videos.map((v) => (
										<video
											key={v.src}
											src={asset(v.src)}
											poster={v.poster ? asset(v.poster) : undefined}
											controls
											playsInline
											preload="metadata"
											className="mx-auto aspect-[9/16] max-h-[380px] w-full rounded-xl border border-line bg-ink object-cover sm:row-span-2"
										>
											<track kind="captions" />
										</video>
									))}
									{images.map((img) => (
										<button
											key={img}
											type="button"
											onClick={() => onZoom(img, plainTitle)}
											aria-label={`${plainTitle} — expand image`}
											className="group relative overflow-hidden rounded-xl border border-line bg-panel text-left"
										>
											<img
												src={asset(img)}
												alt={plainTitle}
												loading="lazy"
												className={cn(
													"aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]",
													img.includes("photobooth") ||
														img.includes("starfield") ||
														img.includes("thai-brochure") ||
														img.includes("thai-booth")
														? "object-center"
														: "object-top",
												)}
											/>
											<span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
												<ExpandIcon className="size-3" />
											</span>
										</button>
									))}
								</div>
							)}
						</div>
					)}

					{/* External Links */}
					{item.links && item.links.length > 0 && (
						<div className="flex flex-wrap gap-2 border-t border-line/70 pt-5">
							{item.links.map((l) => (
								<a
									key={l.href}
									href={l.href}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex min-h-10 items-center gap-1 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
								>
									{l.label}
									<ArrowUpRightIcon className="size-3.5" />
								</a>
							))}
						</div>
					)}
				</div>
			</DialogContent>
		</Dialog>
	);
}

function CompactModalCard({
	item,
	onOpenDetail,
}: {
	item: CampaignItem;
	onOpenDetail: (item: CampaignItem) => void;
}) {
	const plainTitle = item.title.replace(/\n/g, " ");
	const hasDetail = Boolean(item.details);

	return (
		<article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-ink/30">
			{/* Representative cover image (or editorial typographic banner if no photo yet) */}
			{item.cover ? (
				<button
					type="button"
					onClick={() => hasDetail && onOpenDetail(item)}
					aria-label={`${plainTitle} — ${item.detailCta ?? "View details"}`}
					className="group relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-panel text-left"
				>
					<img
						src={asset(item.cover)}
						alt={plainTitle}
						loading="lazy"
						className={cn(
							"h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
							item.cover.includes("starfield") ||
								item.cover.includes("waterbomb")
								? "object-center"
								: "object-top",
						)}
					/>
					{item.mediaBadge && (
						<span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
							{(item.video || item.videos?.length) && (
								<PlayIcon className="size-3 fill-current" />
							)}
							{item.mediaBadge}
						</span>
					)}
				</button>
			) : (
				<button
					type="button"
					onClick={() => hasDetail && onOpenDetail(item)}
					aria-label={`${plainTitle} — ${item.detailCta ?? "View details"}`}
					className="group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-line bg-ink p-6 text-left text-white"
				>
					<span
						aria-hidden
						className="absolute top-0 right-0 h-16 w-28 bg-brand transition-transform duration-500 group-hover:scale-105"
					/>
					<span className="relative text-[11px] font-bold tracking-[0.14em] text-white/70 uppercase">
						{item.brand}
					</span>
					<div className="relative">
						<p className="display whitespace-pre-line text-2xl leading-[1.08] font-black tracking-[-0.02em] text-white sm:text-[26px]">
							{item.title}
						</p>
						{item.details?.venue && (
							<p className="mt-2 text-xs font-medium text-white/70">
								{item.details.venue}
							</p>
						)}
					</div>
					{item.mediaBadge && (
						<span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
							{item.mediaBadge}
						</span>
					)}
				</button>
			)}

			{/* Clean scannable body */}
			<div className="flex flex-1 flex-col p-5 sm:p-6">
				<div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
					<span className="text-brand uppercase tracking-[0.08em] [:lang(ko)_&]:tracking-normal">
						{item.brand}
					</span>
					{item.period && (
						<span className="text-subtle tabular-nums">{item.period}</span>
					)}
				</div>

				<h4 className="mt-2.5 whitespace-pre-line text-[18px] leading-[1.35] font-extrabold tracking-[-0.02em] text-ink sm:text-[19px]">
					{item.title}
				</h4>
				<p className="mt-2.5 text-[14.5px] leading-[1.65] text-body">
					{item.summary}
				</p>

				{/* Upfront role cards (when scope-led) or headline KPIs */}
				{item.roleCards && item.roleCards.length > 0 ? (
					<div className="mt-5 grid grid-cols-2 gap-2">
						{item.roleCards.map((role, idx) => (
							<div
								key={role.label}
								className="min-w-0 rounded-xl border border-line/70 bg-panel/70 px-3 py-2.5"
							>
								<div className="flex items-center gap-1.5">
									<span className="font-mono text-[10px] font-bold text-brand">
										0{idx + 1}
									</span>
									<p className="truncate text-[12.5px] font-bold text-ink">
										{role.label}
									</p>
								</div>
								<p className="mt-1 text-[11.5px] leading-[1.4] text-subtle">
									{role.detail}
								</p>
							</div>
						))}
					</div>
				) : (
					item.metrics.length > 0 && (
						<dl
							className={cn(
								"mt-5 grid gap-2",
								item.metrics.length === 1 ? "grid-cols-1" : "grid-cols-2",
							)}
						>
							{item.metrics.map((m, idx) => (
								<div
									key={m.label}
									className={cn(
										"min-w-0 rounded-xl bg-panel/80 px-3.5 py-3",
										item.metrics.length === 3 && idx === 0 && "col-span-2",
									)}
								>
									<dd
										className={cn(
											"leading-none font-extrabold tracking-[-0.025em] text-brand tabular-nums",
											item.metrics.length === 3 && idx === 0
												? "text-2xl sm:text-[26px]"
												: "text-lg sm:text-xl",
										)}
									>
										{m.value}
									</dd>
									<dt className="mt-1.5 text-[12px] leading-[1.4] font-medium text-subtle">
										{m.label}
									</dt>
								</div>
							))}
						</dl>
					)
				)}

				{/* If no detail modal (e.g. Thai Festival), show concise bullets directly */}
				{!hasDetail && item.highlights.length > 0 && (
					<ul className="mt-5 flex-1 space-y-2.5">
						{item.highlights.map((h) => (
							<li
								key={h}
								className="flex gap-2.5 text-[14px] leading-[1.65] text-body"
							>
								<span
									aria-hidden
									className="mt-[10px] size-1 shrink-0 rounded-full bg-brand"
								/>
								<span>
									<RichText text={h} />
								</span>
							</li>
						))}
					</ul>
				)}

				{/* Featured live page CTA + Detail modal trigger button */}
				{(item.featuredLink || hasDetail) && (
					<div className="mt-auto space-y-2 pt-5">
						{item.featuredLink && (
							<a
								href={item.featuredLink.href}
								target="_blank"
								rel="noopener noreferrer"
								className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-brand/30 bg-brand/[0.045] px-4 py-2.5 text-left transition-colors hover:border-brand hover:bg-brand hover:text-white"
							>
								<div className="min-w-0">
									<p className="truncate text-[13px] font-bold text-brand transition-colors group-hover:text-white">
										{item.featuredLink.label}
									</p>
									{item.featuredLink.sublabel && (
										<p className="truncate text-[11px] font-medium text-subtle transition-colors group-hover:text-white/80">
											{item.featuredLink.sublabel}
										</p>
									)}
								</div>
								<ArrowUpRightIcon className="size-4 shrink-0 text-brand transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
							</a>
						)}
						{hasDetail && (
							<button
								type="button"
								onClick={() => onOpenDetail(item)}
								className="group inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-line bg-white px-4 py-2.5 text-[13.5px] font-bold text-ink transition-colors hover:border-brand hover:bg-brand hover:text-white"
							>
								<span>{item.detailCta ?? "View booth details"}</span>
								<ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
							</button>
						)}
					</div>
				)}
			</div>
		</article>
	);
}

export function Work() {
	const { t } = useLang();
	const w = t.work;
	const [filter, setFilter] = useState<string>("__all");
	const [zoom, setZoom] = useState<{ src: string; title: string } | null>(null);
	const [detail, setDetail] = useState<CampaignItem | null>(null);
	useEffect(() => {
		if (!detail) return;
		const project = {
			project_id: detail.id,
			project_name: detail.title.replace(/\s+/g, " ").slice(0, 100),
		};
		track("project_open", project);
		// Send only the visible interval since the previous flush, never the cumulative time.
		let started: number | null = null;
		const resume = () => {
			if (!document.hidden && document.hasFocus() && started === null)
				started = performance.now();
		};
		const flush = () => {
			if (started === null) return;
			const seconds = Math.round(performance.now() - started) / 1000;
			started = null;
			if (seconds > 0)
				track("project_engagement", { ...project, active_seconds: seconds });
		};
		const visibility = () => (document.hidden ? flush() : resume());
		resume();
		document.addEventListener("visibilitychange", visibility);
		window.addEventListener("pagehide", flush);
		window.addEventListener("pageshow", resume);
		window.addEventListener("focus", resume);
		window.addEventListener("blur", flush);
		return () => {
			flush();
			document.removeEventListener("visibilitychange", visibility);
			window.removeEventListener("pagehide", flush);
			window.removeEventListener("pageshow", resume);
			window.removeEventListener("focus", resume);
			window.removeEventListener("blur", flush);
		};
	}, [detail]);
	const showImage = (item: CampaignItem | null, src: string, title: string) => {
		if (item)
			track("image_zoom", {
				project_id: item.id,
				project_name: title.slice(0, 100),
				image_name:
					src.split("/").pop()?.split(/[?#]/)[0]?.slice(0, 100) ?? "image",
			});
		setZoom({ src, title });
	};
	const filterBarRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef({
		active: false,
		moved: false,
		startX: 0,
		scrollLeft: 0,
	});
	const [isDragging, setIsDragging] = useState(false);

	useEventListener("mousemove", (event) => {
		const el = filterBarRef.current;
		if (!dragRef.current.active || !el) return;
		const dx = event.clientX - dragRef.current.startX;
		if (!dragRef.current.moved && Math.abs(dx) > 4) {
			dragRef.current.moved = true;
			setIsDragging(true);
		}
		if (dragRef.current.moved) {
			el.scrollLeft = dragRef.current.scrollLeft - dx;
		}
	});

	useEventListener("mouseup", () => {
		if (!dragRef.current.active) return;
		dragRef.current.active = false;
		setIsDragging(false);
		if (dragRef.current.moved) {
			window.setTimeout(() => {
				dragRef.current.moved = false;
			}, 0);
		}
	});

	const handleFilterMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
		const el = filterBarRef.current;
		if (!el || event.button !== 0) return;
		dragRef.current = {
			active: true,
			moved: false,
			startX: event.clientX,
			scrollLeft: el.scrollLeft,
		};
	};

	const handleFilterClickCapture = (
		event: React.MouseEvent<HTMLDivElement>,
	) => {
		if (!dragRef.current.moved) return;
		event.preventDefault();
		event.stopPropagation();
		dragRef.current.moved = false;
	};

	useEventListener("portfolio:jump-category", (event) => {
		const categoryId = (event as CustomEvent<string>).detail;
		if (!categoryId) return;
		setFilter("__all");
		window.requestAnimationFrame(() => {
			document
				.getElementById(`work-${categoryId}`)
				?.scrollIntoView({ behavior: "smooth", block: "start" });
		});
	});

	const activeFilter =
		filter === "__all" || w.categories.some((c) => c.id === filter)
			? filter
			: "__all";
	const visible = w.categories.filter(
		(c) => activeFilter === "__all" || c.id === activeFilter,
	);

	return (
		<section
			id="work"
			aria-labelledby="work-title"
			className="bg-white py-16 sm:py-24 lg:py-28"
		>
			<div className="wrap">
				<SectionHeading label={w.label} id="work-title" />

				<div className="mb-10 sm:mb-12">
					<p className="text-[16px] leading-[1.65] text-body sm:text-[17px]">
						{w.intro}
					</p>
					{/* biome-ignore lint/a11y/noStaticElementInteractions: Mouse drag-to-scroll wrapper around keyboard-accessible ToggleGroup tabs */}
					<div
						ref={filterBarRef}
						onMouseDown={handleFilterMouseDown}
						onClickCapture={handleFilterClickCapture}
						className={cn(
							"no-print no-scrollbar -mx-5 mt-6 touch-pan-x select-none overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0",
							isDragging ? "cursor-grabbing" : "cursor-grab",
						)}
					>
						<ToggleGroup
							value={[activeFilter]}
							onValueChange={(v) => setFilter(v[0] ?? "__all")}
							className="inline-flex w-max items-center gap-2"
							aria-label="Filter experience categories"
						>
							<ToggleGroupItem
								value="__all"
								className="h-10 flex-none cursor-pointer whitespace-nowrap rounded-full! border-0 bg-panel px-4 text-[13px] font-semibold text-body transition-colors hover:bg-line/70 hover:text-ink data-[pressed]:bg-ink data-[pressed]:text-white data-[pressed]:shadow-sm"
							>
								{w.all}
							</ToggleGroupItem>
							{w.categories.map((c, idx) => (
								<ToggleGroupItem
									key={c.id}
									value={c.id}
									className="h-10 flex-none cursor-pointer whitespace-nowrap rounded-full! border-0 bg-panel px-4 text-[13px] font-semibold text-body transition-colors hover:bg-line/70 hover:text-ink data-[pressed]:bg-ink data-[pressed]:text-white data-[pressed]:shadow-sm"
								>
									<span className="mr-1.5 text-[11.5px] font-bold opacity-55 tabular-nums">
										0{idx + 1}
									</span>
									{c.label}
									<span className="ml-1.5 text-[11px] font-semibold opacity-50 tabular-nums">
										{c.campaigns.length}
									</span>
								</ToggleGroupItem>
							))}
						</ToggleGroup>
					</div>
				</div>

				<div className="space-y-16 sm:space-y-20">
					{visible.map((cat) => {
						const catNumber = String(
							w.categories.findIndex((c) => c.id === cat.id) + 1,
						).padStart(2, "0");
						const count = cat.campaigns.length;
						return (
							<div key={cat.id} id={`work-${cat.id}`} className="scroll-mt-24">
								<div className="mb-6 flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-end sm:justify-between">
									<div>
										<div className="flex items-center gap-3">
											<span className="rounded-md bg-brand px-2.5 py-1 text-xs font-extrabold tracking-wide text-white tabular-nums">
												{catNumber}
											</span>
											<h3 className="text-xl font-extrabold tracking-[-0.02em] text-ink sm:text-2xl">
												{cat.headline}
											</h3>
										</div>
										<p className="mt-2 text-[15px] leading-[1.65] text-body">
											{cat.description}
										</p>
									</div>
								</div>

								{cat.layout === "modal-cards" ? (
									<div
										className={cn(
											"grid gap-5 md:grid-cols-2",
											count !== 4 && "lg:grid-cols-3",
										)}
									>
										{cat.campaigns.map((camp) => (
											<CompactModalCard
												key={camp.id}
												item={camp}
												onOpenDetail={(selected) => setDetail(selected)}
											/>
										))}
									</div>
								) : cat.layout === "stacked" ? (
									<div className="space-y-5">
										{cat.campaigns.map((camp) => (
											<CampaignCard
												key={camp.id}
												item={camp}
												wide={true}
												onZoom={(src, title) => showImage(camp, src, title)}
												onOpenDetail={(selected) => setDetail(selected)}
											/>
										))}
									</div>
								) : cat.layout === "featured-first" && count > 1 ? (
									<div className="space-y-5">
										<CampaignCard
											item={cat.campaigns[0]}
											wide={true}
											onZoom={(src, title) =>
												showImage(cat.campaigns[0], src, title)
											}
											onOpenDetail={(selected) => setDetail(selected)}
										/>
										<div className="grid gap-5 md:grid-cols-2">
											{cat.campaigns.slice(1).map((camp) => (
												<CampaignCard
													key={camp.id}
													item={camp}
													wide={false}
													spacious={true}
													onZoom={(src, title) => showImage(camp, src, title)}
													onOpenDetail={(selected) => setDetail(selected)}
												/>
											))}
										</div>
									</div>
								) : (
									<div
										className={cn(
											"grid gap-5",
											count === 1
												? "grid-cols-1"
												: count === 2
													? "lg:grid-cols-2"
													: "md:grid-cols-2 lg:grid-cols-3",
										)}
									>
										{cat.campaigns.map((camp) => (
											<CampaignCard
												key={camp.id}
												item={camp}
												wide={count === 1}
												spacious={count === 2}
												onZoom={(src, title) => showImage(camp, src, title)}
												onOpenDetail={(selected) => setDetail(selected)}
											/>
										))}
									</div>
								)}
							</div>
						);
					})}
				</div>
			</div>

			{/* Booth planning & media detail modal */}
			<CampaignDetailModal
				item={detail}
				onClose={() => setDetail(null)}
				onZoom={(src, title) => showImage(detail, src, title)}
			/>

			{/* Lightbox for expanding campaign creatives */}
			<Dialog open={Boolean(zoom)} onOpenChange={(o) => !o && setZoom(null)}>
				<DialogContent className="max-h-[calc(100dvh-2rem)] max-w-4xl gap-0 overflow-hidden rounded-2xl border-0 bg-ink p-2 sm:max-w-4xl [&>button:last-child]:top-3 [&>button:last-child]:right-3 [&>button:last-child]:bg-black/65 [&>button:last-child]:text-white [&>button:last-child]:opacity-100">
					<DialogTitle className="sr-only">
						{zoom?.title ?? "Campaign visual"}
					</DialogTitle>
					{zoom && (
						<img
							src={asset(zoom.src)}
							alt={zoom.title}
							className="max-h-[calc(100dvh-4rem)] w-full rounded-xl object-contain"
						/>
					)}
				</DialogContent>
			</Dialog>
		</section>
	);
}
