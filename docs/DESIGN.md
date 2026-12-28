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
7. **Menos en pantalla.** Cada sección abre con su título, una línea y lo que conviene hacer ahora. Los
   números viven en Progreso, los filtros poco usados aparecen cuando se piden y las etiquetas de estado
   solo salen cuando dicen algo ("En curso", no "Nuevo" en todas partes).

## Tipografía

Dos familias con licencia SIL OFL 1.1, servidas desde el propio sitio:

| Uso                      | Fuente                     | Por qué                                                                |
| ------------------------ | -------------------------- | ---------------------------------------------------------------------- |
| Títulos, texto y números | Atkinson Hyperlegible Next | Ninguna letra se confunde con otra: la I, la l y el 1 son distintas.   |
| Código                   | Atkinson Hyperlegible Mono | La misma idea en ancho fijo, donde `l` contra `1` importa todavía más. |
| Código, opcional         | Recursive Mono             | Más estrecha y con más carácter, para quien la prefiera.               |
| Código, opcional         | Recursive Mono Casual      | La opción "A mano" del editor.                                         |
| Código, opcional         | Monocraft                  | Fuente pixelada para quien prefiera un aire de videojuego.             |

[Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) es del Braille Institute, que la
diseñó para lectores con baja visión. Antes toda la interfaz usaba Recursive; a quienes probaron la app la
letra les pareció mejorable, y Atkinson se lee con menos esfuerzo en pantallas chicas. El nombre
"bitbloom" del logo se sigue escribiendo con Recursive Casual en peso 900, recortada a las siete letras
que usa, así que ese archivo pesa menos de 2 KB.

`scripts/fonts/build-fonts.py` copia Atkinson (solo caracteres latinos, peso variable de 200 a 800) desde
los paquetes de Fontsource y prepara Recursive: fija sus ejes de estilo, conserva el peso y genera el
recorte del logo. La fuente del texto y la del logo se precargan para que la primera pantalla no cambie de
letra mientras carga. Las ligaduras del editor vienen apagadas para que quien empieza vea `!=` y no `≠`.
Toda la interfaz se puede agrandar o achicar desde Ajustes.

## Color

### Los pétalos

Cada pétalo es una familia de tonos: el color (`--sky`), una base para lo que se presiona (`--sky-deep`),
una tinta para texto encima del color (`--sky-ink`), un tono de texto que se lee sobre las superficies
(`--sky-text`) y dos mezclas con la superficie del tema (`--sky-soft` para fondos, `--sky-line` para
contornos). Las clases `.c-lime`, `.c-sky`, `.c-sun`, `.c-tangerine`, `.c-pink`, `.c-grape`, `.c-mint` y
`.c-orchid` pintan un bloque completo con una familia.

| Pétalo    | Color     | Qué significa                                  |
| --------- | --------- | ---------------------------------------------- |
| Lima      | `#c6f24e` | Crecimiento: XP, aciertos, lo que ya está hecho |
| Cielo     | `#3cc8f5` | El mundo de C, notas e información             |
| Sol       | `#ffc53d` | El mundo de Python, estrellas y advertencias   |
| Mandarina | `#ff8a3d` | El mundo de Java, la racha y lo que quedó a medias |
| Rosa      | `#ff5c8a` | Logros, juegos, errores y el acento general    |
| Uva       | `#a594ff` | El mundo de datos, desafíos, agenda y lecciones nuevas |
| Menta     | `#3ddbb0` | El mundo de Estructuras en C                   |
| Orquídea  | `#e27cf5` | El mundo de Algoritmos en Python               |

Dentro de un mundo el acento cambia: cielo en C, sol en Python, mandarina en Java, uva en Python para
datos, menta en Estructuras en C y orquídea en Algoritmos en Python. Fuera de ellos (bienvenida, pantalla
de carga) el acento es rosa.
Lima y rosa no se usan como color de un mundo porque marcan el progreso y los logros, que aparecen en
todos; un mundo nuevo necesita una familia nueva en `src/styles/themes.css`, con su tinta y sus mezclas
en cada tema. En el tema Neón la lima se vuelve aguamarina, así que ahí la menta pasa a un verde
primavera para no confundirse con ella, y la rosa se vuelve magenta, así que la orquídea se inclina al
violeta.

### Temas

| Tema          | Carácter                                                                   | Cómo se obtiene                            |
| ------------- | -------------------------------------------------------------------------- | ------------------------------------------ |
| **Noche**     | Ciruela profunda (`#17111e`) en vez de negro, para que los pétalos brillen. | Disponible desde el inicio                 |
| **Día**       | Gris azulado (`#ecf2f5`) con superficies blancas.                          | Disponible desde el inicio                 |
| **Contraste** | Máxima legibilidad: negro, blanco y acentos puros, sin tintes decorativos. | Disponible desde el inicio                 |
| **Neón**      | Morado eléctrico con rosados.                                              | Se desbloquea en el nivel 5                |
| **Bosque**    | Verdes tranquilos para sesiones largas.                                    | Logro Jardinero (10 ejercicios resueltos) |
| **Floración** | Claro. Pasa de verde menta a crema, durazno y rosa a medida que cumples la meta del día. | Nivel 7 |
| **Cielo**     | Oscuro, con el color del cielo de esa hora: añil de noche, rosa al amanecer, azul a mediodía, vino al atardecer. | Nivel 11 |
| **Aurora**    | Casi negro, con tinte y contornos que van de verde a violeta y magenta, y vuelven, cada diez minutos. | Nivel 15 |

La opción "Según el sistema" alterna entre Noche y Día según la preferencia del equipo.

Floración, Cielo y Aurora cambian de color solos. La idea sale de los fondos dinámicos de macOS, que
siguen la hora del día, y de aplicaciones como Forest, donde algo crece mientras estudias. Están definidos
en OKLCH y dentro de cada uno solo se mueve el tono (en Cielo, también un poco la luminosidad), así que el
contraste es el mismo en todo momento. El cambio es tan gradual que no se ve pasar y se detiene mientras
escribes código.

### Fondos

Detrás del contenido puede ir un fondo, elegido en Ajustes. Es suave a propósito (16 % de opacidad en los
temas oscuros, 22 % en Día) y usa los colores del tema: los pétalos en los oscuros y su base más oscura en
los claros. Alto contraste no muestra fondos.

| Fondo                 | Qué es                                                                    | Cómo se obtiene |
| --------------------- | ------------------------------------------------------------------------- | --------------- |
| **Liso**              | Nada detrás del contenido.                                                | Desde el inicio |
| **Pétalos**           | Pétalos pequeños y sueltos, los mismos cuadrados redondeados del logo.    | Desde el inicio |
| **Símbolos**          | Llaves, corchetes, punto y coma y otros signos del código, a trazo suave. | Nivel 3         |
| **Hojas**             | Hojas en lima, sol y mandarina.                                           | Nivel 6         |
| **Bits en flor**      | Flores de píxeles.                                                        | Nivel 9         |
| **Pétalos al viento** | Pétalos que caen muy despacio. Se quedan quietos mientras escribes código y con animaciones reducidas. | Nivel 13 |
| **Jardín**            | Una franja de flores como la del logo, brotes y pasto al pie de la pantalla. | Nivel 17     |

### Contraste

Los tonos `-text` cumplen 4,5:1 sobre el fondo, las superficies y las mezclas suaves de su propia familia
en todos los temas, y en Floración, Cielo y Aurora en cada momento de su ciclo. Los colores base de los
pétalos se usan para rellenos, nunca para texto sobre las superficies claras.

El editor, los bloques de las lecciones y los juegos usan la misma paleta de resaltado, definida por tema.
Contraste mínimo de cualquier color de sintaxis contra el fondo del editor, según WCAG 2.2:

| Tema      | Peor caso         | Texto principal |
| --------- | ----------------- | --------------- |
| Noche     | 5,5:1 comentarios | 16,9:1          |
| Día       | 4,6:1 comentarios | 16,5:1          |
| Contraste | 10,5:1            | 21,0:1          |
| Neón      | 5,4:1 comentarios | 17,5:1          |
| Bosque    | 5,9:1 comentarios | 16,0:1          |
| Floración | 4,9:1 comentarios | 15,8:1          |
| Cielo     | 6,0:1 comentarios | 15,8:1          |
| Aurora    | 6,5:1 comentarios | 17,7:1          |

En los temas que cambian solos es el peor valor de todo su ciclo. Los números de línea también superan
4,5:1.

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
| `Bloom`      | Una flor de cinco pétalos que se llena pétalo a pétalo. Mide la meta del día.             |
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
las duraciones bajan a 1 ms y Pip no se pasea.

## Marca

El logo son cinco pétalos con forma de bit (cuadrados redondeados) alrededor de un prompt de terminal: un
programa que florece. Se dibuja en código en `scripts/brand/logo.mjs`, que genera el favicon, los íconos
de la app instalable y la imagen para redes (`npm run icons`). La imagen para redes va sobre un fondo
plano y muestra un pétalo por mundo.

## Pip

Pip es una semilla que crece con el estudiante y pasa por cinco etapas ligadas al nivel: Semilla, Brote,
Retoño, Capullo y Flor. Está dibujado en SVG y animado con CSS: respira, parpadea, mira hacia lo que pasa en
pantalla y reacciona a los aciertos y errores.

- **Personalizable:** nombre, color del cuerpo, hoja, accesorios (algunos se desbloquean con logros) y
  personalidad: tranquila, entusiasta o bromista.
- **Cuándo habla:** por defecto solo en lo importante (subir de nivel, un logro, la meta del día, un récord,
  el final de un desafío, el recordatorio de descanso). Si un error tiene una pista, aparece una ampolleta
  junto a Pip y la pista queda en su menú. "Si le hablo" lo deja mudo salvo cuando se le hace clic, y
  "Seguido" suma comentarios, nunca más de uno cada 90 segundos. Callado igual celebra con una voltereta.
  Durante una ronda de un juego o un desafío con tiempo no habla sin que le pregunten: lo importante lo
  dice al terminar.
- **Discreto:** tiene un modo mini que se mueve igual que el normal, una opción para que no pasee y una
  cola que evita que sus mensajes se pisen.

### Pip ayuda

Pip ayuda a entender, no a terminar antes: hace pensar en el enunciado, en el orden de los pasos y en lo que
el programa muestra, pero nunca dice qué escribir. Se le pide con el botón "Ayuda" del ejercicio o desde su
menú. Cuando algo falla, su ampolleta trae además el botón "Lo vemos juntos".

En un ejercicio pregunta "¿Dónde te quedaste?" y da cuatro salidas:

- **"No entiendo lo que me piden":** muestra una entrada y pide escribir a mano lo que debería salir. Quien
  puede hacerlo ya entendió el enunciado. Si no hay un caso corto, hace una pregunta sobre el enunciado.
- **"No sé por dónde empezar":** dice el plan en palabras y sin código, un paso a la vez.
- **"Mi salida no coincide":** mira la última comprobación, dice qué está bien, en qué se diferencia lo que
  falta y dónde conviene mirar. Si solo falla una prueba oculta, no muestra sus datos: recuerda el detalle
  del enunciado que más se pasa por alto.
- **"Tengo una duda de la materia":** busca mientras se escribe entre las dudas del curso, responde corto y
  abre la lección en la sección donde está. Si nadie escribió esa duda, lo dice y ofrece lo más parecido.

Las cinco **hojas** del día ponen el límite. El plan y la lectura de la salida gastan una, una sola vez por
ejercicio. Entender el enunciado y preguntar por la materia son gratis, y repasar un ejercicio resuelto,
también. Resolver un ejercicio sin ayuda hace crecer una hoja de vuelta. Sin hojas siguen las pistas del
ejercicio, que se abren con los intentos. Durante un desafío no hay ayuda.

**Tamaño.** Mientras ayuda, Pip crece de 74 a 136 px y su tarjeta usa letra más grande que el resto de la
app. Salta desde donde esté hasta quedar junto a ella y vuelve a su tamaño al cerrarla. En el celular, la
tarjeta sube sobre el teclado y el campo en que se escribe queda a la vista.

### Pip en las lecciones

Cada lección tiene de una a tres ideas marcadas. Cuando el estudiante se detiene en una, Pip deja su esquina,
se para al lado, crece y la dice; a veces suma una pregunta corta. Vuelve a su esquina con "Entendido" o
cuando se sigue leyendo.

- La idea es parte del texto: sin Pip, en el material de apoyo o al volver a la lección queda como una nota,
  "Lo importante".
- No la repite: cada idea la dice una sola vez desde que se abrió la app.
- Con las animaciones reducidas o "Pasear por la pantalla" apagado, aparece junto a la idea sin caminar.
- Lo que se está leyendo no se mueve cuando Pip se va.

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

No sale solo de su esquina mientras habla o tiene el menú abierto, ni con "Pasear por la pantalla"
apagado. Tampoco pasea ni hace gestos en los 8 segundos que siguen a una tecla (si estaba
fuera, vuelve), con un diálogo abierto ni en los desafíos con tiempo y los juegos, aunque sí celebra. Con
las animaciones reducidas o en pantallas de menos de 360 px no se mueve en absoluto.

Todo el movimiento es una transformación sobre su esquina, calculada en
`src/lib/companion/motion.svelte.ts` con `requestAnimationFrame` solo mientras algo se mueve; el dibujo de
Pip no cambia. Las tarjetas donde puede subirse llevan `data-pip-perch` y las pantallas donde debe quedarse
quieto, `data-pip-calm`.

## Bienvenida y recorrido

La primera vez que se abre Bitbloom, una presentación de tres escenas (código de verdad, corrección
automática y Pip creciendo) termina en el logo. Al final de la bienvenida, Pip ofrece un recorrido de siete
pasos, uno por sección, cada uno con un ejemplo que se prueba ahí mismo: cambiar un número y ejecutar,
completar un espacio hasta que pasen las pruebas, entregar un simulacro, responder una ronda de un juego.

- Cada paso toma un pétalo, el mismo de su punto en la barra de pasos, y dos pasos seguidos nunca
  comparten color.
- Nada obliga: los pasos y el recorrido entero se pueden saltar, y probar el ejemplo solo agrega una marca.
- Las flechas del teclado cambian de paso y Esc lo cierra. Con animaciones reducidas, la presentación abre
  directamente en el logo.
- Se puede volver a ver desde Ajustes y desde el menú de Pip.
- Los ejemplos imitan al compilador con mensajes reales: la validación de contenido los ejecuta con Clang
  y CPython y falla si la app mostraría algo distinto.

Por qué un recorrido que se hace en lugar de uno que se lee: ver [RESEARCH.md](RESEARCH.md#8-cómo-enseñar-a-usar-la-app).

## Juegos

La sala muestra los siete juegos como filas agrupadas por lo que se practica (leer código, corregir y
armar, rapidez), cada una con su pétalo, en lugar de una grilla de tarjetas. Al elegir uno se abre su
antesala: tres reglas cortas, los tres niveles con los temas que cubren y el récord de cada uno, y un
solo botón para jugar.

- **Cada juego tiene su pétalo** y la antesala, la partida y los resultados toman sus colores.
- **El reloj se detiene al responder.** Si la respuesta es incorrecta, la explicación queda a la vista
  hasta pulsar "Siguiente", que recibe el foco para seguir con Enter. El reloj muestra "En pausa".
- **Repaso al final.** Bajo el puntaje aparece cada ronda con su código; las que fallaste vienen abiertas,
  con la línea o la pieza marcada y la respuesta correcta.
- **Teclado:** en Predice la salida y Completa, los números del 1 al 4 eligen la opción; Enter confirma y
  pasa a la siguiente ronda, y en la antesala las flechas cambian de nivel.

## Ranking

El ranking aparece solo donde ya se mira un resultado, para no sumar ruido:

- **Antesala de cada juego:** un botón "Ranking" junto a "Jugar", para el nivel elegido.
- **Tarjeta de cada desafío:** un botón con el ícono del podio junto a "Empezar".
- **Resultados:** una línea, "Vas en el puesto 3 de 41 esta semana", con un enlace al tablero. Si el
  resultado no se pudo enviar, la misma línea dice por qué.

El tablero es una tabla corta: los diez primeros y, si no estás entre ellos, quien va justo antes de ti, tú
y quien va justo después, separados por una línea punteada cuando hay un salto de puestos. Compararse con
los que están cerca motiva más que ver solo a los mejores (ver `RESEARCH.md`). Los tres primeros puestos
llevan los colores del podio con pétalos: sol, cielo y mandarina. Tu fila va resaltada con el acento del
lenguaje. Debajo, una frase explica cómo se ordena. Quien no eligió un apodo ve el mismo tablero con una
invitación corta al final, nunca una ventana que interrumpa.

## Sonido

Todo se sintetiza al momento: la app no descarga ningún archivo de audio. El volumen se ajusta en Ajustes.

### Pip no tiene voz

Hasta la versión 1.1 Pip cantaba cada sílaba con una nota sintetizada. Aunque se rehízo para que sonara
suave, la mayoría de quienes probaron la app la silenciaba, así que en la 1.2 se quitó: Pip se expresa con
el texto del globo, sus caras y sus movimientos. El texto aparece letra por letra, rápido, y de una vez con
las animaciones reducidas.

Los efectos de error y de cuenta regresiva también dejaron la onda cuadrada: el error es una tercera
descendente suave y el tic es un seno corto.

## Voz y tono

- Español neutro y cercano, tuteando.
- Frases cortas y concretas: "Te faltó cerrar la llave de la línea 8" en vez de "Se ha producido un error
  de sintaxis".
- Los errores explican qué pasó, dónde y cómo seguir, sin culpar.
- Las celebraciones son breves; la meta es volver al código.
