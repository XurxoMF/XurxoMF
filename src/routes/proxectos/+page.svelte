<script lang="ts">
	import type { PageProps } from "./$types";

	import { publicProjects } from "#lib/data/projects.ts";
	import { contentReveal, contentRevealEach } from "#lib/motion/content-reveal.ts";
	import SeoHead from "#lib/seo-head.svelte";
	import ListPagination from "#lib/site/list-pagination.svelte";

	import * as m from "#lib/paraglide/messages.js";

	import * as ContactBanner from "#lib/components/site/contact-banner/index.ts";
	import * as ProjectCard from "#lib/components/site/project-card/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	let { data }: PageProps = $props();
	let { page, lastPage, perPage, total, start, end } = $derived(data.pagination);
	let visibleProjects = $derived(publicProjects.slice(start, end));
</script>

<SeoHead title={m.projects_meta_title()} description={m.projects_meta_description()} image="/images/projects/vs-launcher/main.webp" />

<div class="mx-auto w-full max-w-6xl px-6">
	<section class="py-20 lg:py-28" aria-labelledby="projects-heading">
		<div {@attach contentReveal({ steps: [{ target: "children", direction: "left", stagger: 0.1 }], start: "top 92%" })} class="max-w-3xl">
			<p class="text-sm font-semibold tracking-widest text-primary uppercase">{m.projects_kicker()}</p>
			<Typography.H1 id="projects-heading" class="mt-4">{m.projects_title()}</Typography.H1>
			<Typography.Leading class="mt-5 max-w-2xl text-muted-foreground">
				{m.projects_description()}
			</Typography.Leading>
			<p class="mt-6 text-sm font-medium text-muted-foreground">{m.projects_count({ count: total })}</p>
		</div>

		{#if total > 0}
			<div
				id="lista-proxectos"
				{@attach contentRevealEach({ target: "children", stagger: 0.08 })}
				class="mt-12 grid scroll-mt-24 gap-6 md:grid-cols-2 lg:grid-cols-3"
			>
				{#each visibleProjects as project, index (project.title)}
					<ProjectCard.Root {project} number={start + index + 1} />
				{/each}
			</div>

			{#if lastPage > 1}
				<div {@attach contentReveal({ steps: [{ target: "children", stagger: 0.08 }] })} class="mt-12 grid gap-4 border-t pt-8">
					<p class="text-center text-sm text-muted-foreground" aria-live="polite">
						{m.projects_range({ start: start + 1, end, total })}
					</p>

					<ListPagination current={page} {lastPage} {perPage} {total} />
				</div>
			{/if}
		{:else}
			<p class="mt-12 rounded-xl border border-dashed p-8 text-center text-muted-foreground">{m.projects_empty()}</p>
		{/if}
	</section>

	<ContactBanner.Root />
</div>
