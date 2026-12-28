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
        dudas.yaml                    preguntas frecuentes del tema, con su respuesta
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
  java/
    ...
  datos/                              Python con NumPy, pandas, matplotlib y plotnine
    ...
  estructuras/                        C con la biblioteca de TDAs (list.h, stack.h, queue.h, map.h, heap.h)
    ...
  algoritmos/                         Python para el análisis y diseño de algoritmos
    ...
```

Cada carpeta es un mundo. El mundo `datos` se escribe en Python, pero corre con sus librerías, el mundo
`estructuras` se escribe en C con una biblioteca de estructuras de datos y el mundo `algoritmos` se escribe
en Python sin límites de lenguaje, salvo lo que cada ejercicio pide escribir a mano. Cada uno tiene su propio
progreso, color y ruta.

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

Además del Markdown normal (títulos, listas, tablas, código), hay siete bloques especiales.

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

Usa `python run` para Python y `java run` para Java. En el mundo de datos, un bloque `python run` tiene
NumPy, pandas, matplotlib y plotnine, y muestra los gráficos en la consola. Un bloque sin `run` se muestra
resaltado, pero no se ejecuta. Si el ejemplo está hecho para fallar, como uno que muestra una excepción,
márcalo con `error` (`java run error`) para que el validador espere el error. Un bloque sin lenguaje se
muestra como texto: úsalo para los datos de entrada, el contenido de un archivo o una fórmula.

**Archivo de datos.** Un bloque con `file=` se muestra como archivo, y cada ejemplo ejecutable de la
lección lo encuentra en su carpeta:

````markdown
```csv file=ventas.csv
fecha,local,producto,unidades,precio
2026-03-02,Centro,pan,12,1200
```
````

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

**Idea de Pip.** El punto de la lección donde Pip se detiene y dice lo más importante, en una o dos
frases. Después puede hacer una pregunta, con los mismos campos que `quiz`:

````markdown
```pip
idea: El ciclo `while` revisa la condición antes de cada vuelta, también antes de la primera.
question: Si la condición es falsa desde el comienzo, ¿cuántas vueltas da un while?
options:
  - Ninguna
  - Una
answer: 0
explain: La condición se revisa antes de entrar. El que da al menos una vuelta es do-while.
```
````

Cada lección lleva entre uno y tres, después del párrafo que explica esa idea. La idea resume lo que hay que
recordar; no repite el párrafo ni agrega materia. Nunca va entre una frase que termina en dos puntos y su
ejemplo, y su pregunta no adelanta la respuesta del `quiz` del final.

**Diagrama de clases.** Se escribe como texto y se dibuja al construir el contenido, con una descripción
para lectores de pantalla:

````markdown
```uml
abstract class Figura
  - nombre: String
  + area(): double {abstracto}

class Circulo
  - radio: double
  + area(): double

class Lamina
  + total: int {static}

Figura <|-- Circulo
Lamina "1" o-- "0..*" Figura : contiene
```
````

- Una caja por `class`, `abstract class`, `interface` o `enum`, con sus miembros sangrados. Un miembro con
  `(` es un método. `{static}` lo subraya y `{abstracto}` lo pone en cursiva. Una línea con más sangría
  continúa la anterior.
- Un objeto se escribe `object ana: Alumno` u `object :Alumno as a1`, con sus valores como `nota = 6.5`.
- Las líneas: `<|--` herencia, `<|..` implementa, `--` asociación, `-->` navegable, `o--` agregación, `*--`
  composición y `..>` dependencia. En cada extremo va, entre comillas, la multiplicidad y el rol
  (`"0..* alumnos"`), y después de `:` el nombre. Una clase de asociación se une con `(A, B) .. C`.
- El orden de las cajas se calcula solo, con cada clase sobre las que la extienden. Una fila de clases
  asociadas que no cabe en el panel del enunciado se dibuja como columna. Para elegir el orden, agrega una
  línea `fila: A B` por cada fila.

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
| `timeout`    | no          | Milisegundos por caso antes de detener el programa. Por defecto, 3000 (10000 en datos). |
| `allow`      | no          | Reglas de [restricción](#restricciones) que este ejercicio puede saltarse.             |
| `forbid`     | no          | Reglas que este ejercicio prohíbe aunque el curso ya las permita (ver abajo).          |
| `case`       | no          | Prueba visible que Pip pide resolver a mano, contando desde 1 (ver [Las ayudas de Pip](#las-ayudas-de-pip)). |

### Casos de prueba

| Campo           | Descripción                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------ |
| `in`            | Entrada estándar, con una línea por dato o los datos que el enunciado indique.                    |
| `out`           | Salida esperada. Puedes omitirla y generarla desde la solución con `--fill`.                      |
| `hidden`        | `true` para que el estudiante no vea el caso hasta comprobar.                                    |
| `files`         | Archivos que existen antes de ejecutar: `{ nombre: contenido }`.                                  |
| `expectedFiles` | Archivos que el programa debe dejar escritos. Con valor `null`, `--fill` los completa.            |
| `figures`       | Gráficos que el programa debe mostrar (mundo de datos). Sin ellos, el caso no pasa.              |

Cada ejercicio debe tener al menos un caso visible. Los ocultos cubren los bordes: el cero, los negativos,
la lista vacía, el empate.

### Secciones del cuerpo

- **Enunciado** (antes de `<!-- plantilla -->`): qué hacer, el formato de entrada y salida y al menos un
  ejemplo. Cada bloque `output` del enunciado debe ser idéntico a la salida de algún caso de prueba; el
  validador lo comprueba.
- **`<!-- plantilla -->`**: el código con el que parte el estudiante. Si falta, se usa un `main` vacío.
- **`<!-- solucion -->`**: obligatoria. Es la solución de referencia que se valida contra los casos. El
  estudiante la ve después de resolver el ejercicio, así que debe ser la forma que el curso enseña en ese
  punto, no la más corta.
- **`<!-- explicacion -->`**: por qué funciona la solución, qué detalle era fácil pasar por alto y, si
  aplica, cómo se compara con el otro lenguaje.

En el mundo de datos, si el enunciado muestra un archivo con `file=`, debe ser idéntico al que usa algún
caso de prueba en `files`; el validador lo comprueba.

## Las ayudas de Pip

Pip ayuda con lo que está escrito aquí: no inventa respuestas. Por eso cada ejercicio de práctica lleva,
después de la explicación, un plan y un detalle del enunciado:

````markdown
<!-- pasos -->
1. Prepara un contador para cada cara, todos en cero.
2. Lee los lanzamientos uno por uno y súmale 1 al contador de la cara que salió.
3. Recorre las caras de la 1 a la 6, muestra su cuenta y ve recordando la que lleva la más alta.
4. Al terminar el recorrido, muestra la cara que quedó recordada.

<!-- ojo -->
Relee qué pide el enunciado cuando dos caras empatan.
````

- **`<!-- pasos -->`**: de dos a seis pasos, en palabras y sin código. Dicen qué hacer, no cómo se escribe: el
  estudiante todavía tiene que traducirlos. Siguen el orden de la solución de referencia y usan solo materia
  vista hasta el tema. Pip los muestra de a uno.
- **`<!-- ojo -->`**: una frase con el detalle del enunciado que más se pasa por alto. Pip la dice cuando alguien
  resuelve mal el caso a mano y cuando solo falla una prueba oculta, así que apunta al detalle sin decir la
  respuesta.

Para revisar si se entendió el enunciado, Pip pide resolver a mano una prueba visible. Elige sola la primera
que sea corta y que el enunciado no resuelva; `case: 2` en el encabezado elige otra. Si ninguna sirve (la
salida es larga, usa archivos o el único caso es el del enunciado), se escribe una pregunta sobre el
enunciado:

````markdown
<!-- pregunta -->
```quiz
question: ...
options: [...]
answer: 0
explain: ...
```
````

Los ejercicios de los desafíos no llevan ayudas: ahí Pip no ayuda.

### Dudas

`dudas.yaml`, en la carpeta de cada tema, guarda las preguntas que más aparecen al estudiarlo. Son lo que Pip
responde cuando alguien le escribe una duda, y lo único: si no encuentra nada parecido, lo dice y ofrece las
lecciones más cercanas.

```yaml
- question: ¿Cuál es la diferencia entre = y ==?
  also:
    - un solo igual dentro del if
    - asignar o comparar
  lesson: if-y-else#operadores-de-comparacion
  answer: |
    `=` guarda un valor en una variable y `==` pregunta si dos valores son iguales.
```

- El archivo parte con las preguntas básicas del tema ("¿Qué es…?", "¿Cómo se usa…?"), sigue con los símbolos y
  los errores tal como aparecen en pantalla, y termina con las confusiones más comunes.
- `also` son otras formas de preguntar lo mismo, como las escribiría un estudiante. Solo las usa el buscador.
- `lesson` es el archivo de la lección, sin el número, y el título de la sección después de `#` (en minúsculas,
  sin tildes y con guiones). Si la explicación está en otro tema, se escribe `tema/leccion#seccion`.
- `answer` es corta: dos o tres frases y, si ayuda, un ejemplo de pocas líneas.

El validador comprueba que cada duda aparezca primera al escribirla y que cada forma de `also` la encuentre.
`node scripts/content/validate.mjs --only=ayudas` revisa solo las ayudas, sin ejecutar programas.

## La biblioteca de estructuras

Un programa en C puede incluir cinco TDAs como cualquier cabecera: `#include "list.h"`, `"stack.h"`,
`"queue.h"`, `"map.h"` o `"heap.h"`. Viven en `src/lib/runtimes/c/tdas/`, y la app y el validador compilan
junto al programa solo los que incluye. Todos guardan punteros (`void *`): no copian los datos ni los
liberan, así que cada dato necesita su propia memoria.

| Cabecera  | Qué es                                                                |
| --------- | --------------------------------------------------------------------- |
| `list.h`  | Lista doble, con un elemento actual para recorrerla                   |
| `stack.h` | Pila                                                                  |
| `queue.h` | Cola                                                                  |
| `map.h`   | Mapa con tabla hash (`map_create`) u ordenado (`sorted_map_create`)   |
| `heap.h`  | Cola con prioridad, hecha con un montículo de máximos                 |

Al escribir enunciados y soluciones conviene tener presente que:

- `list_popCurrent` deja como actual al dato que seguía. Como la lista tiene un solo actual, dos recorridos
  de la misma lista no se pueden anidar.
- `map_insert` no reemplaza una clave que ya está. Para cambiar un valor, se busca el par con `map_search`
  y se cambia su `value`.
- No se inserta ni se elimina en un mapa mientras se recorre con `map_first` y `map_next`.
- En el mapa ordenado, `map_upper_bound` da el primer par con clave mayor o igual, y `map_next` sigue desde
  ese par.
- En la cola con prioridad, con prioridades iguales sale primero el que entró antes. Para sacar primero la
  menor, se usa la prioridad con signo negativo.

En el mundo de estructuras, cada TDA se puede usar desde el tema que lo presenta: la lista en `tda-lista`,
la pila y la cola en `pilas-y-colas`, el mapa en `mapas`, el mapa ordenado en `arboles` y la cola con
prioridad en `monticulos`. Antes de eso, los ejercicios piden programar la estructura a mano.

## Las colecciones dadas de Java

Los ejercicios de `sistemas-con-colecciones`, las cátedras y el examen parten de colecciones que «ya existen»: el
enunciado da sus métodos y el estudiante las usa sin ver ni escribir su código. Son cinco clases de
`src/lib/runtimes/java/library.js`, y la app y el validador compilan junto al programa solo las que nombra.
Si el programa declara una clase con el mismo nombre, vale la del programa.

| Clase          | Qué es                                                                               |
| -------------- | ------------------------------------------------------------------------------------ |
| `Bolsa`        | Lista por posición, contando desde 0                                                 |
| `Estante`      | Lista con una posición actual que se elige con `ir`, contando desde 1                |
| `Riel`         | Lista con un elemento actual que avanza de a uno. `quitar` deja como actual al siguiente |
| `Fichero`      | Mapa con claves `String`. `archivar` no reemplaza: devuelve `false` si la clave ya está |
| `FilaPorFecha` | Cola de 3 cupos ordenada por una fecha `String`                                      |

Guardan `Object`, así que lo que sale de ellas necesita un cast. Ninguna lanza excepciones: una posición o una
clave que no existe entrega `null`. El enunciado incluye la tabla de métodos de cada una que se use, y el
frontmatter lleva `forbid` con `listas` y `mapas`, para que el sistema se arme con las dadas.

## Restricciones

Los cursos avanzan módulo a módulo y cada ejercicio usa solo lo que se vio hasta él:

- un ejercicio de práctica, lo enseñado hasta su tema, incluido;
- un control o certamen, lo que enseñan su módulo y los anteriores;
- el examen final, todo el curso.

Las reglas están en `src/lib/content/restrictions.js`: cada una dice qué detecta (`for`, `split`, `struct`,
`ArrayList`, `groupby`...) y el tema que lo enseña, o `null` si el curso nunca lo usa (en Python, por
ejemplo, `lambda` o las comprensiones). La app revisa el código del estudiante cuando pasa las pruebas, y
el validador revisa cada solución de referencia.

Si un enunciado pide justo algo que se ve más adelante, el ejercicio lo declara con `allow`, usando el `id`
de la regla:

```yaml
allow:
  - import # el enunciado pide math.pi
```

Úsalo poco: si un ejercicio necesita varias reglas de más adelante, probablemente va en otro tema.

El mundo de algoritmos supone todo Python desde el primer tema, así que sus reglas no dependen del tema:
solo se aplican en los ejercicios que las listan en `forbid`, porque su enunciado pide escribir a mano algo
que Python ya trae, como ordenar, buscar o calcular un mínimo:

```yaml
forbid:
  - ordenar # el enunciado pide programar el ordenamiento
  - min-max
```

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

El número de la carpeta solo ordena la lista: el identificador no lo incluye, así que un desafío se puede
renumerar para intercalar otro sin perder los récords. Un desafío puede tener los ejercicios que haga falta;
con más de cuatro, sus pestañas muestran el número y solo la abierta muestra el título.

Cada desafío y cada nivel de juego tiene su tablero en el ranking, con límites calculados desde el
contenido. Después de agregar o quitar desafíos, ejercicios de un desafío o rondas de un juego, corre
`npm run ranking:rules` y publica el Worker de nuevo (ver `ranking/README.md`). Si se olvida, `npm test`
lo avisa.

## Juegos

Hay siete juegos y cada uno tiene tres niveles que siguen el orden del curso:

| Mundo             | 1 Fácil                                      | 2 Media                                             | 3 Difícil                            |
| ----------------- | -------------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| C                 | Variables, operadores y decisiones           | Ciclos, funciones y arreglos                        | Punteros, cadenas, structs y memoria |
| Python            | Variables, operadores y decisiones           | Ciclos y funciones                                  | Listas, tuplas y cadenas             |
| Java              | Tipos, decisiones, ciclos y arreglos         | Clases, objetos y colecciones                       | Herencia, interfaces y excepciones   |
| Python para datos | Arreglos de NumPy y operaciones vectorizadas | Series y DataFrames: seleccionar, filtrar y ordenar | Limpiar, agrupar y combinar tablas   |
| Estructuras en C  | Memoria, listas, pilas y colas               | Complejidad, mapas y árboles                        | Montículos y grafos                  |
| Algoritmos        | Algoritmos iterativos e invariantes          | Divide y vencerás, recurrencias y grafos            | Programación dinámica, reducciones y heurísticas |

Los temas de cada nivel están en `src/sections/games/catalog.ts`.

Cada archivo de `juegos/` es una lista YAML y cada ronda dice su `level`. Un nivel necesita al menos 10
rondas de Predice la salida y de Completa, 8 de Caza el bug y de Traza, 5 de Ordena el código, 3 de
Teclado veloz y 18 parejas, para que dos partidas seguidas no se repitan. Las opciones se barajan al
jugar, así que el orden en que se escriben no importa.

```yaml
# output-rush.yaml: Predice la salida
- level: 1
  code: |
    print(7 // 2, 7 % 2)
  options: ['3 1', '3.5 1', '3 0', '4 1']
  answer: 0 # posición de la opción correcta, desde 0
  explain: // es la división entera y % entrega el resto.

# traza.yaml: Traza. Se escribe la salida completa, que debe caber en una línea.
- level: 1
  code: |
    x = 17
    print(x // 5 + x % 5)
  output: '5'
  explain: 17 // 5 da 3 y 17 % 5 da 2.

# completa.yaml: Completa. Un solo hueco {{?}}; solo la respuesta imprime output.
- level: 1
  code: |
    n = 17
    print(n {{?}} 5)
  output: '3'
  options: ['//', '/', '%', '**']
  answer: 0
  explain: // es la división entera y descarta los decimales.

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

`parejas.yaml` (Parejas) lleva las parejas y, si un nivel lo necesita, el código que usan sus expresiones.
El juego muestra ese código sobre el tablero:

```yaml
contexto:
  3: |
    v = [3, 1, 4, 1, 5, 9]
parejas:
  - { level: 1, expr: '7 // 2', value: '3' }
  - { level: 3, expr: 'v[-1]', value: '9' }
```

En C cada expresión se imprime con `printf("%d\n", ...)`; si necesita otro formato, se indica con `fmt`
(por ejemplo `fmt: '%c'`) y la tarjeta lo muestra. En Java se imprime con `System.out.println(...)` dentro
de un `main` que importa `java.util.*`, y en Python con `print(...)`. Dentro de un nivel no se repiten
expresiones ni valores, para que cada tablero tenga una sola solución.

`input` es opcional en los juegos con código: es la entrada que se usa al ejecutarlo. El validador revisa
que cada ronda compile, en C sin advertencias, y además:

- en Traza, que el programa imprima exactamente `output`;
- en Completa, que la respuesta imprima `output` y que cada otra opción falle o imprima algo distinto;
- en Parejas, que cada expresión imprima su valor.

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
- **En Java, una clase `Main`.** Los programas se escriben en una clase pública `Main` y leen el teclado
  con un solo `Scanner`. Los decimales de `printf` y `String.format` salen con punto: el motor usa el
  formato de en_GB y el validador corre la JVM con el mismo.
- **En datos, archivos que se revisen a mano.** El CSV de un ejercicio cabe en el enunciado (hasta unas 25
  filas), y los casos ocultos cubren los bordes, como el archivo que trae solo el encabezado.
- **Cuida los bordes del redondeo.** Evita casos donde un promedio quede justo en el límite de una
  condición, como 3,95 frente a 4,0.

## Validar

```bash
npm run content:check                         # todo el curso
npm run content:check -- --only=python        # un lenguaje
npm run content:check -- --only=ciclos        # un tema o desafío (por ejemplo desafio-control-1)
npm run content:check -- --only=ciclos --fill # escribe las salidas que falten
npm run content:check -- --only=java --jobs=5  # lo mismo, repartido entre 5 procesos
```

El validador compila cada solución en C con el mismo Clang de la app, con la biblioteca de estructuras si
la incluye, y ejecuta cada solución en Python con CPython (necesitas Python 3 instalado). Las del mundo de
datos corren en Pyodide bajo Node, y las de Java en el motor de la app y, si `JAVA_HOME` apunta a un JDK 25
o `javac` está en el `PATH`, también en la JVM. En todos los mundos menos Python revisa además los ejemplos
de las lecciones. Informa cada caso que falla con
la salida esperada y la obtenida, y cada solución que use algo que el curso todavía no enseña.
Con `npm run dev` abierto, la app se recarga sola cuando guardas un archivo de `content/`.
