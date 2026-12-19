<script lang="ts">
	import * as Typography from "#lib/components/ui/typography/index.ts";

	type Step = { title: string; description: string };

	let { kicker, title, description, steps }: { kicker: string; title: string; description?: string; steps: Step[] } = $props();
</script>

<section class="py-20 lg:py-28">
	<div class="mx-auto max-w-3xl text-center">
		<p
			data-content-reveal-heading
			class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
		>
			{kicker}
		</p>
		<Typography.H2
			data-content-reveal-heading
			class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
		>
			{title}
		</Typography.H2>
		{#if description}<Typography.P
				data-content-reveal-heading
				class="mx-auto mt-5 max-w-2xl animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
			>
				{description}
			</Typography.P>{/if}
	</div>

	<ol
		class="relative mt-14 grid gap-8 text-center"
		class:md:grid-cols-2={steps.length === 4}
		class:lg:grid-cols-4={steps.length === 4}
		class:md:grid-cols-3={steps.length === 3}
	>
		{#each steps as step, index (step.title)}
			<li
				data-content-reveal-step
				class={[
					"relative",
					"animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6",
					steps.length === 4
						? "md:max-lg:nth-[2n]:animation-delay-120 lg:nth-[4n]:animation-delay-360 lg:nth-[4n+2]:animation-delay-120 lg:nth-[4n+3]:animation-delay-240"
						: steps.length === 3
							? "md:nth-[3n]:animation-delay-240 md:nth-[3n+2]:animation-delay-120"
							: ""
				]}
			>
				{#if index < steps.length - 1}
					<div
						class="pointer-events-none absolute top-7 left-1/2 hidden w-[calc(100%+2rem)] border-t border-dashed lg:block"
						aria-hidden="true"
					></div>
				{/if}
				<div
					class="relative mx-auto grid size-14 place-items-center rounded-full border bg-background font-mono text-lg font-semibold text-primary shadow-sm"
				>
					{String(index + 1).padStart(2, "0")}
				</div>
				<h3 class="mt-6 text-xl font-semibold">{step.title}</h3>
				<p class="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
			</li>
		{/each}
	</ol>
</section>
