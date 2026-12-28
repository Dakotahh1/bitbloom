---
title: ¿Cuánto tardaría?
difficulty: facil
minutes: 12
tags:
  - órdenes de crecimiento
  - factibilidad
summary: Estima cuánto tardaría un algoritmo según su clase de complejidad y el tamaño de la entrada.
hints:
  - Calcula primero la cantidad de operaciones según la clase, y divídela por la velocidad para obtener segundos.
  - text: Para elegir la unidad, compara los segundos con 60, 3600, 86400 y 365 · 86400, de menor a mayor.
    after: 2
  - text: Con 2^n o n! y un n grande, el número de operaciones es tan enorme que no cabe en un float y la división falla. Compáralo primero, como entero, con lo que se hace en mil años.
    after: 3
tests:
  - in: |-
      100000000
      4
      1000000 n^2
      50 2^n
      20 n!
      1000000000 n log n
    out: |
      1000000 n^2: 2.8 horas
      50 2^n: 130.3 días
      20 n!: 771.5 años
      1000000000 n log n: 5.0 minutos
  - in: |-
      1000000
      4
      1000 n^3
      30 log n
      100000 n
      64 2^n
    out: |
      1000 n^3: 16.7 minutos
      30 log n: menos de un segundo
      100000 n: menos de un segundo
      64 2^n: más de mil años
  - in: |-
      100000000
      5
      13 n!
      5000 2^n
      1000000 n^3
      1 n log n
      7000000000 n
    hidden: true
    out: |
      13 n!: 1.0 minutos
      5000 2^n: más de mil años
      1000000 n^3: 317.1 años
      1 n log n: menos de un segundo
      7000000000 n: 1.2 minutos
  - in: |-
      2500000
      4
      3000 n^2
      100000 n log n
      36 2^n
      1000 n!
    hidden: true
    out: |
      3000 n^2: 3.6 segundos
      100000 n log n: menos de un segundo
      36 2^n: 7.6 horas
      1000 n!: más de mil años
---

Un computador hace `v` operaciones por segundo. Para cada algoritmo, dado su tamaño de entrada `n` y su clase, estima cuánto tardaría si hiciera exactamente esta cantidad de operaciones (con logaritmo en base 2):

| Clase | Operaciones |
| --- | --- |
| `log n` | log₂ n |
| `n` | n |
| `n log n` | n · log₂ n |
| `n^2` | n² |
| `n^3` | n³ |
| `2^n` | 2ⁿ |
| `n!` | n! |

Muestra el tiempo en la unidad más grande en que vale al menos 1, con un decimal: `segundos`, `minutos`, `horas`, `días` o `años` (de 365 días). Si es menos de un segundo, muestra `menos de un segundo`, y si son mil años o más, `más de mil años`.

La primera línea trae `v`, la segunda cuántos algoritmos vienen, y cada línea siguiente un `n` y una clase. Con la entrada:

```
100000000
4
1000000 n^2
50 2^n
20 n!
1000000000 n log n
```

La salida es:

```output
1000000 n^2: 2.8 horas
50 2^n: 130.3 días
20 n!: 771.5 años
1000000000 n log n: 5.0 minutos
```

<!-- plantilla -->
```python
v = int(input())
k = int(input())
for _ in range(k):
    n, clase = input().split(maxsplit=1)
    n = int(n)
```

<!-- solucion -->
```python
import math

UNIDADES = [(365 * 86400, "años"), (86400, "días"), (3600, "horas"), (60, "minutos"), (1, "segundos")]


def operaciones(n, clase):
    if clase == "log n":
        return math.log2(n)
    if clase == "n":
        return n
    if clase == "n log n":
        return n * math.log2(n)
    if clase == "n^2":
        return n * n
    if clase == "n^3":
        return n * n * n
    if clase == "2^n":
        return 2 ** n
    return math.factorial(n)


def tiempo(ops, v):
    if ops >= 1000 * 365 * 86400 * v:
        return "más de mil años"
    segundos = ops / v
    if segundos < 1:
        return "menos de un segundo"
    for tamano, nombre in UNIDADES:
        if segundos >= tamano:
            return f"{segundos / tamano:.1f} {nombre}"


v = int(input())
k = int(input())
for _ in range(k):
    n, clase = input().split(maxsplit=1)
    n = int(n)
    print(f"{n} {clase}: {tiempo(operaciones(n, clase), v)}")
```

<!-- explicacion -->
La tabla de resultados dice más que cualquier definición. Un algoritmo cuadrático con un millón de datos tarda horas; uno exponencial con apenas 50 datos tarda meses, y con 64, más que la historia de la humanidad. Por eso los algoritmos exponenciales solo sirven para entradas muy pequeñas.

Comparar `ops` con el límite de mil años antes de dividir evita el error de convertir a float un entero de miles de dígitos, como 2⁵⁰⁰⁰.

<!-- pasos -->
1. Calcula cuántas operaciones hace el algoritmo, según su clase.
2. Antes de dividir, mira si son mil años o más. Un entero gigante no se puede convertir a decimal.
3. Divide por las operaciones por segundo. Si da menos de 1, responde con la frase que corresponde.
4. Si no, prueba las unidades de la más grande a la más chica. Sirve la primera en que el tiempo vale al menos 1.
5. Muestra el tiempo en esa unidad, con un decimal.

<!-- ojo -->
La clase puede tener espacios, como n log n. No separes la línea en todas sus palabras.
