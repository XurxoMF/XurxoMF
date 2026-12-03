<script lang="ts">
	import SeoHead from "#lib/seo-head.svelte";
	import * as m from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";

	import * as ContactBanner from "#lib/components/site/contact-banner/index.ts";
	import * as DetailHero from "#lib/components/site/detail-hero/index.ts";
	import * as FaqSection from "#lib/components/site/faq-section/index.ts";
	import * as ProblemSection from "#lib/components/site/problem-section/index.ts";
	import * as ServiceOverview from "#lib/components/site/service-overview/index.ts";
	import * as Badge from "#lib/components/ui/badge/index.ts";
	import * as Card from "#lib/components/ui/card/index.ts";

	const repairs = [
		{ title: m.service_console_repair_maintenance_title(), description: m.service_console_repair_maintenance_description() },
		{ title: m.service_console_repair_ports_title(), description: m.service_console_repair_ports_description() },
		{ title: m.service_console_repair_screen_title(), description: m.service_console_repair_screen_description() },
		{ title: m.service_console_repair_cables_title(), description: m.service_console_repair_cables_description() }
	];
	const limits = [
		{ title: m.service_console_scope_possible_title(), description: m.service_console_scope_possible_description() },
		{ title: m.service_console_scope_unavailable_title(), description: m.service_console_scope_unavailable_description() }
	];
	const faqs = [
		{ question: m.service_console_faq_1_question(), answer: m.service_console_faq_1_answer() },
		{ question: m.service_console_faq_2_question(), answer: m.service_console_faq_2_answer() },
		{ question: m.service_console_faq_3_question(), answer: m.service_console_faq_3_answer() },
		{ question: m.service_console_faq_4_question(), answer: m.service_console_faq_4_answer() },
		{ question: m.service_console_faq_5_question(), answer: m.service_console_faq_5_answer() }
	];
	const structuredData = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Service",
				name: m.service_console_title(),
				description: m.service_console_meta_description(),
				url: new URL(localizeHref("/servizos/mantemento-reparacion-consolas"), "https://xurxomf.com").href,
				provider: { "@type": "ProfessionalService", "@id": "https://xurxomf.com/#business", name: "XurxoMF", telephone: "+34686571921" },
				areaServed: ["Salvaterra de Miño", "Salceda de Caselas", "Vigo", "O Porriño", "Tui", "Ponteareas"]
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
	<Badge.Root variant="secondary">{m.detail_type_support()}</Badge.Root>
	<Badge.Root variant="success">{m.detail_status_available()}</Badge.Root>
{/snippet}

<SeoHead
	title={`${m.service_console_title()} | XurxoMF`}
	description={m.service_console_meta_description()}
	image="/images/services/mantemento-reparacion-consolas.webp"
	{structuredData}
/>

<div class="overflow-x-clip">
	<DetailHero.Root
		image="/images/services/mantemento-reparacion-consolas.webp"
		title={m.service_console_title()}
		lead={m.service_console_lead()}
		description={m.service_console_hero_description()}
		badges={heroBadges}
	/>
	<div class="mx-auto w-full max-w-6xl px-6">
		<ServiceOverview.Root
			problem={m.service_console_problem()}
			audience={m.service_console_audience()}
			description={m.service_console_overview_description()}
		/>

		<ProblemSection.Root
			kicker={m.service_console_repairs_kicker()}
			title={m.service_console_repairs_title()}
			description={m.service_console_repairs_description()}
		>
			<div class="grid gap-5 sm:grid-cols-2">
				{#each repairs as repair, index (repair.title)}
					<Card.Root>
						<Card.Header>
							<Card.Action><span class="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span></Card.Action>
							<Card.Title role="heading" aria-level={3}>{repair.title}</Card.Title>
							<Card.Description>{repair.description}</Card.Description>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>
		</ProblemSection.Root>

		<ProblemSection.Root
			kicker={m.service_console_limits_kicker()}
			title={m.service_console_limits_title()}
			description={m.service_console_limits_description()}
		>
			<div class="grid gap-5 sm:grid-cols-2">
				{#each limits as limit, index (limit.title)}
					<Card.Root>
						<Card.Header>
							<Card.Action><span class="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</span></Card.Action>
							<Card.Title role="heading" aria-level={3}>{limit.title}</Card.Title>
							<Card.Description>{limit.description}</Card.Description>
						</Card.Header>
					</Card.Root>
				{/each}
			</div>
		</ProblemSection.Root>

		<FaqSection.Root {faqs} />
		<ContactBanner.Root />
	</div>
</div>
