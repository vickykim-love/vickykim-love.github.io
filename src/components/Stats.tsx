import { ArrowUpRightIcon } from "lucide-react";
import CountUp from "@/components/CountUp";
import { useLang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function Stats() {
	const { t } = useLang();

	const handleJump = (categoryId: string) => {
		window.dispatchEvent(
			new CustomEvent<string>("portfolio:jump-category", {
				detail: categoryId,
			}),
		);
	};

	return (
		<section
			aria-label={t.statsHeader.eyebrow}
			className="bg-ink py-12 sm:py-16"
		>
			<div className="wrap">
				<div className="mb-7 flex flex-col gap-1.5 sm:mb-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
					<div className="inline-flex items-center gap-2.5">
						<span aria-hidden className="h-3.5 w-1 rounded-full bg-brand" />
						<h2 className="text-xs font-extrabold tracking-[0.14em] text-white/80 uppercase">
							{t.statsHeader.eyebrow}
						</h2>
					</div>
					<p className="text-[13.5px] leading-relaxed text-white/60 break-keep">
						{t.statsHeader.subtitle}
					</p>
				</div>

				<div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
					{t.stats.map((s, i) => (
						<button
							key={s.categoryId}
							type="button"
							onClick={() => handleJump(s.categoryId)}
							className={cn(
								"group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:p-6",
								i < 3 ? "lg:col-span-2" : "lg:col-span-3",
								i === 4 && "sm:col-span-2 lg:col-span-3",
							)}
						>
							<div>
								<div className="flex items-center justify-between gap-3">
									<div className="inline-flex items-center gap-2">
										<span className="rounded bg-brand/20 px-1.5 py-0.5 text-[11px] font-extrabold tracking-wide text-brand tabular-nums">
											{s.categoryNumber}
										</span>
										<span className="text-xs font-semibold tracking-wide text-white/75">
											{s.category}
										</span>
									</div>
									<ArrowUpRightIcon
										aria-hidden
										className="size-4 shrink-0 text-white/35 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
									/>
								</div>

								<p className="display mt-4 text-[clamp(32px,3.6vw,44px)] leading-none font-black tracking-tight text-white tabular-nums">
									{s.prefix && <span className="text-brand">{s.prefix}</span>}
									<CountUp
										to={s.value}
										decimals={s.decimals ?? 0}
										delay={i * 0.08}
										duration={1.5}
										easing="spring"
									/>
									{s.suffix && <span className="text-brand">{s.suffix}</span>}
								</p>
							</div>

							<div className="mt-3.5 border-t border-white/8 pt-3.5">
								<p className="text-[14.5px] leading-snug font-bold text-white break-keep">
									{s.label}
								</p>
								<p className="mt-1.5 text-[13px] leading-[1.55] text-white/65 break-keep">
									{s.context}
								</p>
							</div>
						</button>
					))}
				</div>
			</div>
		</section>
	);
}
