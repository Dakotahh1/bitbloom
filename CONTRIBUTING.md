# Cómo contribuir

Gracias por querer mejorar Bitbloom. Sirven igual una corrección de un enunciado, un ejercicio nuevo, un
error reportado con cuidado o un cambio de código. Esta guía explica cómo trabajamos para que tu aporte se
pueda revisar rápido.

Al participar aceptas el [código de conducta](CODE_OF_CONDUCT.md).

## Antes de empezar

- **Errores y propuestas:** busca primero entre los [issues](https://github.com/Dakotahh1/bitbloom/issues)
  abiertos. Si no existe, abre uno con la plantilla que corresponda.
- **Errores en el contenido** (un enunciado confuso, una prueba incorrecta, una explicación que no se
  entiende): usa la plantilla "Error en el contenido" e indica el lenguaje y el ejercicio o la lección.
- **Cambios grandes:** conversa la idea en un issue antes de programarla, para no duplicar trabajo.
- **Vulnerabilidades:** no las publiques en un issue; sigue la [política de seguridad](SECURITY.md).

## Preparar el entorno

Necesitas Node.js 22.13 o superior y Python 3.

```bash
git clone https://github.com/Dakotahh1/bitbloom.git
cd bitbloom
npm install
npm run dev
```

## Ramas

Usamos un flujo simple basado en dos ramas permanentes:

- `main` contiene solo versiones publicadas. Cada merge a `main` lleva una etiqueta `vX.Y.Z`.
- `develop` integra el trabajo terminado.

Cada cambio se hace en una rama corta creada desde `develop`, con un prefijo según su tipo:

| Prefijo     | Para                                                |
| ----------- | --------------------------------------------------- |
| `feature/`  | funciones nuevas o contenido nuevo                  |
| `fix/`      | correcciones                                        |
| `perf/`     | mejoras de rendimiento                              |
| `docs/`     | documentación                                       |
| `chore/`    | mantenimiento, dependencias, configuración          |
| `release/`  | preparación de una versión                          |

Ejemplos: `feature/python-archivos`, `fix/consola-salto-de-linea`.

## Commits

Los mensajes siguen [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/), en inglés y en
modo imperativo:

```
feat(content): add the Python files module
fix(workspace): keep the console scroll after a run
docs: explain how to add a language
```

Tipos habituales: `feat`, `fix`, `perf`, `refactor`, `style`, `test`, `docs`, `build`, `ci`, `chore`. El
alcance entre paréntesis es opcional y suele ser el área tocada (`content`, `runtimes`, `practice`,
`companion`...). Si el porqué no es obvio, explícalo en el cuerpo del commit.

## Antes de abrir el pull request

Corre las mismas revisiones que la integración continua:

```bash
npm run format:check
npm run lint
npm run check
npm test
npm run content:check   # si tocaste /content
npm run build
```

Y además:

- Prueba el cambio en el navegador, con el tema claro y con el oscuro.
- Si cambiaste algo visible, agrega una captura al pull request.
- Mantén el pull request enfocado en una sola cosa.

El pull request va hacia `develop`. Completa la plantilla y enlaza el issue que resuelve.

## Estilo de código

- TypeScript estricto y componentes de Svelte 5 con runas.
- Prettier define el formato; ESLint, las reglas.
- Los comentarios explican el porqué, no el qué, y van en inglés como el resto del código.
- Los textos que ve el estudiante van en español neutro y cercano, tuteando.
- Nada de emojis en la interfaz ni en el contenido: los íconos salen de Phosphor.

## Contenido del curso

El curso vive en `content/` y tiene su propia guía: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md). Lo más
importante:

- Cada ejercicio trae su solución y casos de prueba, y `npm run content:check` los compila y ejecuta con los
  compiladores reales.
- Los ejemplos de salida del enunciado deben coincidir con la salida de algún caso de prueba; el validador
  lo revisa.
- Enseña solo lo que el estudiante ya vio en temas anteriores.

## Agregar un lenguaje

La arquitectura está pensada para sumar lenguajes. El recorrido completo está en
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#agregar-un-lenguaje).
