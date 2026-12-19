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

<section bind:this={ref} data-slot="ac2-banner" class={cn("mx-auto w-full max-w-6xl px-6 pt-20 lg:pt-28", className)} {...restProps}>
	<div class="grid overflow-clip rounded-[2rem] bg-[#2960ba] text-white shadow-xl shadow-black/5 lg:grid-cols-[0.75fr_1.25fr]">
		<a
			data-content-reveal-logo
			href="https://ac2.es/"
			target="_blank"
			rel="external noreferrer"
			aria-label={m.ac2_visit_label()}
			class="grid min-h-64 animate-reveal-in place-items-center border-b border-white/20 p-8 transition-colors fade-in-0 reveal-from-top-90 hover:bg-white/10 max-lg:slide-in-from-bottom-6 lg:border-r lg:border-b-0 lg:slide-in-from-left-12"
		>
			<img src="/images/brands/atlantic-logo.webp" alt="Atlantic AC2" width="512" height="512" loading="lazy" class="h-auto w-full max-w-56" />
		</a>

		<div class="p-8 sm:p-10 lg:p-12">
			<p
				data-content-reveal-copy
				class="animate-reveal-in text-sm font-semibold tracking-widest text-white/65 uppercase animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.ac2_kicker()}
			</p>
			<Typography.H2
				data-content-reveal-copy
				class="mt-4 animate-reveal-in border-0 text-white animation-delay-220 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.ac2_title()}
			</Typography.H2>
			<Typography.P
				data-content-reveal-copy
				class="mt-5 max-w-2xl animate-reveal-in text-white/75 animation-delay-320 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{m.ac2_description()}
			</Typography.P>
			<a
				data-content-reveal-copy
				href="https://ac2.es/"
				target="_blank"
				rel="external noreferrer"
				class={[
					Button.rootVariants({ size: "lg", class: "mt-7 transition-colors" }),
					"animate-reveal-in animation-delay-420 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				]}
			>
				{m.ac2_action()}
			</a>
		</div>
	</div>
</section>
