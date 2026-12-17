<script lang="ts">
	import type { Snippet } from "svelte";
	import { contentReveal } from "#lib/motion/content-reveal.ts";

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
		{@attach contentReveal({ direction: reverse ? "right" : "left" })}
		data-content-reveal-media
		class:lg:order-2={reverse}
		class="overflow-hidden rounded-2xl border bg-card shadow-xl lg:sticky lg:top-24 lg:self-start"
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
			{@attach contentReveal({ direction: reverse ? "left" : "right", delay: 0.12 })}
			data-content-reveal-copy
			class="text-sm font-semibold tracking-widest text-primary uppercase"
		>
			{kicker}
		</p>
		<Typography.H2 {@attach contentReveal({ direction: reverse ? "left" : "right", delay: 0.22 })} data-content-reveal-copy class="mt-4 border-0">
			{title}
		</Typography.H2>
		<Typography.P
			{@attach contentReveal({ direction: reverse ? "left" : "right", delay: 0.32 })}
			data-content-reveal-copy
			class="mt-5 text-muted-foreground"
		>
			{description}
		</Typography.P>
		{#if children}<div {@attach contentReveal({ direction: reverse ? "left" : "right", delay: 0.24 })} data-content-reveal-extras class="mt-8">
				{@render children()}
			</div>{/if}
	</div>
</section>
