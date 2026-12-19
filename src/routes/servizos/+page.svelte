<script lang="ts">
	import { resolve } from "$app/paths";

	import type { PageProps } from "./$types";

	import { publicServices } from "#lib/data/services.ts";
	import SeoHead from "#lib/seo-head.svelte";
	import ListPagination from "#lib/site/list-pagination.svelte";
	import { toResolvablePath } from "#lib/site/routing.ts";

	import * as m from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";

	import * as ContactBanner from "#lib/site/contact-banner/index.ts";
	import * as Button from "#lib/components/ui/button/index.ts";
	import * as Card from "#lib/components/ui/card/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	let { data }: PageProps = $props();
	let { page, lastPage, perPage, total, start, end } = $derived(data.pagination);
	let visibleServices = $derived(publicServices.slice(start, end));
</script>

<SeoHead title={m.services_meta_title()} description={m.services_meta_description()} />

<div class="mx-auto w-full max-w-6xl px-6">
	<section class="py-20 lg:py-28" aria-labelledby="services-heading">
		<div class="max-w-3xl">
			<p
				class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{m.services_kicker()}
			</p>
			<Typography.H1
				id="services-heading"
				class="mt-4 animate-reveal-in animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{m.services_title()}
			</Typography.H1>
			<Typography.Leading
				class="mt-5 max-w-2xl animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{m.services_description()}
			</Typography.Leading>
			<p
				class="mt-6 animate-reveal-in text-sm font-medium text-muted-foreground animation-delay-300 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{m.services_count({ count: total })}
			</p>
		</div>

		<div id="lista-servizos" class="mt-12 grid scroll-mt-24 gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each visibleServices as service, index (service.href)}
				<Card.Root
					class="h-full animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6 md:max-lg:nth-[2n]:animation-delay-80 lg:nth-[3n]:animation-delay-160 lg:nth-[3n+2]:animation-delay-80"
				>
					<img src={service.image} alt="" width="1672" height="941" loading="lazy" decoding="async" class="aspect-video w-full object-cover" />
					<Card.Header>
						<Card.Action>
							<span class="font-mono text-sm text-primary">{String(start + index + 1).padStart(2, "0")}</span>
						</Card.Action>
						<Card.Title role="heading" aria-level={2}>{service.title}</Card.Title>
						<Card.Description>{service.shortDescription}</Card.Description>
					</Card.Header>
					<Card.Footer class="mt-auto justify-end">
						<a href={resolve(toResolvablePath(localizeHref(service.href)))} class={Button.rootVariants({ variant: "ghost", size: "sm" })}>
							{m.service_card_action()}
						</a>
					</Card.Footer>
				</Card.Root>
			{/each}
		</div>

		{#if lastPage > 1}
			<div class="mt-12 grid gap-4 border-t pt-8">
				<p class="animate-reveal-in text-center text-sm text-muted-foreground fade-in-0 reveal-from-top-90 slide-in-from-bottom-6" aria-live="polite">
					{m.services_range({ start: start + 1, end, total })}
				</p>

				<ListPagination current={page} {lastPage} {perPage} {total} />
			</div>
		{/if}
	</section>

	<ContactBanner.Root />
</div>
