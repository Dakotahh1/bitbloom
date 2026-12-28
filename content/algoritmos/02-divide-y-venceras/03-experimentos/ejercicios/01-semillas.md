---
title: Casos de prueba reproducibles
difficulty: facil
minutes: 12
tags:
  - experimentos
  - casos de prueba
summary: Genera los tipos de casos de prueba de un experimento a partir de una semilla, siempre iguales.
hints:
  - 'Los casos sin semilla no necesitan el generador: `ordenado` es 1, 2, …, n y `inverso` es n, …, 2, 1.'
  - text: Para `casi`, parte de la lista ordenada y aplica los intercambios en el orden en que salen de generar(n // 10, semilla, n − 1).
    after: 2
tests:
  - in: |-
      5
      ordenado 6
      inverso 6
      aleatorio 6 42
      repetidos 10 42
      casi 20 7
    out: |
      ordenado: 1 2 3 4 5 6
      inverso: 6 5 4 3 2 1
      aleatorio: 334 26 538 503 294 156
      repetidos: 4 1 3 3 4 1 4 0 1 0
      casi: 1 2 3 4 5 7 6 8 9 10 11 12 13 14 15 16 17 18 20 19
  - in: |-
      2
      aleatorio 3 1
      aleatorio 3 1
    out: |
      aleatorio: 774 153 196
      aleatorio: 774 153 196
  - in: |-
      4
      casi 10 3
      repetidos 1 9
      ordenado 1
      casi 30 11
    hidden: true
    out: |
      casi: 1 2 3 4 5 7 6 8 9 10
      repetidos: 3
      ordenado: 1
      casi: 1 2 4 3 5 6 7 8 10 9 12 11 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30
  - in: |-
      2
      aleatorio 12 2026
      inverso 2
    hidden: true
    out: |
      aleatorio: 287 136 253 263 668 520 37 984 822 436 941 441
      inverso: 2 1
---

Un experimento necesita casos de prueba de varios tipos, y cualquiera tiene que poder generarlos otra vez. Cada línea pide un caso:

| Pedido | Caso |
| --- | --- |
| `ordenado n` | 1, 2, …, n |
| `inverso n` | n, n − 1, …, 1 |
| `aleatorio n semilla` | `generar(n, semilla, 1000)` |
| `repetidos n semilla` | `generar(n, semilla, 5)` |
| `casi n semilla` | 1, 2, …, n, y después, para cada p de `generar(n // 10, semilla, n - 1)` en orden, se intercambian las posiciones p y p + 1 |

La primera línea trae cuántos pedidos vienen. Muestra cada caso en una línea, después de su tipo. Con la entrada:

```
5
ordenado 6
inverso 6
aleatorio 6 42
repetidos 10 42
casi 20 7
```

La salida es:

```output
ordenado: 1 2 3 4 5 6
inverso: 6 5 4 3 2 1
aleatorio: 334 26 538 503 294 156
repetidos: 4 1 3 3 4 1 4 0 1 0
casi: 1 2 3 4 5 7 6 8 9 10 11 12 13 14 15 16 17 18 20 19
```

La misma semilla tiene que dar siempre el mismo caso: eso es lo que permite que otra persona repita tu experimento.

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


k = int(input())
for _ in range(k):
    partes = input().split()
    tipo = partes[0]
    n = int(partes[1])
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def caso(tipo, n, semilla):
    if tipo == "ordenado":
        return list(range(1, n + 1))
    if tipo == "inverso":
        return list(range(n, 0, -1))
    if tipo == "aleatorio":
        return generar(n, semilla, 1000)
    if tipo == "repetidos":
        return generar(n, semilla, 5)
    a = list(range(1, n + 1))
    for p in generar(n // 10, semilla, n - 1):
        a[p], a[p + 1] = a[p + 1], a[p]
    return a


k = int(input())
for _ in range(k):
    partes = input().split()
    tipo = partes[0]
    n = int(partes[1])
    semilla = int(partes[2]) if len(partes) > 2 else 0
    print(f"{tipo}:", *caso(tipo, n, semilla))
```

<!-- explicacion -->
Cada tipo de caso pone a prueba una parte distinta del análisis: los ordenados y los inversos suelen ser el mejor o el peor caso, los aleatorios aproximan el caso promedio, los repetidos castigan a los algoritmos que no manejan bien los empates, y los casi ordenados premian a los que aprovechan el orden existente.

Generarlos con una semilla hace que el experimento sea reproducible. El generador de la plantilla es determinista: con la misma semilla produce la misma secuencia en cualquier computador, y por eso las dos líneas de la segunda prueba son idénticas.

<!-- pasos -->
1. Separa el pedido en palabras: el tipo, n y, si viene, la semilla.
2. Arma la lista que dice la tabla para ese tipo. La función que genera los números ya está escrita.
3. En el caso casi ordenado, parte con la lista en orden y haz los intercambios uno por uno, como van saliendo.
4. Muestra el tipo, dos puntos y la lista.

<!-- ojo -->
En los intercambios, las posiciones se cuentan desde 0.

<!-- pregunta -->
```quiz
question: "El pedido es: inverso 4. ¿Qué línea se muestra?"
options:
  - "inverso: 4 3 2 1"
  - "inverso: 3 2 1 0"
  - "4 3 2 1"
answer: 0
explain: Va el tipo, dos puntos y los números desde n hasta 1.
```
