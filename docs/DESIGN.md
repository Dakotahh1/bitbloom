# Diseño

Bitbloom tiene que sentirse como un objeto propio: algo que dan ganas de abrir mañana, sin dejar de ser una
herramienta seria para escribir código. El sistema visual se llama **Pétalos** porque todo sale del logo:
cinco pétalos de colores alrededor de un prompt.

Los tokens viven en `src/styles/tokens.css` (tipografía, espacios, radios, profundidad y movimiento) y
`src/styles/themes.css` (color). Los componentes nunca usan colores directos: todo pasa por variables, así
que un tema nuevo es solo un bloque de CSS.

## Principios

1. **El código es el protagonista.** El editor y la consola tienen el mayor contraste de la pantalla y
   nada se mueve mientras escribes.
2. **Muchos colores, cada uno con un trabajo.** La interfaz usa los seis pétalos a la vez, pero cada uno
   significa algo (ver la tabla de abajo). El color nunca es la única pista: siempre va con un ícono o un
   texto.
3. **Se presiona lo que tiene base.** Los botones y teclas se paran sobre una base más oscura de su propio
   color, como los pétalos del logo. Las superficies que no se presionan son planas.
4. **Habla como una persona.** Las etiquetas son oraciones cortas ("2 de 5 lecciones"), no rótulos en
   mayúsculas ni listas separadas por puntos medios.
5. **Movimiento con propósito.** Las animaciones explican qué cambió o celebran algo, y se pueden reducir
   o apagar.
6. **Sin emojis.** Los íconos son de Phosphor, siempre en el mismo grosor.

## Tipografía

Una sola familia, [Recursive](https://github.com/arrowtype/recursive) (SIL OFL 1.1), en tres voces:

| Uso               | Estilo                | Por qué                                                                                   |
| ----------------- | --------------------- | ----------------------------------------------------------------------------------------- |
| Títulos y números | Recursive Casual      | Trazo redondeado y algo manual, que le da a la app una voz cálida y reconocible.          |
| Texto             | Recursive Linear      | La versión sobria de la misma familia, cómoda en lecturas largas.                          |
| Código            | Recursive Mono        | Comparte proporciones con el resto, así que el código no se siente pegado desde otra app. |
| Código, opcional  | Recursive Mono Casual | La opción "A mano" del editor.                                                             |
| Código, opcional  | Monocraft             | Fuente pixelada para quien prefiera un aire de videojuego.                                 |

`scripts/fonts/build-recursive.py` fija los ejes de estilo de la fuente variable y conserva solo el peso,
así que los cuatro archivos pesan unos 280 KB en total y se sirven desde el propio sitio. Las ligaduras del
editor vienen apagadas para que quien empieza vea `!=` y no `≠`. Toda la interfaz se puede agrandar o
achicar desde Ajustes.

## Color

### Los pétalos

Cada pétalo es una familia de tonos: el color (`--sky`), una base para lo que se presiona (`--sky-deep`),
una tinta para texto encima del color (`--sky-ink`), un tono de texto que se lee sobre las superficies
(`--sky-text`) y dos mezclas con la superficie del tema (`--sky-soft` para fondos, `--sky-line` para
contornos). Las clases `.c-lime`, `.c-sky`, `.c-sun`, `.c-tangerine`, `.c-pink` y `.c-grape` pintan un
bloque completo con una familia.

| Pétalo    | Color     | Qué significa                                  |
| --------- | --------- | ---------------------------------------------- |
| Lima      | `#c6f24e` | Crecimiento: XP, aciertos, lo que ya está hecho |
| Cielo     | `#3cc8f5` | El mundo de C, notas e información             |
| Sol       | `#ffc53d` | El mundo de Python, estrellas y advertencias   |
| Mandarina | `#ff8a3d` | La racha y lo que quedó a medias               |
| Rosa      | `#ff5c8a` | Logros, juegos, errores y el acento general    |
| Uva       | `#a594ff` | Desafíos, agenda y lecciones nuevas            |

Dentro de un lenguaje el acento cambia: cielo en C y sol en Python. Fuera de ellos (bienvenida, pantalla
de carga) el acento es rosa.

### Temas

| Tema          | Carácter                                                                   | Cómo se obtiene                            |
| ------------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| **Noche**     | Ciruela profunda (`#17111e`) en vez de negro, para que los pétalos brillen. | Disponible desde el inicio                 |
| **Día**       | Gris azulado (`#ecf2f5`) con superficies blancas.                          | Disponible desde el inicio                 |
| **Contraste** | Máxima legibilidad: negro, blanco y acentos puros, sin tintes decorativos. | Disponible desde el inicio                 |
| **Neón**      | Morado eléctrico con rosados.                                              | Se desbloquea en el nivel 5                |
| **Bosque**    | Verdes tranquilos para sesiones largas.                                    | Logro Jardinero (10 ejercicios resueltos) |

La opción "Según el sistema" alterna entre Noche y Día según la preferencia del equipo. El fondo lleva una
trama de pétalos pequeños y suaves que se puede apagar.

### Contraste

Los tonos `-text` cumplen 4,5:1 sobre el fondo, las superficies y las mezclas suaves de su propia familia
en Noche y Día. Los colores base de los pétalos se usan para rellenos, nunca para texto sobre las
superficies claras.

El editor, los bloques de las lecciones y los juegos usan la misma paleta de resaltado, definida por tema.
Contraste mínimo de cualquier color de sintaxis contra el fondo del editor, según WCAG 2.2:

| Tema      | Peor caso         | Texto principal |
| --------- | ----------------- | --------------- |
| Noche     | 5,5:1 comentarios | 16,9:1          |
| Día       | 4,6:1 comentarios | 16,5:1          |
| Contraste | 10,5:1            | 21,0:1          |
| Neón      | 5,4:1 comentarios | 17,5:1          |
| Bosque    | 5,9:1 comentarios | 16,0:1          |

Los números de línea también superan 4,5:1.

## Forma

- **Radios:** dependen del papel del elemento, de 7 px en etiquetas a 32 px en los bloques grandes. Las
  píldoras son completamente redondas.
- **Contornos:** 1,5 px (`--bw`) y siempre del tono `-line` de la familia, nunca negros.
- **Profundidad:** lo que se presiona se para sobre una base sólida de su color más oscuro (3, 4 o 6 px)
  y baja al presionarlo. Lo que flota, como avisos y menús, lleva una sombra difusa y suave.
- **Pétalo:** un cuadrado redondeado y girado (`.petal`) que sirve de insignia para íconos y números.
- **Borde festoneado:** `.scallop-b` recorta el borde inferior en ondas. Se reserva para los momentos
  grandes: el saludo de Inicio, los créditos y las celebraciones.
- **Densidad:** cómoda o compacta, a elección.

## Componentes propios

| Componente   | Qué hace                                                                                  |
| ------------ | ----------------------------------------------------------------------------------------- |
| `Bloom`      | Una flor de cinco pétalos que se llena pétalo a pétalo. Mide la meta del día y las lecciones. |
| `Ticket`     | La tarjeta para retomar algo: ícono en un pétalo, qué es, título y un botón redondo de jugar. |
| `Difficulty` | De una a tres hojas en lima, sol o rosa.                                                   |
| `Star`       | Estrella rellena con borde más oscuro, legible en los dos temas.                           |

## Qué evitamos

- Etiquetas pequeñas en mayúsculas con espaciado amplio sobre los títulos.
- Metadatos separados por puntos medios ("C · Fácil · 5 min").
- Flechas al final de los botones; se usa un ícono que diga qué pasa.
- Bordes gruesos de color a la izquierda de las tarjetas.
- Sombras negras desplazadas con contorno negro.
- Resplandores radiales, tramas de puntos y degradados de fondo.
- Numeración con ceros ("01", "02").
- Grillas genéricas de cuatro tarjetas con ícono, título y descripción.

## Movimiento

| Token     | Valor  | Uso                                |
| --------- | ------ | ---------------------------------- |
| `--dur-1` | 120 ms | Estados de botones y controles     |
| `--dur-2` | 200 ms | Aparición de paneles y menús       |
| `--dur-3` | 320 ms | Cambios de sección y avisos        |
| `--dur-4` | 520 ms | Celebraciones                      |

Las curvas son `ease-out` para lo que entra, `ease-in-out` para lo que cambia de lugar y una curva con
rebote (`--ease-spring`) solo para recompensas. Los cambios de sección usan la View Transitions API cuando
el navegador la soporta. Con "Animaciones: reducidas", o si el sistema pide reducir el movimiento, todas
las duraciones bajan a 1 ms y Pip se queda quieto en su esquina.

## Marca

El logo son cinco pétalos con forma de bit (cuadrados redondeados) alrededor de un prompt de terminal: un
programa que florece. Se dibuja en código en `scripts/brand/logo.mjs`, que genera el favicon, los íconos
de la app instalable y la imagen para redes (`npm run icons`).

## Pip

Pip es una semilla que crece con el estudiante y pasa por cinco etapas ligadas al nivel: Semilla, Brote,
Retoño, Capullo y Flor. Está dibujado en SVG y animado con CSS: respira, parpadea, mira hacia lo que pasa en
pantalla y reacciona a los aciertos y errores.

- **Personalizable:** nombre, color del cuerpo, hoja, accesorios (algunos se desbloquean con logros) y
  personalidad: tranquila, entusiasta o bromista.
- **Voz:** Pip canta cada sílaba de lo que dice como una nota corta, sintetizada con Web Audio y sin
  grabaciones (ver abajo). Se puede silenciar y cambiar de timbre, tono y velocidad.
- **Discreto:** tiene un modo mini, una opción para que hable menos, otra para que no pasee y una cola que
  evita que sus mensajes se pisen.

### Pip por la pantalla

Pip no se queda pegado a su esquina:

- **Pasea** por el borde inferior con pasos alternados, mira alrededor y vuelve.
- **Se sube a una tarjeta:** salta en arco hasta su borde superior, mira un rato y se baja. Si la página se
  desplaza, viaja con la tarjeta; si la tarjeta sale de la vista, pierde el equilibrio y cae.
- **Se asoma:** se hunde en el suelo, aparece de lado por el borde de la pantalla, mira y vuelve a brotar
  en su esquina.
- **Se deja tomar:** se puede arrastrar, y cuelga balanceándose; al soltarlo con impulso sale lanzado,
  rebota en el suelo y en los bordes, y vuelve caminando.
- **Celebra** con una voltereta y una lluvia de pétalos de los seis colores cuando resuelves un ejercicio,
  haces un récord, subes de nivel o cumples la meta del día.
- **Espera** con gestos pequeños: mira a los lados, se estira, gira la hoja como una hélice, da un saltito
  o se menea.

El primer paseo llega entre 12 y 20 segundos después de abrir la app y los siguientes cada 30 a 70
segundos; los gestos, cada 7 a 15. Si Pip tiene algo que decir mientras está fuera, vuelve corriendo y el
globo aparece en su esquina. Desde su menú también se le puede pedir que dé una vuelta.

No sale solo de su esquina en la versión pequeña, mientras habla o tiene el menú abierto, ni con "Pasear
por la pantalla" apagado. Tampoco pasea ni hace gestos en los 8 segundos que siguen a una tecla (si estaba
fuera, vuelve), con un diálogo abierto ni en los desafíos con tiempo y los juegos, aunque sí celebra. Con
las animaciones reducidas o en pantallas de menos de 360 px no se mueve en absoluto.

Todo el movimiento es una transformación sobre su esquina, calculada en
`src/lib/companion/motion.svelte.ts` con `requestAnimationFrame` solo mientras algo se mueve; el dibujo de
Pip no cambia. Las tarjetas donde puede subirse llevan `data-pip-perch` y las pantallas donde debe quedarse
quieto, `data-pip-calm`.

## Sonido

Todo se sintetiza al momento: la app no descarga ningún archivo de audio. El volumen se ajusta en Ajustes,
y la voz de Pip se puede apagar por separado.

### La voz de Pip

La primera versión convertía cada letra en un pitido de onda cuadrada filtrada, con ruido para las eses.
Sonaba áspera y daba ganas de bajar el volumen. La voz actual sigue tres ideas:

1. **Una nota por sílaba, no por letra.** `src/lib/companion/prosody.ts` separa el texto en sílabas del
   español, encuentra la sílaba tónica y le asigna a cada una una nota de una escala pentatónica mayor, que
   suena bien en cualquier orden. La misma sílaba recibe siempre la misma nota, así que Pip suena como
   alguien y no como ruido al azar.
2. **Entonación.** La melodía no salta más de dos notas seguidas, baja levemente a lo largo de cada
   oración, sube al final de las preguntas y se alegra en las exclamaciones. La personalidad cambia el
   rango (la tranquila canta más bajo y ligado; la bromista salta más) y el ánimo de la frase lo sube o lo
   baja.
3. **Un timbre redondo en el rango cómodo.** La nota base es un re (587 Hz), así que la voz vive entre unos
   600 Hz y 1,5 kHz, donde el oído la percibe clara sin que moleste. Cada nota entra y sale con un fundido
   para no hacer clic, y todo pasa por un filtro suave y un compresor.

| Timbre    | Cómo suena                                                              |
| --------- | ----------------------------------------------------------------------- |
| Burbuja   | Una onda redonda que entra deslizándose a su nota; la vocal la colorea. |
| Campanita | Una caja de música: la nota, su octava y un brillo leve que resuena.    |
| Silbido   | Un silbido suave que se desliza de sílaba en sílaba, con vibrato.       |

Medido en un render sin conexión de la misma frase, con el volumen al máximo, los tres timbres quedan a
unos -28 dB ponderados A, igual que el sonido de acierto. Sus picos quedan entre 7 y 16 dB más bajos que
los de la voz anterior, y su energía sobre 4 kHz es al menos cinco veces menor. El texto del globo aparece
al mismo ritmo que la voz y se detiene un instante en las comas y los puntos.

Los efectos de error y de cuenta regresiva también dejaron la onda cuadrada: el error es una tercera
descendente suave y el tic es un seno corto.

## Voz y tono

- Español neutro y cercano, tuteando.
- Frases cortas y concretas: "Te faltó cerrar la llave de la línea 8" en vez de "Se ha producido un error
  de sintaxis".
- Los errores explican qué pasó, dónde y cómo seguir, sin culpar.
- Las celebraciones son breves; la meta es volver al código.
