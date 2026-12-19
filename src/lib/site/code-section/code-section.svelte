<script lang="ts">
	import * as CodeBlock from "#lib/components/ui/code-block/index.ts";
	import * as Typography from "#lib/components/ui/typography/index.ts";

	let {
		kicker,
		title,
		description,
		code,
		codeTitle,
		footer,
		id
	}: {
		kicker: string;
		title: string;
		description: string;
		code: string;
		codeTitle: string;
		footer?: string;
		id?: string;
	} = $props();
</script>

<section {id} class="scroll-mt-20 py-20 lg:py-28">
	<div class="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
		<div>
			<p
				data-content-reveal-copy
				class="animate-reveal-in text-sm font-semibold tracking-widest text-primary uppercase fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{kicker}
			</p>
			<Typography.H2
				data-content-reveal-copy
				class="mt-4 animate-reveal-in border-0 animation-delay-100 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{title}
			</Typography.H2>
			<Typography.P
				data-content-reveal-copy
				class="mt-5 animate-reveal-in text-muted-foreground animation-delay-200 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-left-12"
			>
				{description}
			</Typography.P>
		</div>
		<CodeBlock.Root
			class="animate-reveal-in animation-delay-120 fade-in-0 reveal-from-top-90 max-lg:slide-in-from-bottom-6 lg:slide-in-from-right-12"
			data-content-reveal-code
		>
			<CodeBlock.Header>
				<CodeBlock.Title>{codeTitle}</CodeBlock.Title>
				<CodeBlock.Actions><CodeBlock.CopyButton value={code} /></CodeBlock.Actions>
			</CodeBlock.Header>
			<CodeBlock.Content {code} wrap />
			{#if footer}<CodeBlock.Footer>{footer}</CodeBlock.Footer>{/if}
		</CodeBlock.Root>
	</div>
</section>
