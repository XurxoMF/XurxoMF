<script lang="ts">
	import { publicProjects } from "#lib/data/projects.ts";
	import SeoHead from "#lib/seo-head.svelte";
	import * as m from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";

	import * as ContactBanner from "#lib/site/contact-banner/index.ts";
	import * as DetailHero from "#lib/site/detail-hero/index.ts";
	import * as DualPathSection from "#lib/site/dual-path-section/index.ts";
	import * as FaqSection from "#lib/site/faq-section/index.ts";
	import * as ProblemSection from "#lib/site/problem-section/index.ts";
	import * as ProjectCard from "#lib/site/project-card/index.ts";
	import * as ServiceOverview from "#lib/site/service-overview/index.ts";
	import * as WorkflowSection from "#lib/site/workflow-section/index.ts";
	import * as Badge from "#lib/components/ui/badge/index.ts";
	import * as Card from "#lib/components/ui/card/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	const purchaseElements = [
		{ title: m.service_ecommerce_purchase_catalogue_title(), description: m.service_ecommerce_purchase_catalogue_description() },
		{ title: m.service_ecommerce_purchase_product_title(), description: m.service_ecommerce_purchase_product_description() },
		{ title: m.service_ecommerce_purchase_checkout_title(), description: m.service_ecommerce_purchase_checkout_description() },
		{ title: m.service_ecommerce_purchase_orders_title(), description: m.service_ecommerce_purchase_orders_description() }
	];
	const startingPaths = [
		{
			label: m.service_ecommerce_new_label(),
			title: m.service_ecommerce_new_title(),
			description: m.service_ecommerce_new_description(),
			points: [m.service_ecommerce_new_point_1(), m.service_ecommerce_new_point_2(), m.service_ecommerce_new_point_3()]
		},
		{
			label: m.service_ecommerce_existing_label(),
			title: m.service_ecommerce_existing_title(),
			description: m.service_ecommerce_existing_description(),
			points: [m.service_ecommerce_existing_point_1(), m.service_ecommerce_existing_point_2(), m.service_ecommerce_existing_point_3()]
		}
	];
	const steps = [
		{ title: m.service_ecommerce_step_1_title(), description: m.service_ecommerce_step_1_description() },
		{ title: m.service_ecommerce_step_2_title(), description: m.service_ecommerce_step_2_description() },
		{ title: m.service_ecommerce_step_3_title(), description: m.service_ecommerce_step_3_description() },
		{ title: m.service_ecommerce_step_4_title(), description: m.service_ecommerce_step_4_description() }
	];
	const faqs = [
		{ question: m.service_ecommerce_faq_1_question(), answer: m.service_ecommerce_faq_1_answer() },
		{ question: m.service_ecommerce_faq_2_question(), answer: m.service_ecommerce_faq_2_answer() },
		{ question: m.service_ecommerce_faq_3_question(), answer: m.service_ecommerce_faq_3_answer() },
		{ question: m.service_ecommerce_faq_4_question(), answer: m.service_ecommerce_faq_4_answer() },
		{ question: m.service_ecommerce_faq_5_question(), answer: m.service_ecommerce_faq_5_answer() },
		{ question: m.service_ecommerce_faq_6_question(), answer: m.service_ecommerce_faq_6_answer() }
	];
	const relatedProjects = publicProjects.filter((project) => ["/proxectos/liporca", "/proxectos/power-natural-life"].includes(project.href ?? ""));
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Service",
				name: m.service_ecommerce_title(),
				description: m.service_ecommerce_meta_description(),
				url: new URL(localizeHref("/servizos/tendas-online"), "https://xurxomf.com").href,
				provider: { "@type": "ProfessionalService", "@id": "https://xurxomf.com/#business", name: "XurxoMF" },
				areaServed: m.service_area_development()
			},
			{
				"@type": "FAQPage",
				mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }))
			}
		]
	};
</script>

{#snippet heroBadges()}
	<Badge.Root variant="secondary">{m.detail_badge_service()}</Badge.Root>
	<Badge.Root variant="secondary">{m.detail_type_ecommerce()}</Badge.Root>
	<Badge.Root variant="success">{m.detail_status_available()}</Badge.Root>
{/snippet}

<SeoHead
	title={`${m.service_ecommerce_title()} | XurxoMF`}
	description={m.service_ecommerce_meta_description()}
	image="/images/services/tendas-online.webp"
	{structuredData}
/>

<div class="overflow-x-clip">
	<DetailHero.Root
		image="/images/services/tendas-online.webp"
		title={m.service_ecommerce_title()}
		lead={m.service_ecommerce_lead()}
		description={m.service_ecommerce_hero_description()}
		badges={heroBadges}
	/>
	<div class="mx-auto w-full max-w-6xl px-6">
		<ServiceOverview.Root
			problem={m.service_ecommerce_problem()}
			audience={m.service_ecommerce_audience()}
			description={m.service_ecommerce_overview_description()}
		/>

		<ProblemSection.Root
			kicker={m.service_ecommerce_purchase_kicker()}
			title={m.service_ecommerce_purchase_title()}
			description={m.service_ecommerce_purchase_description()}
		>
			<div class="grid gap-5 sm:grid-cols-2">
				{#each purchaseElements as item, index (item.title)}
					<Card.Root>
						<Card.Header>
							<Card.Action><span class="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span></Card.Action>
							<Card.Title>{item.title}</Card.Title>
							<Card.Description>{item.description}</Card.Description>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>
		</ProblemSection.Root>

		<DualPathSection.Root
			kicker={m.service_ecommerce_start_kicker()}
			title={m.service_ecommerce_start_title()}
			description={m.service_ecommerce_start_description()}
			paths={startingPaths}
		/>

		<WorkflowSection.Root
			kicker={m.service_page_process_kicker()}
			title={m.service_ecommerce_process_title()}
			description={m.service_ecommerce_process_description()}
			{steps}
		/>

		<section class="py-20 lg:py-28">
			<div data-projects-heading class="mx-auto max-w-3xl text-center">
				<p class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_ecommerce_projects_kicker()}
				</p>
				<Typography.H2 class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_ecommerce_projects_title()}
				</Typography.H2>
				<Typography.P
					class="mx-auto mt-5 max-w-2xl animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
				>
					{m.service_ecommerce_projects_description()}
				</Typography.P>
			</div>
			<div data-projects-grid class="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
				{#each relatedProjects as project, index (project.title)}
					<ProjectCard.Root
						class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6 md:nth-[2n]:animation-delay-80"
						{project}
						number={index + 1}
					/>
				{/each}
			</div>
		</section>

		<FaqSection.Root {faqs} />
		<ContactBanner.Root />
	</div>
</div>
