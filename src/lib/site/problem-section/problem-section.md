# Problem Section

Formato compartido baseado na sección «O problema» de VS Launcher: cabeceira fixa á esquerda e contido modular á dereita.

Impórtase desde `#lib/site/problem-section/index.ts` e úsase como `ProblemSection.Root`. Require `kicker`, `title` e o snippet `children`; admite `description`. O contido pode incluír tarxetas, listas ou datos, pero a distribución e a xerarquía permanecen sempre iguais. `animateBody={false}` permite que unha composición xestione os triggers dos seus elementos de maneira independente sen duplicar a animación do corpo.

A cabeceira entra elemento a elemento desde a esquerda cun desfase breve. O bloque que contén o snippet entra desde a dereita cando chega á pantalla. En pantallas compactas ambas as columnas entran desde abaixo. Co movemento reducido, o contido aparece no seu estado final.
