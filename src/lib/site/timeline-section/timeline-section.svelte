<script lang="ts">
	import * as Timeline from "#lib/components/ui/timeline/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	type Event = { date: string; title: string; description: string };

	let { kicker, title, description, events }: { kicker: string; title: string; description?: string; events: Event[] } = $props();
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
			class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{title}
		</Typography.H2>
		{#if description}<Typography.P
				data-content-reveal-heading
				class="mt-5 animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{description}
			</Typography.P>{/if}
	</div>
	<div>
		<Timeline.Root role="list">
			{#each events as event (event.title)}
				<Timeline.Item class="animate-reveal-in fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12" role="listitem">
					<Timeline.Separator aria-hidden="true" />
					<Timeline.Content>
						<Timeline.Date>{event.date}</Timeline.Date>
						<Timeline.Title>{event.title}</Timeline.Title>
						<Timeline.Description>{event.description}</Timeline.Description>
					</Timeline.Content>
				</Timeline.Item>
			{/each}
		</Timeline.Root>
	</div>
</section>
