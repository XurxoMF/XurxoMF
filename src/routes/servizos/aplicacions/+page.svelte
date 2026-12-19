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

	const formats = [
		{ title: m.service_apps_format_web_title(), description: m.service_apps_format_web_description() },
		{ title: m.service_apps_format_mobile_title(), description: m.service_apps_format_mobile_description() },
		{ title: m.service_apps_format_desktop_title(), description: m.service_apps_format_desktop_description() }
	];
	const architecturePaths = [
		{
			label: m.service_apps_shared_label(),
			title: m.service_apps_shared_title(),
			description: m.service_apps_shared_description(),
			points: [m.service_apps_shared_point_1(), m.service_apps_shared_point_2(), m.service_apps_shared_point_3()]
		},
		{
			label: m.service_apps_native_label(),
			title: m.service_apps_native_title(),
			description: m.service_apps_native_description(),
			points: [m.service_apps_native_point_1(), m.service_apps_native_point_2(), m.service_apps_native_point_3()]
		}
	];
	const steps = [
		{ title: m.service_apps_step_1_title(), description: m.service_apps_step_1_description() },
		{ title: m.service_apps_step_2_title(), description: m.service_apps_step_2_description() },
		{ title: m.service_apps_step_3_title(), description: m.service_apps_step_3_description() },
		{ title: m.service_apps_step_4_title(), description: m.service_apps_step_4_description() }
	];
	const faqs = [
		{ question: m.service_apps_faq_1_question(), answer: m.service_apps_faq_1_answer() },
		{ question: m.service_apps_faq_2_question(), answer: m.service_apps_faq_2_answer() },
		{ question: m.service_apps_faq_3_question(), answer: m.service_apps_faq_3_answer() },
		{ question: m.service_apps_faq_4_question(), answer: m.service_apps_faq_4_answer() },
		{ question: m.service_apps_faq_5_question(), answer: m.service_apps_faq_5_answer() },
		{ question: m.service_apps_faq_6_question(), answer: m.service_apps_faq_6_answer() }
	];
	const relatedProjects = publicProjects.filter((project) => ["/proxectos/vs-launcher", "/proxectos/xvelte"].includes(project.href ?? ""));
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Service",
				name: m.service_apps_title(),
				description: m.service_apps_meta_description(),
				url: new URL(localizeHref("/servizos/aplicacions"), "https://xurxomf.com").href,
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
	<Badge.Root variant="secondary">{m.detail_type_app()}</Badge.Root>
	<Badge.Root variant="success">{m.detail_status_available()}</Badge.Root>
{/snippet}

<SeoHead
	title={`${m.service_apps_title()} | XurxoMF`}
	description={m.service_apps_meta_description()}
	image="/images/services/aplicacions.webp"
	{structuredData}
/>

<div class="overflow-x-clip">
	<DetailHero.Root
		image="/images/services/aplicacions.webp"
		title={m.service_apps_title()}
		lead={m.service_apps_lead()}
		description={m.service_apps_hero_description()}
		badges={heroBadges}
	/>
	<div class="mx-auto w-full max-w-6xl px-6">
		<ServiceOverview.Root
			problem={m.service_apps_problem()}
			audience={m.service_apps_audience()}
			description={m.service_apps_overview_description()}
		/>

		<ProblemSection.Root
			kicker={m.service_apps_formats_kicker()}
			title={m.service_apps_formats_title()}
			description={m.service_apps_formats_description()}
		>
			<div class="grid gap-5 md:grid-cols-3">
				{#each formats as format, index (format.title)}
					<Card.Root>
						<Card.Header>
							<Card.Action><span class="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span></Card.Action>
							<Card.Title>{format.title}</Card.Title>
							<Card.Description>{format.description}</Card.Description>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>
		</ProblemSection.Root>

		<DualPathSection.Root
			kicker={m.service_apps_architecture_kicker()}
			title={m.service_apps_architecture_title()}
			description={m.service_apps_architecture_description()}
			paths={architecturePaths}
		/>

		<WorkflowSection.Root
			kicker={m.service_page_process_kicker()}
			title={m.service_apps_process_title()}
			description={m.service_apps_process_description()}
			{steps}
		/>

		<section class="py-20 lg:py-28">
			<div data-projects-heading class="mx-auto max-w-3xl text-center">
				<p class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_apps_projects_kicker()}
				</p>
				<Typography.H2 class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
					{m.service_apps_projects_title()}
				</Typography.H2>
				<Typography.P
					class="mx-auto mt-5 max-w-2xl animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
				>
					{m.service_apps_projects_description()}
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
