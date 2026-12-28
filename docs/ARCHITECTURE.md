# Arquitectura

Bitbloom es una aplicación de una sola página, sin servidor. Todo lo que hace (mostrar el curso, compilar,
ejecutar y corregir código, guardar el progreso) ocurre en el navegador del estudiante. La única excepción
es el ranking, que es opcional y vive aparte (ver [Ranking](#ranking)). Este documento explica cómo se
organizan las piezas y por qué.

```
                      build                                   navegador
 content/*.md  ──▶  scripts/content  ──▶  src/generated/*.json  ──▶  loader (un chunk por tema)
                         │                                                │
                         └─ validate.mjs: compila y prueba cada solución   ▼
                                                                    secciones (Svelte)
                                                                          │
                                       eventos ◀──────────────────────────┤
                                          │                               ▼
                         gamificación ◀───┼───▶ Pip              runtimes (Web Workers)
                                          │                      ├─ C: Clang ─▶ WASI
                                          ▼                      ├─ Python: Pyodide
                                 estado persistente              └─ Java: javac ─▶ TeaVM
                              (IndexedDB, localStorage)
```

## Interfaz

- **Svelte 5 con runas.** El estado reactivo vive en módulos `.svelte.ts` (`$state`, `$derived`), así que
  cualquier componente puede leerlo sin prop drilling ni librerías externas.
- **Navegación por hash** (`#/c/practicar/punteros%2Fintercambio`). Funciona en GitHub Pages sin
  reescrituras, permite compartir enlaces y el botón Atrás del navegador hace lo esperado
  (`src/lib/state/nav.svelte.ts`).
- **Mundos y motores.** Un mundo es un curso con su contenido, su progreso, su color y su ruta: `c`,
  `python`, `java`, `datos`, `estructuras` y `algoritmos`. Un motor es lo que ejecuta su código: `c`,
  `python` y `java`. Varios mundos pueden compartir un motor: los mundos de datos y de algoritmos usan el
  mismo Pyodide que Python, el de datos con sus librerías, y el de estructuras usa el mismo Clang que C,
  con la biblioteca de TDAs. La
  navegación, el progreso, los logros y la precarga recorren `src/lib/languages/registry.ts` en vez de
  nombrar cada mundo.
- **Secciones que no se desmontan.** Cada mundo tiene sus seis secciones. Una sección se carga la primera
  vez que se visita y desde entonces solo se oculta, así que cambiar de pestaña conserva el editor, el
  scroll, la consola y el código a medio escribir (`src/lib/shell/World.svelte`).
- **Carga bajo demanda.** Fuera del inicio, cada sección y cada pantalla global (ajustes, acerca de,
  bienvenida, recorrido guiado) es su propio chunk, cargado con `Deferred.svelte`. La tarjeta de ayuda de Pip
  también va aparte y llega al abrir un ejercicio o su menú. El chunk inicial pesa unos 104 kB comprimidos;
  CodeMirror y los parsers solo llegan al abrir algo que los use.
- **Transiciones** con la View Transitions API cuando el navegador la soporta, respetando
  `prefers-reduced-motion` y el ajuste de animaciones.
- **Recorrido guiado** (`src/sections/tour/`). Cada paso es una versión en miniatura de su sección, hecha
  con los mismos componentes pero sin compilador: el código, las salidas, los errores y las pruebas salen de
  `examples.json`. Así el recorrido abre al instante y no descarga nada. Mientras está abierto, la app de
  fondo queda `inert` y Pip se aparta; al cerrarlo, el foco vuelve a donde estaba.
- **Juegos** (`src/sections/games/`). La sala (`Games.svelte`) lista los juegos de `catalog.ts` y abre una
  antesala por juego para elegir el nivel. Cada juego se monta dentro de `GameShell.svelte`, que pone el
  encabezado, el reloj, los resultados y el repaso de la partida; `logic.ts` reúne lo que comparten
  (barajar, filtrar por nivel, armar tableros, el reloj que se detiene). El reloj se pausa mientras se lee
  una respuesta y cuando la pestaña queda oculta. Traza compara la salida escrita con el mismo
  `sameOutput` del corrector (`src/lib/runtimes/judge-core.js`), que ignora espacios de más.
- **Temas que cambian solos.** Floración, Cielo y Aurora toman su color de tres variables en la raíz
  (`--live-l`, `--live-c` y `--live-h`) que escribe `src/lib/ui/live-themes.svelte.ts`: cada minuto en
  Floración (según la XP del día) y en Cielo (según la hora), y cada 2 segundos en Aurora. La cuenta está en
  `live-colors.ts`, con pruebas. No escribe nada mientras el editor tiene el foco ni con la pestaña oculta,
  y cada cambio cuesta un solo recálculo de estilos.
- **Fondos** (`src/lib/ui/Backdrop.svelte`). Un SVG en línea, fijo detrás de todo, que repite un dibujo
  hecho con los colores del tema, así que cada tema tiene su versión sin imágenes aparte. Pétalos al viento
  se mueve con una transformación, que compone la GPU sin volver a pintar la página.

## Contenido

El curso se escribe en Markdown dentro de `content/<lenguaje>/` (ver la [guía de contenido](CONTENT_GUIDE.md))
y se compila en el build:

1. `scripts/content/lib.mjs` recorre módulos, temas, lecciones, ejercicios, desafíos y juegos, y valida
   la estructura de cada archivo.
2. `scripts/content/markdown.mjs` convierte el Markdown a HTML con `marked` y extensiones propias: bloques
   ejecutables, salidas esperadas, preguntas, avisos e ideas de Pip. El resaltado de sintaxis se hace en ese
   momento con los mismos parsers Lezer del editor, así que el navegador no lo recalcula.
3. `scripts/content/help.mjs` lee lo que Pip usa para ayudar: los pasos, el detalle y el caso de cada
   ejercicio, y las dudas de cada tema.
4. El resultado queda en `src/generated/<lenguaje>/`: un índice liviano con la estructura del curso, un
   archivo por tema, las dudas y los datos de los juegos.
5. `src/lib/content/loader.svelte.ts` importa cada tema con `import.meta.glob`, de modo que abrir un
   ejercicio descarga solo su tema. Las dudas de un mundo llegan la primera vez que se pregunta algo.

Las soluciones y los casos ocultos viajan dentro del tema, pero la interfaz los muestra solo cuando
corresponde. Esconderlos de verdad exigiría un servidor, y en una herramienta de estudio no hace falta.

### Restricciones por módulo

Los cursos avanzan módulo a módulo, como los ramos: un ejercicio de práctica solo puede usar lo que el curso
enseñó hasta su tema, un control o certamen lo que enseñan su módulo y los anteriores, y el examen final todo.
`src/lib/content/restrictions.js` lista, por lenguaje, cada construcción que aparece en el camino (un `for`,
`split`, un `struct`, `ArrayList`, `groupby`) y el tema que la enseña. Lo usan la app y el validador:

- Cuando las pruebas pasan pero el código usa algo de más adelante, el ejercicio no cuenta como resuelto y el
  panel de pruebas dice qué quitar y en qué tema se ve (`Workspace.svelte` lo revisa al comprobar).
- Después de pasar de verdad, el panel ofrece la solución de referencia. Al terminar un desafío, los
  resultados muestran la de cada ejercicio y piden confirmación antes de mostrar las de los que quedaron sin
  resolver.
- El validador falla si una solución de referencia se adelanta al curso.

Un ejercicio puede levantar una regla con `allow` cuando su enunciado pide justo eso (ver la
[guía de contenido](CONTENT_GUIDE.md#restricciones)).

### Validación

`npm run content:check` (`scripts/content/validate.mjs`) toma cada ejercicio y:

- compila la solución en C con el mismo Clang de YoWASP que usa la app y ejecuta la de Python con CPython;
- en Java, ejecuta la solución en el motor de la app (javac y TeaVM en WebAssembly, bajo Node) y, si hay
  un JDK instalado, también en la JVM: los dos deben imprimir lo mismo. La integración continua instala
  Temurin 25; sin un JDK, el validador avisa y revisa solo el motor;
- en el mundo de datos, ejecuta la solución en Pyodide bajo Node. Cada programa ve solo las librerías que
  importa, como en una página recién abierta, y se cuentan los gráficos que el ejercicio pide;
- revisa que ninguna solución de referencia use algo que el curso todavía no enseña;
- la corre contra cada caso de prueba y compara la salida con el mismo código que usa la app
  (`src/lib/runtimes/judge-core.js`);
- exige que use a lo más la mitad del tiempo permitido. Si se pasa, la repite junto a un programa de tiempo
  conocido, para que un equipo más lento u ocupado no dé fallas falsas;
- revisa los archivos que el programa debe crear;
- comprueba que los ejemplos de salida del enunciado coincidan con algún caso;
- revisa que el código de los juegos compile sin advertencias, que cada nivel tenga rondas suficientes y que
  las respuestas sean correctas: la salida de Traza, la única opción de Completa que imprime lo pedido y el
  valor de cada pareja;
- ejecuta los ejemplos del recorrido guiado y comprueba la salida que muestran, el error que aparece con
  el espacio vacío y la respuesta correcta del juego;
- revisa las ayudas de Pip: que cada ejercicio tenga su plan sin código y un caso corto o una pregunta, que
  cada lección marque sus ideas y que cada duda apunte a una sección que existe y se encuentre a sí misma con
  el mismo buscador de la app;
- en todos los mundos menos Python, ejecuta los ejemplos de las lecciones, con los archivos de datos que
  muestra la lección, y compara la salida que aparece justo después de cada uno.

Con `--fill`, escribe las salidas esperadas que falten a partir de la solución. La integración continua
corre la validación completa en cada pull request.

## Ejecución de código

`src/lib/runtimes/manager.svelte.ts` es el único punto de entrada: `runCode(lenguaje, código, opciones)`
devuelve un `RunOutcome` con la salida, los diagnósticos, los archivos y el estado (`ok`, `compile-error`,
`runtime-error`, `timeout`...). Todo corre en Web Workers para que la interfaz nunca se congele.

### C

- **Compilador** (`c/compiler.worker.ts`): carga Clang 22 de YoWASP desde jsDelivr (cerca de 22 MB con
  compresión, una sola vez) y compila a WebAssembly con `-std=gnu17 -Wall -Wextra`. Los sanitizers de
  punteros nulos y de límites de arreglos se compilan como trampas, para que un acceso inválido se convierta
  en un error explicado y no en un comportamiento indefinido silencioso.
- **Ejecución** (`c/runner.worker.ts`): corre el binario sobre WASI con `@bjorn3/browser_wasi_shim`, con
  la entrada estándar, un sistema de archivos en memoria con los archivos del ejercicio y un límite de
  salida. El hilo principal termina el worker si el programa supera el tiempo límite.
- **Diagnósticos** (`c/diagnostics.ts`): traduce los mensajes de Clang y las trampas a explicaciones en
  español con línea y columna, que el editor marca en el código.
- **Biblioteca de estructuras** (`c/library.js` y `c/tdas/`): `list.h`, `stack.h`, `queue.h`, `map.h` y
  `heap.h`, con su implementación en C. El compilador suma a cada programa los `.c` de las cabeceras que
  incluye, y solo esos: un programa que escribe su propio `list_create` sin incluir `list.h` sigue
  enlazando. El validador compila lo mismo, porque lee los archivos de la misma carpeta.
- **Revisión en vivo:** mientras escribes, el editor compila en modo `-fsyntax-only` y muestra los errores
  sin ejecutar nada.

Detalle importante para el contenido: en wasm32, `long` mide 32 bits. Para números grandes se usa
`long long`.

### Python

- **Intérprete** (`python/python.worker.ts`): carga Pyodide (CPython 3.14, cerca de 6 MB) en un worker
  de módulo. `input()` lee de la entrada entregada y los archivos del ejercicio se montan en el sistema de
  archivos virtual.
- **Errores** (`python/errors.ts`): cada excepción se explica en español, con la línea donde ocurrió y un
  consejo según su tipo.

### Java

- **Compilador** (`java/compiler.worker.ts`): carga javac de OpenJDK 25 y TeaVM, compilados a
  WebAssembly por LiveCodes (`@live-codes/java-wasm`, cerca de 8 MB desde jsDelivr, una sola vez). javac
  revisa el programa y TeaVM convierte sus clases en un módulo de WebAssembly.
- **Ejecución** (`java/runner.worker.ts`): corre ese módulo en otro worker, así que detener un programa que
  no termina no obliga a cargar el compilador de nuevo.
- **Entrada** (`java/support.js`): el `Scanner` de TeaVM lee toda la entrada la primera vez que se usa, lo
  que rompe los programas interactivos y la detección de mensajes como "Ingrese un número:". Por eso el
  archivo del estudiante se compila con `Scanner`, `System.in` y `System.exit` apuntando a clases pequeñas
  que leen una línea a la vez, o un dato a la vez al corregir. El validador usa las mismas fuentes.
- **Colecciones dadas** (`java/library.js`): `Bolsa`, `Riel`, `Estante`, `Fichero` y `FilaPorFecha`, que
  los ejercicios tipo cátedra dan por hechas. El motor suma al programa las que nombra y no declara, y el
  validador se las pasa también al JDK.
- **Diagnósticos** (`java/diagnostics.ts`): explica en español los mensajes de javac y las excepciones no
  capturadas, con la línea del archivo del estudiante donde ocurrieron.

### Python para datos

- **Librerías:** el mundo de datos corre en el mismo worker de Python, con NumPy, pandas, matplotlib y
  plotnine. Se descargan la primera vez que un programa las importa (y en segundo plano al abrir el mundo)
  y se importan antes de correrlo, así que el reloj cuenta solo el programa.
- **Paquetes fuera de Pyodide** (`python/packages.js`): plotnine y mizani llegan de PyPI, fijados por URL y
  SHA-256.
- **Gráficos:** un backend propio de matplotlib manda cada figura que se muestra a la consola, en el orden
  en que se imprimió; las que quedan abiertas al final también aparecen. Las imágenes que el programa guarda
  se ven junto a sus archivos.
- **Tablas:** pandas muestra las tablas anchas completas y las ajusta al ancho, como en un notebook.

### Entrada interactiva

Si el programa pide más datos de los que se le dieron, la consola muestra lo que lleva y espera a que el
estudiante escriba la línea siguiente; luego vuelve a ejecutar con toda la entrada acumulada. Como los
programas del curso son deterministas, se siente como una terminal real.

### Corrección

`judge.ts` corre cada caso de prueba y distingue una salida incorrecta de un problema de formato (espacios o
saltos de línea), que se informa con más suavidad. Los resultados alimentan el panel de pruebas, los
intentos y la gamificación.

### Memoria

Los workers se crean con la primera ejecución y se cierran tras 10 minutos sin uso. Los binarios compilados
recientes quedan en un caché pequeño, para no recompilar el mismo código al comprobarlo.

## Estado y persistencia

| Dato                                             | Dónde                    | Módulo                      |
| ------------------------------------------------ | ------------------------ | --------------------------- |
| Ajustes y perfil                                 | localStorage             | `state/settings.svelte.ts`  |
| Progreso (XP, logros, ejercicios y hojas de Pip) | IndexedDB                | `state/progress.svelte.ts`  |
| Borradores de código                             | IndexedDB                | `state/drafts.ts`           |
| Historial de intentos                            | IndexedDB                | `state/attempts.ts`         |
| Navegación de cada lenguaje                      | memoria y hash de la URL | `state/nav.svelte.ts`       |
| Apodo del ranking                                | localStorage             | `ranking/ranking.svelte.ts` |

Las escrituras en IndexedDB se agrupan con un pequeño retardo y se vacían al ocultar o cerrar la página.
El progreso se puede exportar e importar como JSON desde Ajustes. El respaldo incluye el apodo del ranking,
para seguir con los mismos resultados en otro equipo.

Los récords de los juegos se guardan por lenguaje, juego y nivel (`c:trace:2`), con el mejor puntaje y, para
desempatar, el menor tiempo. Los récords anteriores a los niveles (`c:trace`) pasan al nivel 1 al cargar o
importar el progreso (`state/game-records.ts`).

## Eventos, gamificación y Pip

Las secciones no llaman directamente al sistema de XP ni al compañero: emiten eventos tipados
(`src/lib/events.ts`), como `exercise:checked`, `lesson:read` o `game:finished`.

- **Gamificación** (`src/lib/gamification/`): escucha esos eventos para otorgar XP (10, 20 o 35 según la
  dificultad), subir de nivel, mantener la racha diaria, revisar la meta del día y desbloquear logros y
  recompensas. A su vez emite `xp:gained`, `level:up` o `achievement:unlocked`.
- **Pip** (`src/lib/companion/`): escucha todo lo anterior y decide qué decir según la situación, su
  personalidad y el ajuste "Cuándo habla". Cada frase es una pregunta respondida (`asked`), un momento
  importante (`moment`) o conversación (`chat`); la ayuda sobre un error queda guardada como una ampolleta
  hasta que se pide. Mientras se juega una ronda o se rinde un desafío con tiempo (zonas marcadas con
  `data-pip-hush`), no dice nada sin que se lo pidan: el momento más importante espera a que termine y la
  conversación se descarta. Su cuerpo es un SVG animado que crece con el nivel del estudiante.

Así, sumar una sección nueva no obliga a tocar la gamificación: basta con emitir los eventos.

### La ayuda de Pip

Pip ayuda con reglas y con textos escritos junto al curso (ver la
[guía de contenido](CONTENT_GUIDE.md#las-ayudas-de-pip)). No usa un modelo de lenguaje, así que no inventa,
funciona sin conexión y nada de lo que se le escribe sale del navegador. El porqué está en
[RESEARCH.md](RESEARCH.md#10-cómo-ayudar-sin-dar-la-respuesta). Vive en `src/lib/companion/help/`:

- **Qué está en pantalla** (`help.svelte.ts`): el espacio de trabajo deja ahí su estado (`setBench`) y la
  tarjeta (`HelpCard.svelte`) muestra una ayuda a la vez. Cerrar la tarjeta no pierde lo avanzado.
- **"Mi salida no coincide"** (`diagnose.ts`, `explain.ts`): elige qué mirar de la última comprobación y pone
  en palabras la diferencia entre dos salidas: un dato corrido, una línea de más, un decimal redondeado, un
  mensaje con otra letra. No muestra los datos de las pruebas ocultas.
- **Dudas** (`search.js`): busca entre las dudas del mundo. Cada palabra pesa según lo rara que es, y se
  entienden sinónimos, plurales, verbos conjugados, errores de tecleo y los símbolos del código. El tema
  abierto tiene ventaja. Si ninguna duda alcanza el puntaje mínimo, busca en las lecciones.
- **Hojas** (`leaves.ts`): cinco al día, guardadas con el progreso junto a lo que ya se pagó en cada
  ejercicio.
- **Ideas en las lecciones** (`Moment.svelte`): un `IntersectionObserver` avisa cuando el estudiante se
  detiene en una idea, y `visit()` de `motion.svelte.ts` lleva a Pip hasta ahí y lo devuelve.

## Ranking

El ranking es opcional en dos sentidos: la app lo muestra solo si se compiló con `VITE_RANKING_URL` (la
publicación en Pages la toma de la variable `RANKING_URL` del repositorio), y cuenta a un estudiante solo
después de que elige un apodo en Ajustes o en el mismo panel del ranking.

- **Servidor** (`ranking/`): un Cloudflare Worker con una base D1. Guarda el apodo, el hash de una clave que
  solo conoce el navegador y el mejor resultado de cada jugador por tablero, de la semana (ISO, hora de
  Chile) y de siempre. Su guía, con la API y cómo publicarlo, está en `ranking/README.md`.
- **Tableros:** uno por lenguaje, juego y nivel (`game:c:trace:2`) y uno por desafío
  (`challenge:python:control-3`). En los juegos gana el puntaje y desempata el menor tiempo; en los desafíos,
  los ejercicios resueltos y luego el tiempo al estilo ICPC: la suma de los momentos en que se resolvió cada
  uno más 5 minutos por cada comprobación fallida antes, sin contar las que no compilan.
- **Partidas:** al empezar una ronda (`GameShell`) o un desafío (`Challenges.svelte`), la app pide al
  servidor una partida, que guarda la hora de inicio y sirve para un solo resultado. La partida de un
  desafío se guarda en su estado, así que sobrevive a recargar la página. `ChallengeRun` anota cuándo se
  resolvió cada ejercicio y cuántas comprobaciones fallaron, y `rankResult` (`run.ts`) arma lo que se envía.
- **Qué se revisa:** el servidor no puede repetir una partida, así que solo descarta lo imposible: un
  puntaje mayor al máximo del tablero, un tiempo fuera de lo que permite el reloj, una ronda más corta de lo
  que alguien puede jugarla o un desafío con más ejercicios de los que tiene. Esos límites están en
  `ranking/src/rules.json`, generado desde el contenido por `npm run ranking:rules`; una prueba falla si
  quedó desactualizado.
- **Sin conexión:** si el servidor no responde, la pantalla de resultados lo dice en una línea y todo lo
  demás sigue igual. Si el servidor ya no reconoce al jugador, la app olvida el apodo y ofrece elegir otro.

## Sin conexión

`scripts/pwa/vite-plugin.mjs` genera `sw.js` en cada build a partir de `scripts/pwa/sw.js`, con la lista de
archivos y una versión calculada a partir de su contenido.

- **Instalación:** precarga la app completa, con todos los cursos, en un caché con la versión en el nombre.
  Son 3,1 MB de descarga, que ocupan 13,1 MB en el equipo.
- **Archivos de la app:** se sirven desde el caché; como llevan hash en el nombre, nunca quedan obsoletos.
- **Compiladores:** los archivos de jsDelivr (Clang, Pyodide, javac y TeaVM) y las librerías de PyPI se
  guardan en un caché aparte la primera vez que se usan y sobreviven a las actualizaciones. Ajustes muestra
  el espacio usado y permite liberarlo.
- **Actualizaciones:** la versión nueva se instala en segundo plano y aparece un aviso
  con el botón "Actualizar ahora", que guarda los borradores pendientes y recarga.
- **Página de otra versión:** GitHub Pages deja que el navegador guarde `index.html` diez minutos. Sin la
  copia instalada, esa página puede pedir un archivo principal que ya no existe. Un script en `index.html`
  lo detecta y recarga una vez; si la app sigue sin cargar, muestra un mensaje con el botón "Recargar".

En desarrollo el service worker no se registra, para no interferir con la recarga en caliente.

## Agregar un mundo

La interfaz, el progreso, los juegos y el compañero no dependen del mundo. Para sumar uno nuevo:

1. Agrega su contenido en `content/<id>/`, con la misma estructura que los demás, y súmalo a `WORLDS` en
   `scripts/content/lib.mjs`: el lenguaje de su código, el tiempo límite por caso y con qué lo valida.
2. Si su lenguaje ya tiene motor, basta con apuntar a él, como `datos` apunta a `python`. Si no, escribe un
   worker en `src/lib/runtimes/<id>/` que devuelva salida, diagnósticos y archivos, conéctalo en
   `manager.svelte.ts` y enseña al validador a ejecutarlo.
3. Regístralo en `src/lib/languages/registry.ts`: nombre, curso, motor, color, ícono, tamaño de la
   descarga, código inicial y soporte del editor. Los seis pétalos de mundo ya están tomados, así que
   necesita una familia de color nueva en `src/styles/themes.css` y en el tipo `Petal` (ver
   [el diseño](DESIGN.md#los-pétalos)).
4. Agrega su id a `LangId` en `src/lib/content/types.ts`, y su motor a `RuntimeId` si es nuevo.
5. Escribe sus reglas en `src/lib/content/restrictions.js`, los temas de cada nivel de juego en
   `src/sections/games/catalog.ts` y, si quieres, sus ejemplos del recorrido en
   `src/sections/tour/examples.json`; sin ellos, el recorrido usa los de su lenguaje.

## Calidad

- `svelte-check` y TypeScript estricto, ESLint y Prettier.
- Pruebas unitarias con Vitest para la comparación de salidas, las restricciones, el motor de Java y sus
  diagnósticos, los paquetes de Python, la ayuda de Pip, los temas de color y el ranking. Las que se llaman
  `*.svelte.test.ts` corren con la versión de Svelte para navegadores, porque necesitan que se ejecuten los
  efectos.
- Validación completa del contenido con los compiladores reales.
- La integración continua corre todo lo anterior y el build en cada pull request; cada push a `main` publica
  el sitio en GitHub Pages.
