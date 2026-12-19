<script lang="ts">
	import type { Snippet } from "svelte";

	import * as Typography from "#lib/components/ui/typography/index.ts";

	let {
		kicker,
		title,
		description,
		animateBody = true,
		children
	}: { kicker: string; title: string; description?: string; animateBody?: boolean; children: Snippet } = $props();
</script>

<section class="grid gap-12 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:py-28">
	<div class="lg:sticky lg:top-24 lg:self-start">
		<p
			data-content-reveal-heading
			class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{kicker}
		</p>
		<Typography.H2
			data-content-reveal-heading
			class="mt-4 animate-reveal-in border-0 animation-delay-110 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{title}
		</Typography.H2>
		{#if description}<Typography.P
				data-content-reveal-heading
				class="mt-5 animate-reveal-in text-muted-foreground animation-delay-220 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{description}
			</Typography.P>{/if}
	</div>
	<div
		class={[
			animateBody && "animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
		]}
		data-content-reveal-body
	>
		{@render children()}
	</div>
</section>
