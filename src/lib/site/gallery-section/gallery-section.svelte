<script lang="ts">
	import * as Typography from "#lib/components/ui/typography/index.ts";

	type GalleryImage = { src: string; alt: string; featured?: boolean };

	let { kicker, title, description, images }: { kicker: string; title: string; description?: string; images: GalleryImage[] } = $props();
</script>

<section class="py-20 lg:py-28">
	<div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
		<div>
			<p
				data-content-reveal-heading
				class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{kicker}
			</p>
			<Typography.H2
				data-content-reveal-heading
				class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{title}
			</Typography.H2>
		</div>
		{#if description}<Typography.P
				data-content-reveal-description
				class="max-w-sm animate-reveal-in text-sm text-muted-foreground animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			>
				{description}
			</Typography.P>{/if}
	</div>

	<div class="mt-12 grid gap-4 lg:grid-cols-2">
		{#each images as image (image.src)}
			<figure
				data-content-reveal-image
				class="animate-reveal-in overflow-hidden rounded-xl border bg-card fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
				class:lg:col-span-2={image.featured}
			>
				<img src={image.src} alt={image.alt} loading="lazy" class="aspect-video w-full object-cover" />
			</figure>
		{/each}
	</div>
</section>
