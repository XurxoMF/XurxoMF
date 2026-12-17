<script lang="ts" module>
	import type { HTMLAttributes } from "svelte/elements";
	import type { WithElementRef } from "#lib/utils.ts";

	export type RootProps = WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement>;
</script>

<script lang="ts">
	import * as m from "#lib/paraglide/messages.js";

	import { cn } from "#lib/utils.ts";
	import { contentReveal } from "#lib/motion/content-reveal.ts";

	import * as Button from "#lib/components/ui/button/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	let { ref = $bindable(null), class: className, ...restProps }: RootProps = $props();
</script>

<section bind:this={ref} data-slot="ac2-banner" class={cn("mx-auto w-full max-w-6xl px-6 pt-20 lg:pt-28", className)} {...restProps}>
	<div class="grid overflow-hidden rounded-[2rem] bg-[#2960ba] text-white shadow-xl shadow-black/5 lg:grid-cols-[0.75fr_1.25fr]">
		<a
			{@attach contentReveal({ direction: "left" })}
			data-content-reveal-logo
			href="https://ac2.es/"
			target="_blank"
			rel="external noreferrer"
			aria-label={m.ac2_visit_label()}
			class="grid min-h-64 place-items-center border-b border-white/20 p-8 transition-colors hover:bg-white/10 lg:border-r lg:border-b-0"
		>
			<img src="/images/brands/atlantic-logo.webp" alt="Atlantic AC2" width="512" height="512" loading="lazy" class="h-auto w-full max-w-56" />
		</a>

		<div class="p-8 sm:p-10 lg:p-12">
			<p
				{@attach contentReveal({ direction: "right", delay: 0.12 })}
				data-content-reveal-copy
				class="text-sm font-semibold tracking-widest text-white/65 uppercase"
			>
				{m.ac2_kicker()}
			</p>
			<Typography.H2 {@attach contentReveal({ direction: "right", delay: 0.22 })} data-content-reveal-copy class="mt-4 border-0 text-white">
				{m.ac2_title()}
			</Typography.H2>
			<Typography.P {@attach contentReveal({ direction: "right", delay: 0.32 })} data-content-reveal-copy class="mt-5 max-w-2xl text-white/75">
				{m.ac2_description()}
			</Typography.P>
			<a
				{@attach contentReveal({ direction: "right", delay: 0.42 })}
				data-content-reveal-copy
				href="https://ac2.es/"
				target="_blank"
				rel="external noreferrer"
				class={Button.rootVariants({ size: "lg", class: "mt-7" })}
			>
				{m.ac2_action()}
			</a>
		</div>
	</div>
</section>
