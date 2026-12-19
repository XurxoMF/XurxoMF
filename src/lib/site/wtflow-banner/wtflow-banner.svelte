<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "#lib/utils.ts";

	export type RootProps = WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>;
</script>

<script lang="ts">
	import * as m from "#lib/paraglide/messages.js";

	import { cn } from "#lib/utils.ts";

	import * as Button from "#lib/components/ui/button/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	let { ref = $bindable(null), class: className, ...restProps }: RootProps = $props();
</script>

<section bind:this={ref} data-slot="wtflow-banner" class={cn("mx-auto w-full max-w-6xl px-6 pt-20 lg:pt-28", className)} {...restProps}>
	<div class="grid overflow-clip rounded-[2rem] bg-[#f9d241] text-black shadow-xl shadow-black/5 lg:grid-cols-[0.75fr_1.25fr]">
		<a
			data-content-reveal-logo
			href="https://wtflow.gal/"
			target="_blank"
			rel="external noreferrer"
			aria-label={m.wtflow_visit_label()}
			class="grid min-h-64 animate-reveal-in place-items-center border-b border-black/15 p-8 transition-colors fade-in-0 reveal-from-top-90 hover:bg-white/15 max-lg:slide-in-from-bottom-6 lg:border-r lg:border-b-0 lg:slide-in-from-left-12"
		>
			<img src="/images/brands/wtflow-logo.webp" alt="What The Flow" width="400" height="212" loading="lazy" class="h-auto w-full max-w-64" />
		</a>

		<div class="p-8 sm:p-10 lg:p-12">
			<p
				data-content-reveal-copy
				class="animate-reveal-in text-sm font-semibold tracking-widest text-black/60 uppercase animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.wtflow_kicker()}
			</p>
			<Typography.H2
				data-content-reveal-copy
				class="mt-4 animate-reveal-in border-0 text-black animation-delay-220 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.wtflow_title()}
			</Typography.H2>
			<Typography.P
				data-content-reveal-copy
				class="mt-5 max-w-2xl animate-reveal-in text-black/70 animation-delay-320 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.wtflow_description()}
			</Typography.P>
			<a
				data-content-reveal-copy
				href="https://wtflow.gal/"
				target="_blank"
				rel="external noreferrer"
				class={[
					Button.rootVariants({ size: "lg", class: "mt-7 transition-colors" }),
					"animate-reveal-in animation-delay-420 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				]}
			>
				{m.wtflow_action()}
			</a>
		</div>
	</div>
</section>
