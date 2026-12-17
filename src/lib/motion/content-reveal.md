# Content Reveal

Sistema de animación de entrada para o contido editorial de XurxoMF. Usa `IntersectionObserver` para detectar a entrada na pantalla e GSAP para reproducir a animación.

`contentReveal` aplícase ao elemento que entra, por exemplo `<ProjectCard.Root {@attach contentReveal({ stagger: 0.08 })} {project} {number} />`. Cada elemento ten a súa animación e comparte o observador cos demais. Ao montar ou retirar unha tarxeta, o attachment rexistra ou limpa só esa tarxeta.

`viewportStart` indica a altura da liña de entrada como porcentaxe da xanela, co 92 como valor por defecto. `delay` engade un atraso fixo en segundos, por exemplo para graduar a entrada do rótulo, o título e a descrición dunha cabeceira.

O `stagger` de cada elemento multiplícase pola súa posición na fila cando entra. O cálculo usa a posición vertical das irmás no fluxo da grella. Nunha columna, cada elemento empeza con atraso cero. En escritorio, `left` e `right` entran horizontalmente. Por debaixo de 1024 px, as direccións convértense nun desprazamento vertical curto.

As animacións reprodúcense ao entrar desde abaixo e invértense ao saír por abaixo. O contido que xa quedou por riba da pantalla conserva o seu estado visible. O observador segue a xeometría da páxina ao cambiar o contido e recalcula a liña de entrada ao cambiar a altura da xanela. Con movemento reducido, o contido aparece directamente no estado final.

Durante cada entrada ou saída inversa, o preset suspende temporalmente o `transition-property` CSS dos elementos animados. Ao completar, GSAP limpa `transform`, `opacity` e `visibility` e o preset restaura a transición orixinal no seguinte frame.

`trigger: "parent"` mide o contedor pai e anima só o elemento que leva o attachment. Se o pai queda fixo no fluxo, a entrada e a saída usan a mesma posición aínda que o elemento animado se desprace.
