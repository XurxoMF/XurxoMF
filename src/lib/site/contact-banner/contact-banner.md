# Contact Banner

A reusable contact callout that separates visible direct contact details from LinkedIn, Instagram, Facebook, and GitHub profiles in a responsive card.

## Import

Import the component through its public entry point:

```svelte
<script lang="ts">
	import * as ContactBanner from "#lib/site/contact-banner/index.ts";
</script>
```

## Usage

The default instance uses `id="contacto"` and includes the section spacing used on full pages:

```svelte
<ContactBanner.Root />
```

Override native section attributes or layout classes when embedding it in another context:

```svelte
<ContactBanner.Root id="consulta" class="py-12 lg:py-16" aria-label="Contacto do proxecto" />
```

## Public API

`ContactBanner.Root` renders a native `section` and accepts its standard HTML attributes, a merged `class`, an optional bindable `ref`, and an `id` that defaults to `contacto`. The stable styling hook is `data-slot="contact-banner"`.

The component owns no mutable state. Contact destinations and visible email and telephone values come from `#lib/data/contact.ts`; changing that data updates every instance.

The editorial copy and direct contact rows reveal from their visual sides on desktop. The social row enters from below as a single unit. The browser tracks the position of the social row inside its footer. Compact layouts use a short upward motion throughout, and reduced-motion users receive the completed state immediately.

## Accessibility

The heading preserves the surrounding page's level-two hierarchy. Email, telephone, and WhatsApp are exposed as full-width links with their destination visible as text. Social links pair their brand icon with a visible name and include accessible names; decorative icons are hidden from assistive technology. External web destinations open in a new tab and use `rel="external noreferrer"`; email and telephone stay in the current context and use `rel="external"`.

## Localization

All visible copy and accessible names use Paraglide messages in Galician, Spanish, and English. Brand names and contact destinations remain in the shared contact data.

## Dependencies

Contact Banner composes the public Button, Card, and Typography units, semantic contact icons from `#lib/icons.ts`, the shared `cn` utility, `#lib/data/contact.ts`, and the xvelte `animate-reveal-in` utilities from `#lib/styles/animations.css`. It requires the consuming application's existing theme tokens and global focus styles.

## File organization

| File                    | Responsibility                                      |
| ----------------------- | --------------------------------------------------- |
| `contact-banner.svelte` | Markup, styling, contact data, and native props.    |
| `index.ts`              | Exports `Root` and its matching `RootProps` type.   |
| `contact-banner.md`     | Usage, API, accessibility, and dependency guidance. |
