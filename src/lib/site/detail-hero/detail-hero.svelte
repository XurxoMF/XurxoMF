<script lang="ts">
	import type { Snippet } from "svelte";

	import * as Typography from "#lib/components/ui/typography/index.ts";

	let {
		image,
		imageAlt = "",
		imagePosition = "center",
		title,
		lead,
		description,
		badges,
		actions
	}: {
		image: string;
		imageAlt?: string;
		imagePosition?: string;
		title: string;
		lead: string;
		description: string;
		badges?: Snippet;
		actions?: Snippet;
	} = $props();
</script>

<section class="relative isolate min-h-[calc(100svh-4rem)] overflow-clip bg-white text-black dark:bg-black dark:text-white">
	<img src={image} alt={imageAlt} fetchpriority="high" class="absolute inset-0 -z-30 size-full object-cover" style:object-position={imagePosition} />
	<div class="absolute inset-0 -z-20 bg-white/55 dark:bg-black/55" aria-hidden="true"></div>
	<div
		class="absolute inset-0 -z-20 bg-linear-to-r from-white/95 via-white/70 to-white/25 dark:from-black/95 dark:via-black/70 dark:to-black/25"
		aria-hidden="true"
	></div>
	<div
		class="absolute inset-0 -z-20 bg-linear-to-t from-white/60 via-transparent to-white/25 dark:from-black/60 dark:to-black/25"
		aria-hidden="true"
	></div>

	<div class="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl items-center px-6 py-20 lg:py-28">
		<div class="max-w-3xl">
			{#if badges}
				<div
					data-content-reveal-badges
					class="mb-7 flex animate-reveal-in flex-wrap gap-2 fade-in-0 reveal-from-top-92 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{@render badges()}
				</div>
			{/if}

			<Typography.H1
				data-content-reveal
				class="max-w-3xl animate-reveal-in text-5xl tracking-[-0.055em] text-black animation-delay-100 fade-in-0 reveal-from-top-92 max-lg:slide-in-from-bottom-6 sm:text-6xl lg:text-7xl lg:slide-in-from-left-12 dark:text-white"
			>
				{title}
			</Typography.H1>
			<Typography.Leading
				data-content-reveal
				class="mt-6 max-w-2xl animate-reveal-in text-2xl font-semibold text-black animation-delay-200 fade-in-0 reveal-from-top-92 max-lg:slide-in-from-bottom-6 sm:text-4xl lg:slide-in-from-left-12 dark:text-white"
			>
				{lead}
			</Typography.Leading>
			<Typography.P
				data-content-reveal
				class="mt-6 max-w-2xl animate-reveal-in text-lg text-black/75 animation-delay-300 fade-in-0 reveal-from-top-92 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12 dark:text-white/75"
			>
				{description}
			</Typography.P>

			{#if actions}
				<div
					data-content-reveal-actions
					class="mt-9 flex animate-reveal-in flex-wrap gap-3 animation-delay-400 fade-in-0 reveal-from-top-92 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{@render actions()}
				</div>
			{/if}
		</div>
	</div>
</section>
