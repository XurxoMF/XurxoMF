<script lang="ts">
	import { page } from "$app/state";
	import { SvelteURLSearchParams } from "svelte/reactivity";

	import { contentReveal } from "#lib/motion/content-reveal.ts";

	import { ChevronLeftIcon, ChevronRightIcon } from "#lib/icons.ts";
	import * as m from "#lib/paraglide/messages.js";

	import * as Button from "#lib/components/ui/button/index.ts";
	import * as Pagination from "#lib/components/ui/pagination/index.ts";

	let { current, lastPage, perPage, total }: { current: number; lastPage: number; perPage: number; total: number } = $props();

	function pageHref(targetPage: number) {
		const params = new SvelteURLSearchParams(page.url.search);
		params.set("paxina", String(targetPage));
		return `?${params}`;
	}
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- Query-only links keep the current localized pathname and base path. -->
<Pagination.Root {@attach contentReveal({ delay: 0.08 })} count={total} {perPage} page={current}>
	{#snippet children({ pages })}
		<Pagination.Content>
			<Pagination.Item>
				{#if current > 1}
					<a
						href={pageHref(current - 1)}
						rel="prev"
						aria-label={m.urban_deer_previous()}
						class={Button.rootVariants({ variant: "ghost", size: "icon" })}
					>
						<ChevronLeftIcon />
					</a>
				{:else}
					<Pagination.Previous />
				{/if}
			</Pagination.Item>

			{#each pages as item (item.key)}
				<Pagination.Item>
					{#if item.type === "ellipsis"}
						<Pagination.Ellipsis />
					{:else}
						<a
							href={pageHref(item.value)}
							aria-current={item.value === current ? "page" : undefined}
							class={Button.rootVariants({ size: "icon", variant: item.value === current ? "outline" : "ghost" })}
						>
							{item.value}
						</a>
					{/if}
				</Pagination.Item>
			{/each}

			<Pagination.Item>
				{#if current < lastPage}
					<a href={pageHref(current + 1)} rel="next" aria-label={m.vivid_pine_next()} class={Button.rootVariants({ variant: "ghost", size: "icon" })}>
						<ChevronRightIcon />
					</a>
				{:else}
					<Pagination.Next />
				{/if}
			</Pagination.Item>
		</Pagination.Content>
	{/snippet}
</Pagination.Root>
