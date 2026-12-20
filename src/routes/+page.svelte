<script lang="ts">
	import { resolve } from "$app/paths";

	import { contact } from "#lib/data/contact.ts";
	import { publicProjects } from "#lib/data/projects.ts";
	import { publicServices, type Service } from "#lib/data/services.ts";
	import SeoHead from "#lib/seo-head.svelte";
	import { toResolvablePath } from "#lib/site/routing.ts";
	import * as m from "#lib/paraglide/messages.js";
	import { localizeHref } from "#lib/paraglide/runtime.js";

	import * as ContactBanner from "#lib/site/contact-banner/index.ts";
	import * as ProjectCard from "#lib/site/project-card/index.ts";
	import * as Badge from "#lib/components/ui/badge/index.ts";
	import * as Button from "#lib/components/ui/button/index.ts";
	import * as Card from "#lib/components/ui/card/index.ts";
	import * as Timeline from "#lib/components/ui/timeline/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	const serviceAreas = ["Salvaterra de Miño", "Salceda de Caselas", "Vigo", "O Porriño", "Tui", "Ponteareas", "Galicia"];
	const featuredServices = publicServices.filter((service) => service.featured).slice(0, 6);
	const professionalServiceSchema = {
		"@context": "https://schema.org",
		"@type": "ProfessionalService",
		"@id": "https://xurxomf.com/#business",
		name: "XurxoMF",
		url: "https://xurxomf.com",
		email: "xurxomf@xurxomf.com",
		telephone: "+34686571921",
		description: m.home_meta_description(),
		address: {
			"@type": "PostalAddress",
			addressLocality: "Salvaterra de Miño",
			addressRegion: "Galicia",
			addressCountry: "ES"
		},
		areaServed: serviceAreas.map((name) => ({ "@type": name === "Galicia" ? "AdministrativeArea" : "City", name })),
		serviceType: publicServices.map((service) => service.title),
		audience: [{ "@type": "BusinessAudience" }, { "@type": "PeopleAudience" }],
		sameAs: [contact.socials.linkedin.href, contact.socials.instagram.href, contact.socials.facebook.href]
	};
</script>

{#snippet heroService(number: string, title: string, detail: string)}
	<div
		data-home-hero-service
		class="grid animate-reveal-in grid-cols-[auto_1fr] gap-4 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:min-h-28 lg:items-center lg:slide-in-from-right-12"
	>
		<span class="font-mono text-sm text-primary">{number}</span>
		<div>
			<p class="font-semibold tracking-tight">{title}</p>
			<p class="mt-1 text-sm text-muted-foreground">{detail}</p>
		</div>
	</div>
{/snippet}

{#snippet careerEntry(date: string, title: string, organization: string, href: string | undefined, description: string, type: string)}
	<Timeline.Item class="animate-reveal-in fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12" role="listitem">
		<Timeline.Separator aria-hidden="true" />
		<Timeline.Content>
			<div class="flex flex-wrap items-center gap-2">
				<Timeline.Date>{date}</Timeline.Date>
				<Badge.Root variant="outline">{type}</Badge.Root>
			</div>
			<Timeline.Title>{title}</Timeline.Title>
			{#if href}
				<a {href} target="_blank" rel="external noreferrer" class="w-fit text-sm font-medium text-primary hover:underline">
					{organization}
				</a>
			{:else}
				<span class="text-sm font-medium">{organization}</span>
			{/if}
			<Timeline.Description>{description}</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
{/snippet}

{#snippet serviceCard(number: string, service: Service)}
	<Card.Root
		class="h-full animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6 sm:max-lg:nth-[2n]:animation-delay-80 lg:nth-[3n]:animation-delay-160 lg:nth-[3n+2]:animation-delay-80"
	>
		<img src={service.image} alt="" width="1672" height="941" loading="lazy" decoding="async" class="aspect-video w-full object-cover" />
		<Card.Header>
			<Card.Action><span class="font-mono text-sm text-primary">{number}</span></Card.Action>
			<Card.Title role="heading" aria-level={3}>{service.title}</Card.Title>
			<Card.Description>{service.shortDescription}</Card.Description>
		</Card.Header>
		<Card.Footer class="mt-auto justify-end">
			<a href={resolve(toResolvablePath(localizeHref(service.href)))} class={Button.rootVariants({ variant: "ghost", size: "sm" })}>
				{m.service_card_action()}
			</a>
		</Card.Footer>
	</Card.Root>
{/snippet}

<SeoHead title={m.home_meta_title()} description={m.home_meta_description()} structuredData={professionalServiceSchema} />

<div class="mx-auto w-full max-w-6xl px-6">
	<section id="sobre-min" class="scroll-mt-20">
		<div class="grid min-h-[calc(100svh-7rem)] items-center gap-14 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:py-24">
			<div class="max-w-3xl">
				<Badge.Root
					data-home-hero-copy
					variant="success"
					class="mb-6 animate-reveal-in fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.common_available()}
				</Badge.Root>

				<Typography.H1
					data-home-hero-copy
					class="animate-reveal-in text-5xl tracking-[-0.06em] animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 sm:text-6xl lg:text-7xl lg:slide-in-from-left-12"
				>
					{m.home_hero_title()}
				</Typography.H1>

				<Typography.Leading
					data-home-hero-copy
					class="mt-5 max-w-2xl animate-reveal-in text-2xl font-semibold text-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 sm:text-3xl lg:slide-in-from-left-12"
				>
					{m.home_hero_lead()}
				</Typography.Leading>

				<Typography.P
					data-home-hero-copy
					class="mt-6 max-w-2xl animate-reveal-in text-lg text-muted-foreground animation-delay-300 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_hero_description()}
				</Typography.P>

				<div data-home-hero-actions class="mt-8 flex flex-wrap gap-3">
					<a
						href="#servizos"
						class={[
							Button.rootVariants({ size: "lg", class: "transition-colors" }),
							"animate-reveal-in animation-delay-400 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
						]}
					>
						{m.home_view_services()}
					</a>
					<a
						href="#contacto"
						rel="external"
						class={[
							Button.rootVariants({ variant: "outline", size: "lg", class: "transition-colors" }),
							"animate-reveal-in animation-delay-500 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
						]}
					>
						{m.home_contact_me()}
					</a>
				</div>
			</div>

			<div class="grid gap-3 sm:grid-cols-3 lg:grid-cols-1" aria-label={m.nav_services()}>
				{@render heroService("01", m.service_web_title(), m.service_web_detail())}
				{@render heroService("02", m.service_apps_title(), m.service_apps_detail())}
				{@render heroService("03", m.service_it_title(), m.service_it_detail())}
			</div>
		</div>

		<div class="grid gap-10 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:py-28">
			<div class="lg:sticky lg:top-24 lg:self-start">
				<p
					data-home-about-heading
					class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.nav_about()}
				</p>
				<Typography.H2
					data-home-about-heading
					class="mt-4 animate-reveal-in border-0 animation-delay-110 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_about_title()}
				</Typography.H2>

				<div data-home-about-badges class="mt-8 flex flex-wrap gap-2" aria-label={m.home_work_style()}>
					<Badge.Root
						class="animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
					>
						{m.home_badge_experience()}
					</Badge.Root>
					<Badge.Root
						class="animate-reveal-in animation-delay-190 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
						variant="secondary"
					>
						{m.home_badge_platforms()}
					</Badge.Root>
					<Badge.Root
						class="animate-reveal-in animation-delay-260 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
						variant="secondary"
					>
						{m.home_badge_clients()}
					</Badge.Root>
				</div>
			</div>

			<div class="max-w-2xl">
				<Typography.P
					data-home-about-copy
					class="mt-5 animate-reveal-in text-muted-foreground animation-delay-240 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				>
					{m.home_about_paragraph_1()}
				</Typography.P>
				<Typography.P
					data-home-about-copy
					class="mt-4 animate-reveal-in text-muted-foreground animation-delay-340 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				>
					{m.home_about_paragraph_2()}
				</Typography.P>
				<Typography.P
					data-home-about-copy
					class="mt-4 animate-reveal-in text-muted-foreground animation-delay-440 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				>
					{m.home_about_paragraph_3()}
				</Typography.P>
			</div>
		</div>

		<div class="grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
			<div class="lg:sticky lg:top-24 lg:self-start">
				<p
					data-home-career-heading
					class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_career_kicker()}
				</p>
				<Typography.H2
					data-home-career-heading
					class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_career_title()}
				</Typography.H2>
				<Typography.P
					data-home-career-heading
					class="mt-4 animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_career_description()}
				</Typography.P>
			</div>

			<div>
				<Timeline.Root role="list" aria-label={m.home_career_label()}>
					{@render careerEntry(
						m.career_freelance_date(),
						m.career_freelance_title(),
						"XurxoMF",
						"https://xurxomf.com",
						m.career_freelance_description(),
						m.career_experience()
					)}
					{@render careerEntry(
						m.career_power_date(),
						m.career_it_web_title(),
						"Power Natural Life",
						undefined,
						m.career_power_description(),
						m.career_experience()
					)}
					{@render careerEntry(
						m.career_atlantic_date(),
						m.career_it_web_title(),
						"Atlantic C&C — AC2",
						"https://ac2.es",
						m.career_atlantic_description(),
						m.career_experience()
					)}
					{@render careerEntry(
						m.career_daw_date(),
						m.career_daw_title(),
						"IES Pazo da Mercé",
						"https://www.edu.xunta.gal/centros/iespazomerce/",
						m.career_daw_description(),
						m.career_education()
					)}
					{@render careerEntry(
						m.career_smr_date(),
						m.career_smr_title(),
						"IES Pazo da Mercé",
						"https://www.edu.xunta.gal/centros/iespazomerce/",
						m.career_smr_description(),
						m.career_education()
					)}
				</Timeline.Root>
			</div>
		</div>
	</section>

	<section id="servizos" class="scroll-mt-20 py-20 lg:py-28">
		<div class="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p
					data-home-services-heading
					class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.nav_services()}
				</p>
				<Typography.H2
					data-home-services-heading
					class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_services_title()}
				</Typography.H2>
				<Typography.P
					data-home-services-heading
					class="mt-4 animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_services_description()}
				</Typography.P>
			</div>

			<a
				data-home-services-action
				href={resolve(toResolvablePath(localizeHref("/servizos")))}
				class={[
					Button.rootVariants({ variant: "outline", class: "transition-colors" }),
					"animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				]}
			>
				{m.home_all_services()}
			</a>
		</div>

		<div data-home-services-grid class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each featuredServices as service, index (service.href)}
				{@render serviceCard(String(index + 1).padStart(2, "0"), service)}
			{/each}
		</div>

		<Typography.P
			data-home-services-area
			class="mt-8 max-w-4xl animate-reveal-in text-muted-foreground animation-delay-240 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6"
		>
			{m.home_service_area()}
		</Typography.P>
	</section>

	<section id="proxectos" class="scroll-mt-20 py-20 lg:py-28">
		<div class="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p
					data-home-projects-heading
					class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.nav_projects()}
				</p>
				<Typography.H2
					data-home-projects-heading
					class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_projects_title()}
				</Typography.H2>
				<Typography.P
					data-home-projects-heading
					class="mt-4 animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
				>
					{m.home_projects_description()}
				</Typography.P>
			</div>

			<a
				data-home-projects-action
				href={resolve(toResolvablePath(localizeHref("/proxectos")))}
				class={[
					Button.rootVariants({ variant: "outline", class: "transition-colors" }),
					"animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
				]}
			>
				{m.home_all_projects()}
			</a>
		</div>

		<div data-home-projects-grid class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each publicProjects.filter((project) => project.featured).slice(0, 6) as project, index (project.title)}
				<ProjectCard.Root
					class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6 md:max-lg:nth-[2n]:animation-delay-80 lg:nth-[3n]:animation-delay-160 lg:nth-[3n+2]:animation-delay-80"
					{project}
					number={index + 1}
				/>
			{/each}
		</div>
	</section>

	<ContactBanner.Root />
</div>
