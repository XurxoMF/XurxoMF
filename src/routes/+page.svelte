<script lang="ts">
	import { resolve } from "$app/paths";

	import { contact } from "#lib/data/contact.ts";
	import { publicProjects } from "#lib/data/projects.ts";
	import { publicServices, type Service } from "#lib/data/services.ts";
	import SeoHead from "#lib/seo-head.svelte";
	import { toResolvablePath } from "#lib/site/routing.ts";
	import { contentReveal } from "#lib/motion/content-reveal.ts";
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
		{@attach contentReveal({ direction: "right", viewportStart: 92, delay: 0.12 })}
		data-home-hero-service
		class="grid grid-cols-[auto_1fr] gap-4 rounded-2xl border bg-card p-5 text-card-foreground shadow-sm lg:min-h-28 lg:items-center"
	>
		<span class="font-mono text-sm text-primary">{number}</span>
		<div>
			<p class="font-semibold tracking-tight">{title}</p>
			<p class="mt-1 text-sm text-muted-foreground">{detail}</p>
		</div>
	</div>
{/snippet}

{#snippet careerEntry(date: string, title: string, organization: string, href: string, description: string, type: string)}
	<Timeline.Item {@attach contentReveal({ direction: "right" })} role="listitem">
		<Timeline.Separator aria-hidden="true" />
		<Timeline.Content>
			<div class="flex flex-wrap items-center gap-2">
				<Timeline.Date>{date}</Timeline.Date>
				<Badge.Root variant="outline">{type}</Badge.Root>
			</div>
			<Timeline.Title>{title}</Timeline.Title>
			<a {href} target="_blank" rel="external noreferrer" class="w-fit text-sm font-medium text-primary hover:underline">
				{organization}
			</a>
			<Timeline.Description>{description}</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
{/snippet}

{#snippet serviceCard(number: string, service: Service)}
	<Card.Root {@attach contentReveal({ stagger: 0.08 })} class="h-full">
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
				<Badge.Root {@attach contentReveal({ direction: "left", viewportStart: 92 })} data-home-hero-copy variant="success" class="mb-6">
					{m.common_available()}
				</Badge.Root>

				<Typography.H1
					{@attach contentReveal({ direction: "left", viewportStart: 92, delay: 0.1 })}
					data-home-hero-copy
					class="text-5xl tracking-[-0.06em] sm:text-6xl lg:text-7xl"
				>
					{m.home_hero_title()}
				</Typography.H1>

				<Typography.Leading
					{@attach contentReveal({ direction: "left", viewportStart: 92, delay: 0.2 })}
					data-home-hero-copy
					class="mt-5 max-w-2xl text-2xl font-semibold text-foreground sm:text-3xl"
				>
					{m.home_hero_lead()}
				</Typography.Leading>

				<Typography.P
					{@attach contentReveal({ direction: "left", viewportStart: 92, delay: 0.3 })}
					data-home-hero-copy
					class="mt-6 max-w-2xl text-lg text-muted-foreground"
				>
					{m.home_hero_description()}
				</Typography.P>

				<div data-home-hero-actions class="mt-8 flex flex-wrap gap-3">
					<a
						{@attach contentReveal({ direction: "left", viewportStart: 92, delay: 0.4 })}
						href="#servizos"
						class={Button.rootVariants({ size: "lg" })}
					>
						{m.home_view_services()}
					</a>
					<a
						{@attach contentReveal({ direction: "left", viewportStart: 92, delay: 0.5 })}
						href="#contacto"
						rel="external"
						class={Button.rootVariants({ variant: "outline", size: "lg" })}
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
					{@attach contentReveal({ direction: "left" })}
					data-home-about-heading
					class="text-sm font-semibold tracking-widest text-primary uppercase"
				>
					{m.nav_about()}
				</p>
				<Typography.H2 {@attach contentReveal({ direction: "left", delay: 0.11 })} data-home-about-heading class="mt-4 border-0">
					{m.home_about_title()}
				</Typography.H2>

				<div data-home-about-badges class="mt-8 flex flex-wrap gap-2" aria-label={m.home_work_style()}>
					<Badge.Root {@attach contentReveal({ direction: "left", delay: 0.12 })}>{m.home_badge_experience()}</Badge.Root>
					<Badge.Root {@attach contentReveal({ direction: "left", delay: 0.19 })} variant="secondary">{m.home_badge_platforms()}</Badge.Root>
					<Badge.Root {@attach contentReveal({ direction: "left", delay: 0.26 })} variant="secondary">{m.home_badge_clients()}</Badge.Root>
				</div>
			</div>

			<div class="max-w-2xl">
				<Typography.P {@attach contentReveal({ direction: "right", delay: 0.24 })} data-home-about-copy class="mt-5 text-muted-foreground">
					{m.home_about_paragraph_1()}
				</Typography.P>
				<Typography.P {@attach contentReveal({ direction: "right", delay: 0.34 })} data-home-about-copy class="mt-4 text-muted-foreground">
					{m.home_about_paragraph_2()}
				</Typography.P>
				<Typography.P {@attach contentReveal({ direction: "right", delay: 0.44 })} data-home-about-copy class="mt-4 text-muted-foreground">
					{m.home_about_paragraph_3()}
				</Typography.P>
			</div>
		</div>

		<div class="grid gap-12 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
			<div class="lg:sticky lg:top-24 lg:self-start">
				<p
					{@attach contentReveal({ direction: "left" })}
					data-home-career-heading
					class="text-sm font-semibold tracking-widest text-primary uppercase"
				>
					{m.home_career_kicker()}
				</p>
				<Typography.H2 {@attach contentReveal({ direction: "left", delay: 0.1 })} data-home-career-heading class="mt-4 border-0">
					{m.home_career_title()}
				</Typography.H2>
				<Typography.P {@attach contentReveal({ direction: "left", delay: 0.2 })} data-home-career-heading class="mt-4 text-muted-foreground">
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
						"https://powernaturallife.com",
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
					{@attach contentReveal({ direction: "left" })}
					data-home-services-heading
					class="text-sm font-semibold tracking-widest text-primary uppercase"
				>
					{m.nav_services()}
				</p>
				<Typography.H2 {@attach contentReveal({ direction: "left", delay: 0.1 })} data-home-services-heading class="mt-4 border-0">
					{m.home_services_title()}
				</Typography.H2>
				<Typography.P {@attach contentReveal({ direction: "left", delay: 0.2 })} data-home-services-heading class="mt-4 text-muted-foreground">
					{m.home_services_description()}
				</Typography.P>
			</div>

			<a
				{@attach contentReveal({ direction: "right", delay: 0.12 })}
				data-home-services-action
				href={resolve(toResolvablePath(localizeHref("/servizos")))}
				class={Button.rootVariants({ variant: "outline" })}
			>
				{m.home_all_services()}
			</a>
		</div>

		<div data-home-services-grid class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each featuredServices as service, index (service.href)}
				{@render serviceCard(String(index + 1).padStart(2, "0"), service)}
			{/each}
		</div>

		<Typography.P {@attach contentReveal({ delay: 0.24 })} data-home-services-area class="mt-8 max-w-4xl text-muted-foreground">
			{m.home_service_area()}
		</Typography.P>
	</section>

	<section id="proxectos" class="scroll-mt-20 py-20 lg:py-28">
		<div class="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
			<div class="max-w-2xl">
				<p
					{@attach contentReveal({ direction: "left" })}
					data-home-projects-heading
					class="text-sm font-semibold tracking-widest text-primary uppercase"
				>
					{m.nav_projects()}
				</p>
				<Typography.H2 {@attach contentReveal({ direction: "left", delay: 0.1 })} data-home-projects-heading class="mt-4 border-0">
					{m.home_projects_title()}
				</Typography.H2>
				<Typography.P {@attach contentReveal({ direction: "left", delay: 0.2 })} data-home-projects-heading class="mt-4 text-muted-foreground">
					{m.home_projects_description()}
				</Typography.P>
			</div>

			<a
				{@attach contentReveal({ direction: "right", delay: 0.12 })}
				data-home-projects-action
				href={resolve(toResolvablePath(localizeHref("/proxectos")))}
				class={Button.rootVariants({ variant: "outline" })}
			>
				{m.home_all_projects()}
			</a>
		</div>

		<div data-home-projects-grid class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			{#each publicProjects.filter((project) => project.featured).slice(0, 6) as project, index (project.title)}
				<ProjectCard.Root {@attach contentReveal({ stagger: 0.08 })} {project} number={index + 1} />
			{/each}
		</div>
	</section>

	<ContactBanner.Root />
</div>
