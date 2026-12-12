# Guía de contenido

Todo el curso vive en `content/` como texto plano: Markdown para las explicaciones y YAML para los datos.
No hace falta saber Svelte para escribir una lección o un ejercicio, y cada cambio se revisa con los
compiladores reales antes de llegar a la app.

## Estructura

```
content/
  c/
    course.yaml                       título del lenguaje y nombre del ramo
    01-fundamentos/
      module.yaml                     título y resumen del módulo
      04-ciclos/
        topic.yaml                    título, resumen e ícono del tema
        01-while.md                   lecciones, en orden
        02-for-y-do-while.md
        ejercicios/
          01-tabla.md                 ejercicios, en orden
    desafios/
      01-control-1/
        challenge.yaml
        ejercicios/
    juegos/
      output-rush.yaml  bug-hunt.yaml  parsons.yaml  typing.yaml
  python/
    ...
```

- El prefijo numérico (`01-`, `02-`) solo fija el orden y se quita del identificador: el tema
  `04-ciclos` se llama `ciclos` y el ejercicio `ejercicios/01-tabla.md` es `ciclos/tabla`.
- Los identificadores aparecen en las URL y en el progreso guardado de cada estudiante. Cambiarlos después
  de publicar hace que se pierda ese progreso.

## Módulos y temas

```yaml
# module.yaml
title: Arreglos y structs
summary: Guardar muchos datos del mismo tipo, recorrerlos, ordenarlos y agruparlos en registros.
```

```yaml
# topic.yaml
title: Ciclos
summary: Repetir instrucciones con while, for y do-while.
icon: repeat
```

El ícono es un nombre de [Phosphor](https://phosphoricons.com) que debe estar registrado en
`scripts/gen-icons-registry.mjs`. Si agregas uno nuevo, súmalo a esa lista y corre
`node scripts/gen-icons-registry.mjs`; el build rechaza los íconos que no estén registrados.

## Lecciones

```markdown
---
title: El ciclo while
minutes: 10
---

Un ciclo repite instrucciones mientras una condición se cumpla...
```

Además del Markdown normal (títulos, listas, tablas, código), hay cuatro bloques especiales.

**Código ejecutable.** El estudiante puede editarlo y ejecutarlo en la página:

````markdown
```c run
#include <stdio.h>

int main(void) {
    printf("Hola\n");
    return 0;
}
```
````

Usa `python run` para Python. Un bloque sin `run` se muestra resaltado, pero no se ejecuta.

**Salida esperada**, con el estilo de la consola:

````markdown
```output
Hola
```
````

**Pregunta rápida.** `answer` es la posición de la opción correcta, contando desde 0:

````markdown
```quiz
question: ¿Cuántas veces se ejecuta el cuerpo de for (i = 0; i < 3; i++)?
options:
  - 2
  - 3
  - 4
answer: 1
explain: i toma los valores 0, 1 y 2. Cuando llega a 3, la condición es falsa y el ciclo termina.
```
````

**Avisos**, con la sintaxis de GitHub: `NOTE`, `TIP`, `IMPORTANT`, `WARNING` o `CAUTION`.

```markdown
> [!WARNING]
> Si la condición nunca se vuelve falsa, el ciclo no termina.
```

## Ejercicios

Un ejercicio tiene un encabezado YAML con sus datos y pruebas, y un cuerpo dividido en secciones con
comentarios HTML:

````markdown
---
title: El doble
difficulty: facil
minutes: 4
tags:
  - scanf
summary: Lee un número y muestra su doble.
hints:
  - Guarda el número en una variable int y multiplícalo por 2 al mostrarlo.
  - text: 'El formato de salida es "Doble: " seguido del resultado: printf("Doble: %d\n", 2 * n);'
    after: 2
tests:
  - in: '7'
  - in: '0'
  - in: '-4'
    hidden: true
---

Lee un número entero y muestra su doble.

Con la entrada `7`:

```output
Doble: 14
```

<!-- plantilla -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    printf("Doble: %d\n", 2 * n);
    return 0;
}
```

<!-- explicacion -->
No hace falta otra variable: la multiplicación se puede hacer dentro del mismo printf.
````

### Campos del encabezado

| Campo        | Obligatorio | Descripción                                                                            |
| ------------ | ----------- | -------------------------------------------------------------------------------------- |
| `title`      | sí          | Nombre visible del ejercicio.                                                          |
| `difficulty` | sí          | `facil`, `media` o `dificil`. Define la XP: 10, 20 o 35.                               |
| `minutes`    | no          | Tiempo estimado. Por defecto, 10.                                                      |
| `tags`       | no          | Conceptos que practica; sirven para buscar y filtrar.                                  |
| `summary`    | no          | Una línea para la lista de ejercicios. Si falta, se toma del enunciado.                |
| `hints`      | no          | Pistas en orden. `after` indica cuántos intentos fallidos se necesitan para verla.     |
| `tests`      | sí          | Casos de prueba (ver abajo).                                                           |
| `check`      | no          | Cómo comparar la salida: `exact` (por defecto), `tokens` o `numbers`.                  |
| `timeout`    | no          | Milisegundos por caso antes de detener el programa. Por defecto, 3000.                 |

### Casos de prueba

| Campo           | Descripción                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `in`            | Entrada estándar, con una línea por dato o los datos que el enunciado indique.                    |
| `out`           | Salida esperada. Puedes omitirla y generarla desde la solución con `--fill`.                      |
| `hidden`        | `true` para que el estudiante no vea el caso hasta comprobar.                                    |
| `files`         | Archivos que existen antes de ejecutar: `{ nombre: contenido }`.                                  |
| `expectedFiles` | Archivos que el programa debe dejar escritos. Con valor `null`, `--fill` los completa.            |

Cada ejercicio debe tener al menos un caso visible. Los ocultos cubren los bordes: el cero, los negativos,
la lista vacía, el empate.

### Secciones del cuerpo

- **Enunciado** (antes de `<!-- plantilla -->`): qué hacer, el formato de entrada y salida y al menos un
  ejemplo. Cada bloque `output` del enunciado debe ser idéntico a la salida de algún caso de prueba; el
  validador lo comprueba.
- **`<!-- plantilla -->`**: el código con el que parte el estudiante. Si falta, se usa un `main` vacío.
- **`<!-- solucion -->`**: obligatoria. Es la solución de referencia que se valida contra los casos.
- **`<!-- explicacion -->`**: por qué funciona la solución, qué detalle era fácil pasar por alto y, si
  aplica, cómo se compara con el otro lenguaje.

## Desafíos

Un desafío agrupa ejercicios que se resuelven contra el tiempo:

```yaml
# desafios/02-certamen-1/challenge.yaml
title: Certamen 1
description: Funciones, descomposición numérica, recursividad y punteros.
module: fundamentos       # módulo que evalúa (su id, sin el número)
kind: certamen            # control, certamen o reto
timeLimit: 90             # minutos
difficulty: media
```

Sus ejercicios van en `ejercicios/` con el mismo formato de siempre, y su identificador empieza con
`desafio-` (por ejemplo, `desafio-certamen-1/coseno`).

## Juegos

Cada juego es una lista YAML. `level` (1, 2 o 3) ordena las rondas de más simple a más difícil.

```yaml
# output-rush.yaml: Predice la salida
- level: 1
  code: |
    print(7 // 2, 7 % 2)
  options: ['3 1', '3.5 1', '3 0', '4 1']
  answer: 0 # posición de la opción correcta, desde 0
  explain: // es la división entera y % entrega el resto.

# bug-hunt.yaml: Caza el bug
- level: 1
  code: |
    nota = 6
    if nota = 7:
        print("Nota máxima")
  bugLine: 2 # línea con el error, desde 1
  fix: 'if nota == 7:'
  explain: Un solo = asigna. Para comparar se usa ==.

# parsons.yaml: Ordena el código. La sangría es parte de cada línea.
- level: 1
  prompt: Ordena el programa para que sume los números del 1 al 100.
  code: |
    suma = 0
    for i in range(1, 101):
        suma += i
    print(suma)
  swap: [[1, 2]] # opcional: líneas que pueden ir en cualquier orden entre sí

# typing.yaml: Teclado veloz
- level: 1
  code: |
    nombre = input("¿Cómo te llamas? ")
    print("Hola,", nombre)
```

`input` es opcional en los tres primeros: es la entrada que se usa al mostrar la ejecución. El validador
revisa que el código de cada ronda compile.

## Cómo escribir

- **Habla como una persona.** Tutea, usa frases cortas y ejemplos cercanos: boletas, notas, el pasaje de
  micro. Nada de emojis.
- **Avanza de a un paso.** Usa solo lo que se vio en temas anteriores. Si un ejercicio de ciclos necesita
  una lista, va después del tema de listas.
- **Sin atajos avanzados.** En Python, evita las comprensiones de listas, `lambda`, `map` y similares en
  lecciones y soluciones del curso base; un `for` con `append` se entiende mejor.
- **Lee sin mensajes.** En los ejercicios, la solución lee los datos sin texto previo (`input()` sin
  argumento, `scanf` sin `printf` antes), para que la salida esperada tenga solo los resultados.
- **Calcula los ejemplos.** No los escribas de memoria. El validador detecta los que no coinciden, pero
  conviene que estén bien desde el principio. Si algo es confuso, reescríbelo; no agregues párrafos que
  corrijan lo anterior.
- **En C, piensa en wasm32.** `long` mide 32 bits: para números grandes usa `long long` y `%lld`.
- **Cuida los bordes del redondeo.** Evita casos donde un promedio quede justo en el límite de una
  condición, como 3,95 frente a 4,0.

## Validar

```bash
npm run content:check                         # todo el curso
npm run content:check -- --only=python        # un lenguaje
npm run content:check -- --only=ciclos        # un tema o desafío (por ejemplo desafio-control-1)
npm run content:check -- --only=ciclos --fill # escribe las salidas que falten
```

El validador compila cada solución en C con el mismo Clang de la app y ejecuta cada solución en Python con
CPython (necesitas Python 3 instalado). Informa cada caso que falla con la salida esperada y la obtenida.
Con `npm run dev` abierto, la app se recarga sola cuando guardas un archivo de `content/`.
