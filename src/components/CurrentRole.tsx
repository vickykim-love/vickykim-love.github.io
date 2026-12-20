import { ArrowUpRightIcon } from "lucide-react";
import { RichText, SectionHeading } from "@/components/primitives";
import { asset } from "@/content/site";
import { useLang } from "@/i18n/LanguageProvider";

export function CurrentRole() {
	const { t } = useLang();
	const r = t.role;
	return (
		<section
			id="role"
			aria-labelledby="role-title"
			className="bg-panel py-20 sm:py-28"
		>
			<div className="wrap">
				<SectionHeading label={r.label} id="role-title" />

				<div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
					{/* LEFT: role highlights */}
					<div className="order-2 lg:order-1">
						<h3 className="mb-5 text-sm font-bold text-ink">
							{r.highlightsLabel}
						</h3>
						<ul className="grid gap-3">
							{r.highlights.map((h) => (
								<li
									key={h.title}
									className="rounded-xl border border-line bg-white px-5 py-4.5"
								>
									<div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
										<h4 className="text-[15.5px] font-bold tracking-[-0.01em] text-ink">
											{h.title}
										</h4>
										{h.metric && (
											<span className="text-xs font-bold text-brand tabular-nums">
												{h.metric}
											</span>
										)}
									</div>
									<p className="mt-2 text-[14.5px] leading-[1.68] text-body">
										<RichText
											text={h.body}
											strongClassName="font-semibold text-ink"
										/>
									</p>
								</li>
							))}
						</ul>
					</div>

					{/* RIGHT: role summary, sticky on desktop */}
					<div className="order-1 lg:order-2">
						<div className="lg:sticky lg:top-28">
							<h3 className="display whitespace-pre-line text-[clamp(28px,3.4vw,38px)] leading-[1.12] font-black text-ink">
								{r.title}
								<span className="mt-1.5 block text-brand">{r.company}</span>
							</h3>
							<p className="mt-4 text-[13px] font-semibold tracking-[0.06em] text-subtle uppercase [:lang(ko)_&]:tracking-normal">
								{r.meta}
							</p>
							<div className="mt-6 max-w-[46ch] space-y-4 text-[15.5px] leading-[1.75] text-body">
								{r.summary.map((p) => (
									<p key={p}>
										<RichText text={p} />
									</p>
								))}
							</div>
						</div>
					</div>
				</div>

				{/* Brands */}
				<h3 className="mt-16 mb-5 text-sm font-bold text-ink sm:mt-20">
					{r.brandsLabel}
				</h3>
				<ul className="grid gap-4 md:grid-cols-3">
					{r.brands.map((b) => (
						<li
							key={b.name}
							className="flex flex-col rounded-2xl border border-line bg-white p-6"
						>
							<div className="flex items-start justify-between gap-4">
								<div className="min-w-0">
									<h4 className="text-lg font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
										{b.name}
									</h4>
									<p className="mt-1 text-sm font-semibold text-brand">
										{b.tag}
									</p>
								</div>
								{b.logo && (
									<img
										src={asset(b.logo)}
										alt={`${b.name} logo`}
										loading="lazy"
										className="size-11 shrink-0 rounded-full object-contain shadow-[0_2px_8px_rgb(0_0_0/0.06)]"
									/>
								)}
							</div>
							<p className="mt-3 flex-1 text-[15px] leading-[1.65] text-body">
								{b.body}
							</p>
							{b.href && (
								<a
									href={b.href}
									target="_blank"
									rel="noopener noreferrer"
									className="group mt-5 inline-flex w-fit items-center gap-1 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
								>
									{b.linkLabel}
									<ArrowUpRightIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</a>
							)}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
