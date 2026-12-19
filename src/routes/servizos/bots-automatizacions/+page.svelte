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

	const solutionPaths = [
		{
			label: m.service_automation_bot_label(),
			title: m.service_automation_bot_title(),
			description: m.service_automation_bot_description(),
			points: [m.service_automation_bot_point_1(), m.service_automation_bot_point_2(), m.service_automation_bot_point_3()]
		},
		{
			label: m.service_automation_flow_label(),
			title: m.service_automation_flow_title(),
			description: m.service_automation_flow_description(),
			points: [m.service_automation_flow_point_1(), m.service_automation_flow_point_2(), m.service_automation_flow_point_3()]
		}
	];
	const reliabilityItems = [
		{ title: m.service_automation_reliability_rules_title(), description: m.service_automation_reliability_rules_description() },
		{ title: m.service_automation_reliability_logs_title(), description: m.service_automation_reliability_logs_description() },
		{ title: m.service_automation_reliability_errors_title(), description: m.service_automation_reliability_errors_description() },
		{ title: m.service_automation_reliability_operations_title(), description: m.service_automation_reliability_operations_description() }
	];
	const steps = [
		{ title: m.service_automation_step_1_title(), description: m.service_automation_step_1_description() },
		{ title: m.service_automation_step_2_title(), description: m.service_automation_step_2_description() },
		{ title: m.service_automation_step_3_title(), description: m.service_automation_step_3_description() },
		{ title: m.service_automation_step_4_title(), description: m.service_automation_step_4_description() }
	];
	const faqs = [
		{ question: m.service_automation_faq_1_question(), answer: m.service_automation_faq_1_answer() },
		{ question: m.service_automation_faq_2_question(), answer: m.service_automation_faq_2_answer() },
		{ question: m.service_automation_faq_3_question(), answer: m.service_automation_faq_3_answer() },
		{ question: m.service_automation_faq_4_question(), answer: m.service_automation_faq_4_answer() },
		{ question: m.service_automation_faq_5_question(), answer: m.service_automation_faq_5_answer() },
		{ question: m.service_automation_faq_6_question(), answer: m.service_automation_faq_6_answer() }
	];
	const relatedProjects = publicProjects.filter((project) =>
		["/proxectos/modereta", "/proxectos/vsds", "/proxectos/gallaecia-dots"].includes(project.href ?? "")
	);
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Service",
				name: m.service_bots_title(),
				description: m.service_automation_meta_description(),
				url: new URL(localizeHref("/servizos/bots-automatizacions"), "https://xurxomf.com").href,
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
	<Badge.Root variant="secondary">{m.detail_type_bot()}</Badge.Root>
	<Badge.Root variant="success">{m.detail_status_available()}</Badge.Root>
{/snippet}

<SeoHead
	title={`${m.service_bots_title()} | XurxoMF`}
	description={m.service_automation_meta_description()}
	image="/images/services/bots-automatizacions.webp"
	{structuredData}
/>

<div class="overflow-x-clip">
	<DetailHero.Root
		image="/images/services/bots-automatizacions.webp"
		title={m.service_bots_title()}
		lead={m.service_automation_lead()}
		description={m.service_automation_hero_description()}
		badges={heroBadges}
	/>
	<div class="mx-auto w-full max-w-6xl px-6">
		<ServiceOverview.Root
			problem={m.service_automation_problem()}
			audience={m.service_automation_audience()}
			description={m.service_automation_overview_description()}
		/>

		<DualPathSection.Root
			kicker={m.service_automation_paths_kicker()}
			title={m.service_automation_paths_title()}
			description={m.service_automation_paths_description()}
			paths={solutionPaths}
		/>

		<ProblemSection.Root
			kicker={m.service_automation_reliability_kicker()}
			title={m.service_automation_reliability_title()}
			description={m.service_automation_reliability_description()}
		>
			<div class="grid gap-5 sm:grid-cols-2">
				{#each reliabilityItems as item, index (item.title)}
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

		<WorkflowSection.Root
			kicker={m.service_page_process_kicker()}
			title={m.service_automation_process_title()}
			description={m.service_automation_process_description()}
			{steps}
		/>

		<section class="py-20 lg:py-28">
			<div data-projects-heading class="mx-auto max-w-3xl text-center">
				<p class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_automation_projects_kicker()}
				</p>
				<Typography.H2 class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_automation_projects_title()}
				</Typography.H2>
				<Typography.P
					class="mx-auto mt-5 max-w-2xl animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
				>
					{m.service_automation_projects_description()}
				</Typography.P>
			</div>
			<div data-projects-grid class="mt-12 grid gap-6 md:grid-cols-3">
				{#each relatedProjects as project, index (project.title)}
					<ProjectCard.Root
						class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6 md:nth-[3n]:animation-delay-160 md:nth-[3n+2]:animation-delay-80"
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
