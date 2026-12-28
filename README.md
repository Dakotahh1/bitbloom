<p align="center">
  <img src="public/social-card.png" alt="Bitbloom: aprende a programar, un bit a la vez" width="820" />
</p>

<p align="center">
  <a href="https://dakotahh1.github.io/bitbloom/"><strong>Abrir Bitbloom</strong></a>
  ·
  <a href="docs/CONTENT_GUIDE.md">Escribir contenido</a>
  ·
  <a href="CONTRIBUTING.md">Contribuir</a>
  ·
  <a href="CHANGELOG.md">Cambios</a>
</p>

<p align="center">
  <a href="https://github.com/Dakotahh1/bitbloom/actions/workflows/ci.yml"><img src="https://github.com/Dakotahh1/bitbloom/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/Dakotahh1/bitbloom/actions/workflows/deploy.yml"><img src="https://github.com/Dakotahh1/bitbloom/actions/workflows/deploy.yml/badge.svg" alt="Publicación" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-c6f24e" alt="Licencia MIT" /></a>
</p>

Bitbloom es una plataforma para aprender a programar en **C**, **Python** y **Java**, a construir estructuras
de datos en C, a diseñar y analizar algoritmos y a analizar datos con **pandas**, pensada para los ramos de
programación de la universidad: Fundamentos de Programación (C), Fundamentos de Algoritmos (Python),
Programación Avanzada (Java), Estructura de Datos (C), Análisis y Diseño de Algoritmos (Python) y Análisis
Inteligente de Datos (Python con NumPy, pandas, matplotlib y plotnine). Los programas se compilan y ejecutan en tu propio equipo, dentro del
navegador, con Clang, CPython, javac y TeaVM compilados a WebAssembly. No hay cuentas ni anuncios: tu
progreso vive en tu navegador. Lo único que puede salir de él es lo que tú envíes al ranking, si eliges
participar con un apodo.

**Lenguajes disponibles:** C, Python, Java, Python para datos, estructuras de datos en C y algoritmos en Python. Más lenguajes
próximamente: C++, SQL y JavaScript.

## Qué incluye

| Sección       | Contenido                                                                                                                                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Aprender**  | 213 lecciones paso a paso en 89 temas, con ejemplos que se editan y ejecutan en la misma página, preguntas rápidas y avisos sobre los errores más comunes.                                                     |
| **Practicar** | 722 ejercicios con corrección automática (casos visibles y ocultos), al menos ocho por tema y de dificultad variada, con pistas que se desbloquean de a poco. Cada uno usa solo lo que el curso enseñó hasta ahí, y al resolverlo se ve la solución de referencia y su explicación. Los errores se marcan en la línea exacta y se explican en español. |
| **Desafíos**  | 43 controles, certámenes y retos con tiempo, con el formato de las evaluaciones del semestre. Cada uno usa solo la materia vista hasta su módulo, y los exámenes finales, todo el curso. Se rinden en modo examen, sin pistas ni material. |
| **Juegos**    | Siete juegos en tres niveles cada uno: Predice la salida, Traza, Completa, Caza el bug, Ordena el código (problemas de Parsons), Parejas y Teclado veloz. El reloj se detiene al responder y al final se repasa cada ronda. |
| **Ranking**   | Opcional: con un apodo, tu mejor resultado en cada nivel de los juegos y en cada desafío entra a un ranking semanal y a uno histórico. Muestra a los diez primeros y a quienes van justo antes y después de ti. Solo se guardan el apodo y los resultados. |
| **Progreso**  | XP, niveles, racha diaria, 29 logros, mapa de actividad y una agenda para planificar controles, certámenes y entregas.                                                                                       |
| **Pip**       | Un compañero que te ayuda sin darte la respuesta: hace un caso a mano contigo para entender el enunciado, te dice los pasos en palabras, explica en qué se diferencia tu salida y responde dudas de la materia (hay 1187 escritas). En las lecciones se detiene en lo importante. Parte de la ayuda gasta una de sus cinco hojas diarias, y resolver sin ayuda las recupera. También recuerda tomar pausas y celebra tus avances. Su nombre, aspecto y personalidad se pueden cambiar. |
| **Ajustes**   | Ocho temas o el del sistema, entre ellos uno de alto contraste y tres que cambian de color solos (con tu meta del día, con la hora y como una aurora), seis fondos, escala y densidad de la interfaz, animaciones, fuente y tamaño del código, ligaduras, sonido y respaldo del progreso. Los temas y fondos más vistosos se desbloquean subiendo de nivel. |

La primera vez, una presentación corta y un recorrido guiado muestran cada sección con un ejemplo que se
prueba ahí mismo. Se puede saltar y volver a ver desde Ajustes.

Bitbloom se puede instalar como aplicación en el computador o el celular y funciona sin conexión: una vez que
ejecutaste código en un lenguaje, su compilador queda guardado. En el mundo de datos, los gráficos de
matplotlib y plotnine aparecen en la misma consola, en el orden en que el programa los muestra.

## Cómo funciona

| Pieza                 | Tecnología                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------ |
| Interfaz              | [Svelte 5](https://svelte.dev), TypeScript y [Vite](https://vite.dev)                            |
| Editor                | [CodeMirror 6](https://codemirror.net) con diagnósticos en vivo                                  |
| C                     | Clang 22 de [YoWASP](https://yowasp.org) en un Web Worker; los programas corren sobre WASI        |
| Python                | [Pyodide](https://pyodide.org) (CPython 3.14) en un Web Worker                                    |
| Java                  | javac de OpenJDK 25 y [TeaVM](https://teavm.org), de [java-wasm](https://github.com/live-codes/java), en dos Web Workers |
| Python para datos     | El mismo Pyodide, con NumPy, pandas, matplotlib y [plotnine](https://plotnine.org)               |
| Estructuras en C      | El mismo Clang, con una biblioteca de TDAs: listas, pilas, colas, mapas y colas con prioridad    |
| Algoritmos en Python  | El mismo Pyodide; un ejercicio puede pedir que una parte, como ordenar o buscar, se escriba a mano |
| Contenido             | Markdown con bloques YAML, validado con los compiladores reales y empaquetado por tema            |
| Datos del estudiante  | IndexedDB y localStorage, con exportación e importación en JSON                                   |
| Sin conexión          | Service worker propio, generado en cada build                                                     |
| Ranking (opcional)    | Un [Cloudflare Worker](https://developers.cloudflare.com/workers/) con una base D1, en `ranking/` |

Algunas decisiones para que la app sea liviana:

- La carga inicial pesa unos 104 kB comprimidos. El editor, los juegos y cada tema del curso se descargan
  recién cuando se abren.
- Los compiladores se descargan solo la primera vez que ejecutas código (cerca de 22 MB para C, 6 MB para
  Python y 8 MB para Java; las librerías de datos suman unos 25 MB, y plotnine otros 24 MB) y se pueden
  liberar desde Ajustes.
- Cada motor corre en sus propios workers, que se cierran tras 10 minutos sin uso para devolver la memoria.
- Los programas de los estudiantes tienen límites de tiempo y de salida, así que un ciclo infinito no
  congela la página.

El detalle está en [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), el sistema visual en
[docs/DESIGN.md](docs/DESIGN.md) y el porqué de cada elección, con fuentes, en
[docs/RESEARCH.md](docs/RESEARCH.md).

## Desarrollo

Necesitas [Node.js](https://nodejs.org) 22.13 o superior y, para validar el contenido, Python 3. Con un JDK
25 instalado (`JAVA_HOME` o `javac` en el `PATH`), el validador compara además cada programa de Java con la
JVM.

```bash
git clone https://github.com/Dakotahh1/bitbloom.git
cd bitbloom
npm install
npm run dev
```

| Comando                 | Qué hace                                                                    |
| ----------------------- | --------------------------------------------------------------------------- |
| `npm run dev`           | Servidor de desarrollo en `http://localhost:5173`, con recarga del contenido |
| `npm run build`         | Build de producción en `dist/`, con el service worker                       |
| `npm run preview`       | Sirve el build de producción para probarlo                                  |
| `npm run check`         | Revisión de tipos con `svelte-check`                                        |
| `npm run lint`          | ESLint                                                                      |
| `npm run format`        | Formatea con Prettier                                                       |
| `npm test`              | Pruebas unitarias con Vitest                                                |
| `npm run content:check` | Compila y ejecuta cada solución del curso contra sus casos de prueba         |
| `npm run content:build` | Regenera el contenido empaquetado en `src/generated/`                       |
| `npm run ranking:rules` | Regenera los límites del ranking a partir de los juegos y desafíos          |
| `npm run icons`         | Regenera los íconos y la imagen para redes desde `scripts/brand/`          |

## Estructura

```
content/              Curso en Markdown: lecciones, ejercicios, desafíos y juegos por mundo
docs/                 Arquitectura, guía de contenido, diseño e investigación
public/               Íconos, manifest y archivos que se publican tal cual
ranking/              Servidor del ranking: Cloudflare Worker, base D1 y su guía
scripts/
  brand/              Logo e imagen para redes, dibujados en código
  content/            Compilador y validador del contenido
  pwa/                Plantilla y plugin del service worker
src/
  lib/
    companion/        Pip: comportamiento, frases, aspecto, movimiento y ayuda
    components/       Componentes de interfaz reutilizables
    content/          Carga y presentación de lecciones
    editor/           CodeMirror y resaltado de sintaxis
    gamification/     XP, niveles, rachas, logros y recompensas
    languages/        Registro de mundos: el punto de entrada para sumar uno nuevo
    ranking/          Cliente del ranking, su panel y el formulario del apodo
    runtimes/         Compilación, ejecución y corrección en Web Workers
    shell/            Barra lateral, barra superior y celebraciones
    state/            Ajustes, progreso, navegación y borradores persistentes
    workspace/        Consola, pruebas y material de apoyo del ejercicio
  sections/           Una carpeta por pantalla: inicio, aprender, practicar, desafíos, juegos...
  styles/             Tokens de diseño, temas y estilos base
```

## Contribuir

Las correcciones de contenido son igual de bienvenidas que las de código. Lee
[CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request y, si vas a escribir lecciones o
ejercicios, [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md).

## Créditos

Diseñado y desarrollado por [Dakotahh1](https://github.com/Dakotahh1).

Bitbloom se apoya en proyectos abiertos: [YoWASP Clang](https://yowasp.org) (ISC, LLVM bajo Apache 2.0 con
excepción LLVM), [Pyodide](https://pyodide.org) (MPL 2.0), [java-wasm](https://github.com/live-codes/java)
(Apache 2.0, con TeaVM bajo Apache 2.0 y javac de OpenJDK bajo GPL 2.0 con Classpath Exception),
[NumPy](https://numpy.org) y [pandas](https://pandas.pydata.org) (BSD),
[matplotlib](https://matplotlib.org) (licencia basada en la PSF), [plotnine](https://plotnine.org) (MIT),
[CodeMirror](https://codemirror.net) (MIT),
[Svelte](https://svelte.dev) (MIT), [browser_wasi_shim](https://github.com/bjorn3/browser_wasi_shim) (MIT o
Apache 2.0), [Phosphor Icons](https://phosphoricons.com) (MIT) y las tipografías
[Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/),
[Recursive](https://github.com/arrowtype/recursive) y [Monocraft](https://github.com/IdreesInc/Monocraft),
todas bajo la SIL Open Font License.

## Licencia

[MIT](LICENSE) © 2026 Dakotahh1
