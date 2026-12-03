# Atlantic AC2 Banner

Banner compartido para identificar os proxectos desenvolvidos por Xurxo durante a súa etapa profesional en Atlantic AC2.

## Importación

```svelte
<script lang="ts">
	import * as Ac2Banner from "#lib/components/site/ac2-banner/index.ts";
</script>
```

## Uso

```svelte
<Ac2Banner.Root />
```

O compoñente inclúe o ancho máximo e o espazado superior habitual das páxinas de proxecto. Cando aparece inmediatamente despois doutro bloque de créditos, pódese reducir o espazo mediante `class`:

```svelte
<Ac2Banner.Root class="pt-8 lg:pt-10" />
```

## API pública

### `Ac2Banner.Root`

`RootProps` estende os atributos nativos de `HTMLElement` e engade unha referencia enlazable.

| Prop             | Tipo                          | Comportamento                               |
| ---------------- | ----------------------------- | ------------------------------------------- |
| `class`          | `string`                      | Combínase coas clases do contedor exterior. |
| `ref`            | `HTMLElement \| null`         | Referencia enlazable ao elemento `section`. |
| demais atributos | `HTMLAttributes<HTMLElement>` | Reenvíanse ao `section`.                    |

## Estrutura e estilo

- Renderiza un `section` con `data-slot="ac2-banner"`.
- Emprega o azul `#2960ba`, tomado da identidade pública de Atlantic AC2, e o seu logo orixinal.
- Mantén o símbolo nunha columna e o texto noutra a partir de escritorio; en pantallas pequenas apílaos.
- O botón reutiliza `Button.rootVariants` e os textos usan os compoñentes públicos de Typography.
- O símbolo entra desde a esquerda e os textos desde a dereita mediante o preset compartido; en pantallas compactas ambas as columnas aparecen desde abaixo.

## Accesibilidade

As dúas ligazóns son áncoras nativas, abren a web oficial nunha nova pestana e declaran `rel="external noreferrer"`. A ligazón do símbolo ten un nome accesible localizado e a imaxe conserva o nome da marca como texto alternativo.

## Localización

Todo o texto visible e a etiqueta accesible proceden de Paraglide e contan con versións en galego, español e inglés.

## Dependencias

- `#lib/utils.ts` para combinar clases e expoñer a referencia.
- `#lib/components/ui/button/index.ts` para o estilo da ligazón principal.
- `#lib/components/ui/typography/index.ts` para o título e o parágrafo.
- `#lib/motion/content-reveal.ts` para a entrada responsive e o tratamento de movemento reducido.
- `/static/images/brands/atlantic-logo.webp` como recurso compartido da marca.

## Organización

| Ficheiro            | Responsabilidade                                    |
| ------------------- | --------------------------------------------------- |
| `ac2-banner.svelte` | Marcado, textos, ligazóns e presentación do banner. |
| `index.ts`          | Exportación pública de `Root` e `RootProps`.        |
| `ac2-banner.md`     | Guía de uso e contrato público.                     |
