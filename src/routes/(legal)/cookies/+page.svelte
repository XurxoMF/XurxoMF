<script lang="ts">
	import SeoHead from "#lib/seo-head.svelte";
	import * as m from "#lib/paraglide/messages.js";
</script>

<SeoHead title={`${m.cookies_title()} | XurxoMF`} description={m.cookies_meta_description()} />

<article>
	<header class="max-w-3xl border-b pb-10">
		<p
			class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{m.legal_information_kicker()}
		</p>
		<h1
			class="mt-4 animate-reveal-in text-4xl font-bold tracking-tight animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 sm:text-5xl lg:slide-in-from-left-12"
		>
			{m.cookies_title()}
		</h1>
		<p
			class="mt-6 animate-reveal-in text-lg leading-8 text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{m.cookies_intro()}
		</p>
		<p
			class="mt-5 animate-reveal-in text-sm text-muted-foreground animation-delay-300 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
		>
			{m.legal_last_updated()} <time datetime="2026-11-19">{m.legal_updated_date()}</time>
		</p>
	</header>

	<div
		class="mt-12 space-y-12 leading-7 [&_a]:font-medium [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_li]:text-muted-foreground [&_p]:text-muted-foreground"
	>
		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_definition_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
				{m.cookies_definition_description()}
			</p>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_current_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_current_description()}</p>
			<div class="mt-5 animate-reveal-in overflow-x-auto rounded-xl border animation-delay-160 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
				<table class="w-full min-w-2xl text-left text-sm">
					<thead class="border-b bg-muted/50">
						<tr>
							<th class="p-4 font-semibold">{m.cookies_table_name()}</th>
							<th class="p-4 font-semibold">{m.cookies_table_type()}</th>
							<th class="p-4 font-semibold">{m.cookies_table_purpose()}</th>
							<th class="p-4 font-semibold">{m.cookies_table_duration()}</th>
						</tr>
					</thead>
					<tbody class="divide-y">
						<tr>
							<td class="p-4 font-mono text-xs">mode-watcher-mode</td>
							<td class="p-4">localStorage</td>
							<td class="p-4 text-muted-foreground">{m.cookies_theme_purpose()}</td>
							<td class="p-4 text-muted-foreground">{m.cookies_persistent_duration()}</td>
						</tr>
						<tr>
							<td class="p-4 font-mono text-xs">xurxomf-cookie-notice</td>
							<td class="p-4">localStorage</td>
							<td class="p-4 text-muted-foreground">{m.cookies_notice_purpose()}</td>
							<td class="p-4 text-muted-foreground">{m.cookies_persistent_duration()}</td>
						</tr>
						<tr>
							<td class="p-4">Cloudflare</td>
							<td class="p-4">{m.cookies_technical_type()}</td>
							<td class="p-4 text-muted-foreground">{m.cookies_cloudflare_purpose()}</td>
							<td class="p-4 text-muted-foreground">{m.cookies_cloudflare_duration()}</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_analytics_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_analytics_description()}</p>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_legal_basis_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
				{m.cookies_legal_basis_description()}
			</p>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_management_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
				{m.cookies_management_description()}
			</p>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_changes_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_changes_description()}</p>
		</section>

		<section>
			<h2 class="animate-reveal-in fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">{m.cookies_contact_title()}</h2>
			<p class="mt-4 animate-reveal-in animation-delay-80 fade-in-0 reveal-from-top-90 slide-in-from-bottom-6">
				{m.cookies_contact_description()} <a href="mailto:xurxomf@xurxomf.com">xurxomf@xurxomf.com</a>.
			</p>
		</section>
	</div>
</article>
