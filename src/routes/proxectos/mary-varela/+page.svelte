<script lang="ts">
	import SeoHead from "#lib/seo-head.svelte";
	import * as m from "#lib/paraglide/messages.js";

	import * as ContactBanner from "#lib/components/site/contact-banner/index.ts";
	import * as DetailHero from "#lib/components/site/detail-hero/index.ts";
	import * as FactsStrip from "#lib/components/site/facts-strip/index.ts";
	import * as GallerySection from "#lib/components/site/gallery-section/index.ts";
	import * as WorkflowSection from "#lib/components/site/workflow-section/index.ts";
	import * as Badge from "#lib/components/ui/badge/index.ts";
	import * as Button from "#lib/components/ui/button/index.ts";
</script>

{#snippet heroBadges()}
	<Badge.Root variant="secondary">{m.detail_badge_project()}</Badge.Root>
	<Badge.Root variant="secondary">{m.detail_type_web()}</Badge.Root>
	<Badge.Root variant="success">{m.common_web_production()}</Badge.Root>
{/snippet}

{#snippet heroActions()}
	<a href="https://maryvarela.com/" target="_blank" rel="external noreferrer" class={Button.rootVariants({ size: "lg" })}>
		{m.mary_varela_action()}
	</a>
{/snippet}

<SeoHead title={m.mary_varela_meta_title()} description={m.mary_varela_meta_description()} image="/images/projects/mary-varela/hero.webp" />

<div class="overflow-x-clip">
	<DetailHero.Root
		image="/images/projects/mary-varela/hero.webp"
		imageAlt={m.mary_varela_hero_alt()}
		imagePosition="center top"
		title="Mary Varela"
		lead={m.mary_varela_hero_lead()}
		description={m.mary_varela_hero_description()}
		badges={heroBadges}
		actions={heroActions}
	/>

	<div class="mx-auto w-full max-w-6xl px-6">
		<FactsStrip.Root
			facts={[
				{ label: m.vsl_type_label(), value: m.mary_varela_badge_booking() },
				{ label: m.vsl_status_label(), value: m.common_web_production() },
				{ label: "Base", value: "WordPress" },
				{ label: m.vsl_platforms_label(), value: "Web" }
			]}
		/>
	</div>

	<div class="mx-auto w-full max-w-6xl px-6">
		<WorkflowSection.Root
			kicker={m.mary_varela_booking_kicker()}
			title={m.mary_varela_booking_title()}
			description={m.mary_varela_booking_description()}
			steps={[
				{ title: m.mary_varela_booking_step_treatment_title(), description: m.mary_varela_booking_step_treatment_description() },
				{ title: m.mary_varela_booking_step_schedule_title(), description: m.mary_varela_booking_step_schedule_description() },
				{ title: m.mary_varela_booking_step_details_title(), description: m.mary_varela_booking_step_details_description() }
			]}
		/>
	</div>

	<div class="mx-auto w-full max-w-6xl px-6">
		<GallerySection.Root
			kicker={m.mary_varela_gallery_kicker()}
			title={m.mary_varela_gallery_title()}
			description={m.mary_varela_gallery_description()}
			images={[
				{ src: "/images/projects/mary-varela/hero.webp", alt: m.mary_varela_hero_alt() },
				{ src: "/images/projects/mary-varela/reservas.webp", alt: m.mary_varela_booking_alt() }
			]}
		/>
	</div>

	<div class="mx-auto w-full max-w-6xl px-6">
		<ContactBanner.Root />
	</div>
</div>
