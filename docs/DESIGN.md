# Diseño

Bitbloom tiene que verse como una herramienta seria y, al mismo tiempo, dar ganas de volver mañana. El
sistema visual busca ese equilibrio: superficies sobrias para leer y escribir código, y color y movimiento
reservados para lo que merece atención, como un ejercicio resuelto, un logro o el compañero.

Los tokens viven en `src/styles/tokens.css` (tipografía, espacios, radios, movimiento) y
`src/styles/themes.css` (color). Los componentes nunca usan colores directos: todo pasa por variables, así
que un tema nuevo es solo un bloque de CSS.

## Principios

1. **El código es el protagonista.** El editor y la consola tienen el mayor contraste de la pantalla y
   nada se mueve mientras escribes.
2. **El color dice dónde estás.** Cada lenguaje tiene su acento: celeste para C y amarillo para Python.
   El verde lima es el color de la marca y de las recompensas.
3. **Táctil, no infantil.** Bordes de 2 px y sombras sólidas desplazadas hacen que botones y tarjetas se
   sientan como piezas físicas, sin degradados ni brillos.
4. **Movimiento con propósito.** Las animaciones explican qué cambió (una sección que entra, una prueba que
   pasa) y se pueden reducir o apagar.
5. **Sin emojis.** Los íconos son de Phosphor, siempre en el mismo grosor.

## Tipografía

| Uso                     | Fuente                                                                    | Por qué                                                                                                                   |
| ----------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Títulos y números       | [Bricolage Grotesque](https://github.com/ateliertriay/bricolage)          | Grotesca con carácter, que da personalidad sin perder seriedad.                                                           |
| Texto                   | [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/)  | Diseñada por el Braille Institute para distinguir letras parecidas (l, I, 1; O, 0). Ayuda en lecturas largas.            |
| Código                  | [JetBrains Mono](https://www.jetbrains.com/lp/mono/)                      | Alta x, ceros con punto y signos claros. Las ligaduras vienen apagadas para que quien empieza vea `!=` y no `≠`.           |
| Código, opcional        | [Monocraft](https://github.com/IdreesInc/Monocraft)                       | Fuente pixelada para quien prefiera un aire de videojuego.                                                                 |

Todas se sirven desde el propio sitio, y el caché sin conexión guarda solo los subconjuntos latinos. La escala de tamaños va de 11 a 48 px y toda la interfaz se puede agrandar o achicar desde
Ajustes.

## Color

### Temas

| Tema          | Carácter                                                                    | Cómo se obtiene            |
| ------------- | --------------------------------------------------------------------------- | -------------------------- |
| **Noche**     | Oscuro por defecto: tinta profunda con acentos saturados.                   | Disponible desde el inicio |
| **Día**       | Claro, con contornos marcados, como un cuaderno con stickers.               | Disponible desde el inicio |
| **Contraste** | Máxima legibilidad: negro, blanco y acentos puros, sin tintes decorativos.  | Disponible desde el inicio |
| **Neón**      | Morado eléctrico con rosados.                                               | Se desbloquea en el nivel 5 |
| **Bosque**    | Verdes tranquilos para sesiones largas.                                     | Logro Jardinero (10 ejercicios resueltos) |

La opción "Según el sistema" alterna entre Noche y Día según la preferencia del equipo.

### Paleta base (Noche)

| Rol                | Variable      | Valor     |
| ------------------ | ------------- | --------- |
| Fondo              | `--bg`        | `#0b1015` |
| Superficie         | `--surface-1` | `#121a21` |
| Texto              | `--ink`       | `#eaf1f5` |
| Texto secundario   | `--ink-2`     | `#aab9c4` |
| Marca, recompensas | `--lime`      | `#c6f24e` |
| C                  | `--sky`       | `#3cc8f5` |
| Python             | `--sun`       | `#ffc53d` |
| Éxito              | `--success`   | `#6fe39a` |
| Error              | `--danger`    | `#ff6b6b` |

### Colores del código

El editor, los bloques de las lecciones y los juegos usan la misma paleta de resaltado, definida por tema.
Los colores se eligieron para que cada categoría se distinga sin depender solo del tono: las palabras clave
son rosadas y frías, los textos verdes, los números anaranjados y los comentarios se apagan sin desaparecer.

Contraste mínimo de cualquier color de sintaxis contra el fondo del editor, según WCAG 2.2:

| Tema      | Peor caso (comentarios) | Texto principal |
| --------- | ----------------------- | --------------- |
| Noche     | 4,6:1                   | 16,7:1          |
| Día       | 4,6:1                   | 17,0:1          |
| Contraste | 9,7:1                   | 21,0:1          |
| Neón      | 4,6:1                   | 17,8:1          |
| Bosque    | 4,7:1                   | 16,6:1          |

Todos cumplen el nivel AA (4,5:1) para texto normal, incluido el texto secundario de la interfaz.

## Forma

- **Radios:** de 6 a 26 px según el tamaño del elemento; las píldoras son completamente redondas.
- **Bordes:** 2 px (`--bw`) en todo lo interactivo.
- **Sombras:** una sombra sólida desplazada (`4px 4px 0`) para las piezas que se pueden presionar, más una
  sombra difusa y suave para lo que flota, como avisos y ventanas.
- **Densidad:** cómoda o compacta, a elección.

## Movimiento

| Token          | Valor  | Uso                                         |
| -------------- | ------ | ------------------------------------------- |
| `--dur-1`      | 120 ms | Estados de botones y controles               |
| `--dur-2`      | 200 ms | Aparición de paneles y menús                 |
| `--dur-3`      | 320 ms | Cambios de sección y avisos                  |
| `--dur-4`      | 520 ms | Celebraciones                                |

Las curvas son `ease-out` para lo que entra, `ease-in-out` para lo que cambia de lugar y una curva con
rebote suave (`--ease-spring`) solo para recompensas. Los cambios de sección usan la View Transitions API
cuando el navegador la soporta. Con "Animaciones: reducidas", o si el sistema pide reducir el movimiento,
todas las duraciones bajan a 1 ms.

## Marca

El logo son cinco pétalos con forma de bit (cuadrados redondeados) alrededor de un prompt de terminal: un
programa que florece. Cada pétalo usa un color de la paleta. Se dibuja en código en
`scripts/brand/logo.mjs`, que genera el favicon, los íconos de la app instalable y la imagen para redes
(`npm run icons`).

## Pip

Pip es una semilla que crece con el estudiante y pasa por cinco etapas ligadas al nivel: Semilla, Brote,
Retoño, Capullo y Flor. Está dibujado en SVG y animado con CSS: respira, parpadea, mira hacia lo que pasa en
pantalla y reacciona a los aciertos y errores.

- **Personalizable:** nombre, color del cuerpo, hoja, accesorios (algunos se desbloquean con logros) y
  personalidad: tranquila, entusiasta o bromista.
- **Voz:** cada letra se convierte en una sílaba sintetizada con Web Audio. Una onda cuadrada pasa por dos
  filtros afinados a las formantes de la vocal más cercana, lo que produce un balbuceo parecido al habla.
  No usa grabaciones y se puede silenciar o cambiar de tono y velocidad.
- **Discreto:** tiene un modo mini, una opción para que hable menos y una cola que evita que sus mensajes
  se pisen.

## Sonido

Los efectos (acierto, error, logro, subir de nivel) también se sintetizan al momento: la app no descarga
ningún archivo de audio. El volumen se ajusta en Ajustes, y la voz de Pip se puede apagar por separado.

## Voz y tono

- Español neutro y cercano, tuteando.
- Frases cortas y concretas: "Te faltó cerrar la llave de la línea 8" en vez de "Se ha producido un error
  de sintaxis".
- Los errores explican qué pasó, dónde y cómo seguir, sin culpar.
- Las celebraciones son breves; la meta es volver al código.
