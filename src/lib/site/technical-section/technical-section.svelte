<script lang="ts">
	import type { Snippet } from "svelte";

	import * as Typography from "#lib/components/ui/typography/index.ts";

	let {
		kicker,
		title,
		description,
		image,
		imageAlt,
		imageFit = "cover",
		caption,
		reverse = false,
		children
	}: {
		kicker: string;
		title: string;
		description: string;
		image: string;
		imageAlt: string;
		imageFit?: "cover" | "contain";
		caption?: string;
		reverse?: boolean;
		children?: Snippet;
	} = $props();
</script>

<section class="grid items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-28">
	<figure
		data-content-reveal-media
		class:lg:order-2={reverse}
		class={[
			"overflow-hidden rounded-2xl border bg-card shadow-xl lg:sticky lg:top-24 lg:self-start",
			"animate-reveal-in fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6",
			reverse ? "lg:slide-in-from-right-12" : "lg:slide-in-from-left-12"
		]}
	>
		<img
			src={image}
			alt={imageAlt}
			loading="lazy"
			class="aspect-video w-full"
			class:object-cover={imageFit === "cover"}
			class:object-contain={imageFit === "contain"}
		/>
		{#if caption}<figcaption class="border-t px-5 py-3 text-sm text-muted-foreground">{caption}</figcaption>{/if}
	</figure>

	<div class:lg:order-1={reverse}>
		<p
			data-content-reveal-copy
			class={[
				"text-sm font-semibold tracking-widest text-primary uppercase",
				"animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6",
				reverse ? "lg:slide-in-from-left-12" : "lg:slide-in-from-right-12"
			]}
		>
			{kicker}
		</p>
		<Typography.H2
			data-content-reveal-copy
			class={[
				"mt-4 border-0",
				"animate-reveal-in animation-delay-220 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6",
				reverse ? "lg:slide-in-from-left-12" : "lg:slide-in-from-right-12"
			]}
		>
			{title}
		</Typography.H2>
		<Typography.P
			data-content-reveal-copy
			class={[
				"mt-5 text-muted-foreground",
				"animate-reveal-in animation-delay-320 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6",
				reverse ? "lg:slide-in-from-left-12" : "lg:slide-in-from-right-12"
			]}
		>
			{description}
		</Typography.P>
		{#if children}<div
				data-content-reveal-extras
				class={[
					"mt-8",
					"animate-reveal-in animation-delay-240 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6",
					reverse ? "lg:slide-in-from-left-12" : "lg:slide-in-from-right-12"
				]}
			>
				{@render children()}
			</div>{/if}
	</div>
</section>
