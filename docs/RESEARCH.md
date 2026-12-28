# Investigación y decisiones

Bitbloom nació como reemplazo de una aplicación de escritorio hecha con Electron. Antes de escribir código
revisamos cómo resuelven el problema otros proyectos y qué dice la evidencia sobre aprender a programar.
Este documento resume las preguntas, las alternativas y lo que se decidió.

## 1. ¿Web o escritorio?

La aplicación de referencia estaba hecha con Electron, que incluye su propia copia de Chromium y de Node.js
en cada instalación. En este equipo ocupaba **777 MB** (211 MB el ejecutable, 334 MB de recursos y 123 MB
de contenido) y, al abrirla, sumaba un navegador completo a la memoria.

| Opción                    | A favor                                                                    | En contra                                                                                     |
| ------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Electron                  | Un solo motor en todos los sistemas; acceso total al equipo.               | Instalaciones de cientos de MB y un Chromium extra en memoria por cada app.                   |
| Tauri                     | Usa el webview del sistema: instaladores y consumo de memoria mucho menores. | Requiere compilar para cada sistema y el webview cambia entre plataformas.                    |
| **App web instalable (PWA)** | Sin instalación, corre en el navegador que el estudiante ya tiene abierto, funciona en el celular y en los computadores del laboratorio, se actualiza sola y se publica gratis. | Depende de las capacidades del navegador y los compiladores deben descargarse una vez. |

**Decisión: aplicación web instalable.** Las comparaciones entre Electron y Tauri muestran que el peso y
la memoria vienen sobre todo de incluir un navegador propio. Una PWA evita ese costo por completo: el
navegador ya está abierto. Con el service worker, Bitbloom se instala, abre sin conexión y se actualiza sin
reinstalar.

Resultado medido:

| Medida                                     | App de referencia (Electron) | Bitbloom                     |
| ------------------------------------------ | ---------------------------- | ---------------------------- |
| Instalación o descarga inicial             | 777 MB                       | 2,8 MB (98 kB para empezar)  |
| Con los compiladores de C y Python         | incluido                     | 121 MB en el caché, opcional |
| Datos del estudiante                       | archivo local                | menos de 0,1 MB en IndexedDB |

El build usa rutas relativas, así que el mismo resultado podría empaquetarse más adelante con Tauri si
hiciera falta una versión de escritorio.

## 2. ¿Cómo ejecutar el código sin un servidor?

Un servicio de compilación remoto obliga a mantener servidores, agrega latencia, tiene cuotas y no funciona
sin internet. Se descartó desde el principio.

### C

| Alternativa                                   | Evaluación                                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [xcc](https://github.com/tyfkda/xcc)          | Compilador de C pequeño que genera WebAssembly en el navegador. Muy liviano, pero implementa un subconjunto de C y sus mensajes de error son escuetos. |
| [browsercc](https://github.com/BertalanD/browsercc), [CWASM](https://github.com/wyllianbs/CWASM) | Proyectos experimentales que muestran Clang en el navegador; útiles como referencia, no como base mantenida. |
| **[YoWASP Clang](https://yowasp.org)**        | Clang y LLVM reales compilados a WebAssembly, publicados en npm con versiones fijas. La descarga es mayor (cerca de 22 MB con compresión), pero se hace una vez y queda en caché. |

**Decisión: Clang 22 de YoWASP.** Pesa más, pero es el compilador real: las advertencias y errores son los
mismos que el estudiante verá en el laboratorio, y la validación del contenido usa exactamente el mismo
compilador. Los programas compilados corren sobre WASI con
[browser_wasi_shim](https://github.com/bjorn3/browser_wasi_shim), con entrada estándar y archivos en
memoria.

### Python

**Decisión: [Pyodide](https://pyodide.org)**, que es CPython compilado a WebAssembly (cerca de 6 MB). A
diferencia de las reimplementaciones de Python en JavaScript, se comporta exactamente como el Python que se
instala en el computador, con los mismos mensajes de error. Cursos gratuitos como
[futurecoder](https://futurecoder.io) muestran que enseñar Python sobre Pyodide funciona a escala.

### Java

| Alternativa                                   | Evaluación                                                                                                         |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [CheerpJ](https://cheerpj.com)                | Una JVM completa en WebAssembly, capaz de correr el JDK real. Es gratis para proyectos sin fines comerciales si se carga desde la CDN de Leaning Technologies; alojarlo aparte exige una licencia comercial, y está hecho para el navegador, así que el validador no podría usar el mismo motor. |
| Un servicio de compilación remoto             | Descartado por las mismas razones que en C.                                                                        |
| **[java-wasm de LiveCodes](https://github.com/live-codes/java)** | javac de OpenJDK 25 y TeaVM compilados a WebAssembly, publicados en npm con versiones fijas (cerca de 8 MB), con licencias abiertas: Apache-2.0 y GPL-2.0 con Classpath Exception. TeaVM no trae la biblioteca completa del JDK, pero sí lo que usa un curso de programación orientada a objetos. |

**Decisión: javac y TeaVM, en la versión de LiveCodes.** javac es el compilador real, así que los errores de
compilación son los del laboratorio. La ejecución pasa por TeaVM, que traduce las clases a WebAssembly; como
no es la JVM, el validador corre cada programa del curso en el motor y en un JDK 25 y exige que los dos
impriman lo mismo. Las diferencias que aparecieron (un `Scanner` que lee toda la entrada de una vez, la
falta de `System.exit`, abrir archivos por nombre) se resolvieron con clases pequeñas que se compilan junto
al programa del estudiante.

### Python para datos

**Decisión: el mismo Pyodide.** Pyodide trae NumPy, pandas y matplotlib compilados a WebAssembly, y suman
cerca de 25 MB. El ggplot de Python es [plotnine](https://plotnine.org), que no viene con Pyodide pero está
escrito en Python puro: se instala desde PyPI junto a mizani, con la URL y el hash SHA-256 fijos, y con
SciPy y statsmodels suma otros 24 MB. Todo se descarga solo cuando un programa lo importa y queda en el
caché.

En todos los casos el código corre en Web Workers, para que un ciclo infinito no congele la interfaz y se
pueda detener.

## 3. ¿Qué editor de código?

| Editor          | Evaluación                                                                                                      |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| Monaco          | El editor de VS Code. Muy completo, pero pesado y con soporte limitado en celulares.                             |
| Ace             | Liviano y maduro, con una arquitectura más antigua.                                                              |
| **CodeMirror 6** | Modular (se incluye solo lo que se usa), accesible y con buen soporte táctil.                                   |

**Decisión: CodeMirror 6.** Replit comparó los tres editores al elegir el suyo, y Sourcegraph documentó su
migración de Monaco a CodeMirror por tamaño y rendimiento. Como ventaja adicional, sus parsers (Lezer) se
reutilizan en el build para resaltar el código de las lecciones sin costo en el navegador.

## 4. ¿Qué ayuda a aprender?

- **Gamificación con moderación.** El meta-análisis de Sailer y Homner (2020) encontró efectos positivos
  pequeños de la gamificación sobre el aprendizaje cognitivo (g = 0,49), la motivación (g = 0,36) y la
  conducta, y que la ficción y la interacción moderan los efectos conductuales. Por eso Bitbloom usa XP,
  niveles, rachas y logros, con un elemento narrativo (Pip, que crece con el estudiante), sin convertir la
  app en un juego que distraiga del código.
- **Problemas de Parsons.** Ericson, Margulieux y Rick (2017) compararon resolver problemas de Parsons
  (ordenar líneas de código desordenadas) con escribir o corregir código: los estudiantes los resolvieron
  más rápido y aprendieron lo mismo. Es la base del juego "Ordena el código".
- **Retroalimentación inmediata y gradual.** Cada ejercicio se corrige al instante con casos visibles y
  ocultos, y las pistas se desbloquean de a poco según los intentos, para que pedir ayuda no regale la
  solución.
- **Errores explicados.** Los mensajes de Clang, de Python y de javac se traducen al español, se marcan en la línea
  exacta y se acompañan de una sugerencia. El tema "Errores frecuentes" de Python enseña a leer un error.

## 5. ¿Qué cubren los ramos?

Los cursos corresponden a ramos de Ingeniería en Informática. En C y en Python, el orden de los temas sigue
el material de estudio de esos ramos:

- **Fundamentos de Programación (C):** tipos, entrada y salida, decisiones, ciclos, funciones,
  recursividad, punteros, arreglos, matrices, structs, ordenamiento y búsqueda, memoria dinámica, cadenas y
  archivos.
- **Fundamentos de Algoritmos (Python):** entrada y salida, operadores, decisiones, errores frecuentes,
  ciclos, descomposición numérica, funciones, listas, tuplas y cadenas.
- **Programación Avanzada (Java):** la clase `Main`, la lectura con `BufferedReader`, tipos, decisiones,
  ciclos, métodos y arreglos; clases, encapsulamiento, sobrecarga y arreglos de objetos; colecciones y
  sistemas de varios niveles que se apoyan en ellas; diagramas de clases y asociaciones en UML; herencia y
  polimorfismo; clases abstractas, interfaces y `enum`; excepciones y archivos; reparto de responsabilidades
  y principios de diseño, y un sistema completo que junta todo.
- **Análisis Inteligente de Datos (Python):** arreglos de NumPy, Series y DataFrames de pandas, limpiar,
  agrupar y combinar tablas, gráficos con matplotlib y con plotnine, y análisis exploratorio: estadística
  descriptiva, correlación y preparación de datos.
- **Estructura de Datos (C):** memoria y TDAs lineales (listas, pilas y colas), mapas con tabla hash y
  ordenados, árboles balanceados, montículos y grafos. Cada estructura se usa primero como TDA y después se
  programa por dentro.
- **Análisis y Diseño de Algoritmos (Python):** algoritmos iterativos y sus invariantes, notación asintótica,
  divide y vencerás, recurrencias y experimentos, grafos, programación dinámica, algoritmos voraces y
  problemas NP-difíciles.

Cada curso avanza por módulos y cada ejercicio usa solo lo que se vio hasta él; los controles y certámenes,
lo de su módulo y los anteriores, y el examen final, todo.

Los controles y certámenes imitan el formato de las evaluaciones del ramo, con problemas originales. En
Python, por ejemplo, piden aproximar funciones con series usando funciones propias, sin `math`; en Java, las
cátedras entregan colecciones ya escritas, de las que solo se conocen los métodos.

## 6. Legibilidad y accesibilidad

- La fuente es [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/), del Braille
  Institute, pensada para lectores con baja visión: cada letra tiene una forma propia, así que los
  caracteres parecidos (0 y O; l, I y 1) no se confunden. La versión Mono hace lo mismo en el código. La
  versión Next (2025) agrega pesos variables de 200 a 800.
- Todos los temas cumplen el contraste AA de WCAG 2.2 para el texto y para cada color de sintaxis (detalle
  en [DESIGN.md](DESIGN.md)).
- Las animaciones respetan `prefers-reduced-motion` y se pueden reducir desde Ajustes.

## 7. La voz del compañero

Hasta la versión 1.1, Pip hablaba con una voz al estilo "animalese" de algunos videojuegos, que se suele
recrear uniendo grabaciones de cada letra con cambios de tono, como hace
[animalese.js](https://github.com/Acedio/animalese.js). Bitbloom la sintetizaba con Web Audio a partir de las
formantes de las vocales. La mayoría de quienes probaron la app la silenciaba, así que en la 1.2 se quitó:
Pip se expresa con texto, caras y movimiento, y habla sin que le pregunten solo en los momentos importantes.

## 8. ¿Cómo enseñar a usar la app?

Quienes probaron la 1.1 pidieron una introducción, porque la app tiene varias secciones. La evidencia
advierte contra el tutorial clásico de tarjetas que se leen antes de empezar:

- En un estudio con 70 personas y cuatro aplicaciones, quienes leyeron el tutorial resolvieron las tareas
  igual que quienes lo saltaron (91 % y 94 %, sin diferencia significativa), no fueron más rápidos y las
  encontraron más difíciles (Kendrick, 2020).
- Los tutoriales interrumpen, se olvidan pronto y se suelen saltar. Funciona mejor la ayuda en contexto,
  fácil de cerrar y de volver a encontrar, y destaca un tutorial que pedía hacer la tarea en lugar de solo
  mostrarla (Laubheimer, 2023).
- En un estudio cualitativo con 11 personas, los recorridos interactivos funcionaron en general mejor que
  los estáticos (Behnam y Budiu, 2022).

Por eso la presentación dura unos diez segundos y se salta con un toque, y el recorrido se hace en lugar
de leerse: cada paso trae una versión en miniatura de su sección para probar. Es opcional de principio a
fin, se puede volver a ver desde Ajustes o desde el menú de Pip, y convive con la ayuda en contexto: Pip
explica la sección en que estás cuando se lo preguntas y guarda una pista cuando algo falla.

## 9. ¿Cómo armar un ranking que no desanime?

Quienes probaron la 1.1 pidieron un ranking global en los juegos y desafíos, ordenado por tiempo. Un
ranking motiva a quienes van arriba, pero los estudios advierten sobre el resto:

- Una tabla absoluta, con la posición de todos, puede desanimar a quienes van más abajo. En clases en
  línea de universidades de Hong Kong, quienes iban al medio y abajo de una tabla así dijeron sentir más
  presión de sus compañeros, y una tabla relativa les pesó menos y los ayudó a fijarse metas propias
  (Bai y Hew, 2025).

Por eso el ranking de Bitbloom es opcional (nadie aparece sin elegir un apodo), muestra solo a los diez
primeros y tu propio puesto, que solo ves tú, y tiene una tabla semanal que empieza de cero cada lunes
además de la histórica.

Para los desafíos se usa el orden del [ICPC](https://icpc.global), la competencia universitaria de
programación: gana quien resuelve más y, si empatan, el menor tiempo total, que suma el momento en que se
aceptó cada problema más una penalización por cada envío rechazado antes de resolverlo. En el ICPC son 20
minutos por envío, no cuentan los errores de compilación ni los problemas sin resolver (NAC, 2024). Como
un desafío de Bitbloom dura 90 minutos y no cinco horas, la penalización es de 5 minutos.

El servidor es un Cloudflare Worker con una base D1. El plan gratuito permite 5 millones de filas leídas
y 100 mil escritas al día, con 5 GB de espacio; desde septiembre de 2026, al pasarse, las consultas fallan
hasta el día siguiente (Cloudflare). Un resultado escribe unas pocas filas y una tabla lee unas pocas por
jugador, así que alcanza para miles de partidas diarias. Si falla, la app avisa que ese resultado no se
envió y todo lo demás sigue igual.

## 10. ¿Cómo ayudar sin dar la respuesta?

Con la materia y las pistas, un estudiante todavía puede quedarse detenido: no entiende el enunciado, no sabe
por dónde partir o no ve por qué su salida está mal. Lo más directo sería un chat con inteligencia
artificial, pero la evidencia pide cuidado:

- En un experimento con cerca de mil estudiantes de enseñanza media, en clases de matemáticas, quienes
  practicaron con un chat sin límites sacaron notas un 48 % mejores en esa práctica, pero después, sin él,
  rindieron un 17 % peor que quienes nunca lo tuvieron. Con un tutor que daba pistas preparadas por profesores
  en vez de la respuesta, la práctica mejoró un 127 % y el daño casi desapareció (Bastani y otros, 2025).
- En un curso introductorio de programación, una sección tuvo que resolver a mano un caso de prueba antes de
  escribir código. El 76 % de ese grupo terminó el ejercicio, frente al 53 % del otro, y con menos envíos (4,5
  frente a 7,6 en promedio). Es un estudio pequeño, de unas cuarenta personas, y sus autores no lo dan por
  concluyente (Prather y otros, 2019).
- En otro curso, con 265 estudiantes y durante un semestre, enseñar los procedimientos divididos en pasos con
  nombre mejoró los controles semanales. Las pruebas grandes no mejoraron en promedio, pero menos estudiantes
  abandonaron o reprobaron (Margulieux, Morrison y Decker, 2020).

Por eso Pip pide un caso a mano, dice los pasos en palabras y hace preguntas sobre la salida, pero no escribe
código ni usa inteligencia artificial. Todo lo que responde está escrito y revisado junto con el curso, o sale
de comparar dos salidas. A cambio, solo sabe lo que alguien escribió: cuando no encuentra una duda, lo dice y
ofrece la lección más cercana.

Las cinco hojas diarias son una decisión de diseño, no un número que salga de un estudio. Buscan que primero se
intente, y por eso resolver sin ayuda devuelve una. Entender el enunciado y preguntar por la materia no tienen
límite, porque ahí más ayuda no reemplaza el trabajo de programar.

## Fuentes

- Sailer, M. y Homner, L. (2020). The Gamification of Learning: a Meta-analysis. *Educational Psychology
  Review*, 32, 77-112. https://link.springer.com/article/10.1007/s10648-019-09498-w
- Kendrick, A. (2020). Mobile Tutorials: Wasted Effort or Efficiency Boost? Nielsen Norman Group.
  https://www.nngroup.com/articles/mobile-tutorials/
- Laubheimer, P. (2023). Onboarding Tutorials vs. Contextual Help. Nielsen Norman Group.
  https://www.nngroup.com/articles/onboarding-tutorials/
- Behnam, S. y Budiu, R. (2022). AR-Onboarding Walkthroughs in Mobile Apps. Nielsen Norman Group.
  https://www.nngroup.com/articles/ar-walkthroughs/
- Ericson, B., Margulieux, L. y Rick, J. (2017). Solving Parsons Problems versus Fixing and Writing Code.
  *Koli Calling '17*. Resumen y trabajos relacionados en https://par.nsf.gov/servlets/purl/10510497
- Tauri vs. Electron: performance, bundle size, and the real trade-offs.
  https://dev.to/gethopp/tauri-vs-electron-performance-bundle-size-and-the-real-trade-offs-1el4
- Ace, CodeMirror, and Monaco: A Comparison of the Code Editors You Use in the Browser. Replit.
  https://replit.com/blog/code-editors
- Migrating from Monaco Editor to CodeMirror. Sourcegraph. https://sourcegraph.com/blog/migrating-monaco-codemirror
- Running a C compiler in a browser. https://dev.to/tyfkda/running-a-c-compiler-in-a-browser-4g9h
- How I run a real C compiler in the browser with WebAssembly.
  https://dev.to/avinashkori/how-i-run-a-real-c-compiler-in-the-browser-with-webassembly-5375
- YoWASP. https://yowasp.org
- Pyodide. https://pyodide.org
- java-wasm (javac y TeaVM en WebAssembly). LiveCodes. https://github.com/live-codes/java
- TeaVM. https://teavm.org
- CheerpJ. Leaning Technologies. https://cheerpj.com
- plotnine. https://plotnine.org
- futurecoder. https://futurecoder.io
- PWA checklist. web.dev. https://web.dev/pwa-checklist/
- Atkinson Hyperlegible. Braille Institute. https://www.brailleinstitute.org/freefont/
- Recursive. Arrow Type. https://github.com/arrowtype/recursive
- WCAG 2.2, criterio 1.4.3 (contraste mínimo). https://www.w3.org/TR/WCAG22/#contrast-minimum
- Bastani, H., Bastani, O., Sungu, A., Ge, H., Kabakcı, Ö. y Mariman, R. (2025). Generative AI without
  guardrails can harm learning: Evidence from high school mathematics. *PNAS*, 122(26), e2422633122.
  https://ideas.repec.org/a/nas/journl/v122y2025pe2422633122.html
- Prather, J., Pettit, R., Becker, B. A., Denny, P., Loksa, D., Peters, A., Albrecht, Z. y Masci, K. (2019).
  First Things First: Providing Metacognitive Scaffolding for Interpreting Problem Prompts. *SIGCSE '19*.
  https://doi.org/10.1145/3287324.3287374
- Margulieux, L. E., Morrison, B. B. y Decker, A. (2020). Reducing withdrawal and failure rates in
  introductory programming with subgoal labeled worked examples. *International Journal of STEM Education*,
  7, 19. https://doi.org/10.1186/s40594-020-00222-7
- Bai, S. y Hew, K. F. (2025). How different gamified leaderboards affect individual students' learning
  engagement, strategies, performance, and perceptions in online classes. Educational Technology & Society,
  28(4), 42-61. https://hub.hku.hk/handle/10722/368255
- ICPC North America Championship (2024). Judging Notes.
  https://image.icpc.global/nac2024/doc/Judging-Notes-NAC2024.pdf
- Cloudflare. D1 pricing. https://developers.cloudflare.com/d1/platform/pricing/
- Cloudflare (2026). D1 free tier limit enforcement.
  https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/
