<script lang="ts" module>
	export type RootProps = {
		variant: "major" | "partial";
	};
</script>

<script lang="ts">
	import { AlertErrorIcon, AlertWarningIcon } from "#lib/icons.ts";
	import * as m from "#lib/paraglide/messages.js";

	import * as Alert from "#lib/components/ui/alert/index.ts";

	let { variant }: RootProps = $props();
	let major = $derived(variant === "major");
</script>

<div class={major ? "bg-red-100 dark:bg-red-950/60" : "bg-amber-100 dark:bg-amber-950/60"}>
	<Alert.Root
		variant={major ? "danger" : "warning"}
		role="note"
		class="mx-auto max-w-6xl gap-x-2.5 gap-y-0.5 rounded-none border-0 bg-transparent px-6 py-2.5 *:data-[slot=alert-description]:text-foreground/85"
	>
		{#if major}
			<AlertErrorIcon aria-hidden="true" class="size-4" />
		{:else}
			<AlertWarningIcon aria-hidden="true" class="size-4" />
		{/if}
		<Alert.Title class="text-sm font-semibold">
			{major ? m.project_change_major_title() : m.project_change_partial_title()}
		</Alert.Title>
		<Alert.Description class="text-sm leading-snug text-wrap">
			{major ? m.project_change_major_description() : m.project_change_partial_description()}
		</Alert.Description>
	</Alert.Root>
</div>
