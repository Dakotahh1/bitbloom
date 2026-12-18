---
title: Salidas de emergencia
difficulty: media
minutes: 20
tags:
  - grafos
  - BFS
  - grillas
summary: Calcula la distancia de cada celda a la salida más cercana con un recorrido en anchura desde todas las salidas a la vez.
tests:
  - in: |-
      8 9
      S...#....
      .##.#.##.
      .#..#..#.
      .#.###.#.
      ...#...#S
      ##.#.#...
      ...#.#.##
      .#.....#.
    out: |
      Distancia máxima: 11, en la fila 7, columna 0
      Sin salida: 1 celda
  - in: |-
      4 5
      ..#..
      ..#.S
      ###..
      .....
    out: |
      Distancia máxima: 6, en la fila 3, columna 0
      Sin salida: 4 celdas
  - in: 300 500 7
    hidden: true
    out: |
      Distancia máxima: 24, en la fila 160, columna 442
      Sin salida: 712 celdas
  - in: 40 60 3
    hidden: true
    out: |
      Distancia máxima: 26, en la fila 3, columna 29
      Sin salida: 20 celdas
  - in: |-
      3 3
      ..#
      .#.
      #..
    hidden: true
    out: |
      No hay salidas
  - in: |-
      2 3
      S.S
      ...
    hidden: true
    out: |
      Distancia máxima: 2, en la fila 1, columna 1
      Sin salida: 0 celdas
---

El plano de un edificio es una grilla con paredes `#`, pasillos `.` y salidas `S`. Desde cada celda se puede pasar a las cuatro vecinas de arriba, abajo, izquierda y derecha, salvo que sean pared. Para cada celda que no es pared interesa la distancia, en pasos, a la salida más cercana; las salidas tienen distancia 0.

Muestra la mayor de esas distancias y en qué celda ocurre, con filas y columnas numeradas desde 0; si empatan, la de menor fila y, después, la de menor columna. Muestra también cuántas celdas que no son pared no pueden llegar a ninguna salida. Si el plano no tiene salidas, muestra solo `No hay salidas`.

La primera línea trae la cantidad de filas y de columnas, y después vienen las filas; si la primera línea trae además una semilla, la plantilla genera el plano. Con la entrada:

```
8 9
S...#....
.##.#.##.
.#..#..#.
.#.###.#.
...#...#S
##.#.#...
...#.#.##
.#.....#.
```

La salida es:

```output
Distancia máxima: 11, en la fila 7, columna 0
Sin salida: 1 celda
```

Las pruebas grandes tienen 150 000 celdas y miles de salidas: recorrer el plano una vez por salida no termina.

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


def leer_mapa():
    """Lee el mapa. Si la primera línea trae una semilla, el mapa se genera."""
    primera = list(map(int, input().split()))
    filas, columnas = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(filas * columnas, primera[2], 100)
        return ["".join("#" if x < 25 else "S" if x < 27 else "." for x in d[r * columnas:(r + 1) * columnas])
                for r in range(filas)]
    return [input() for _ in range(filas)]


mapa = leer_mapa()
filas, columnas = len(mapa), len(mapa[0])
```

<!-- solucion -->
```python
from collections import deque

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_mapa():
    """Lee el mapa. Si la primera línea trae una semilla, el mapa se genera."""
    primera = list(map(int, input().split()))
    filas, columnas = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(filas * columnas, primera[2], 100)
        return ["".join("#" if x < 25 else "S" if x < 27 else "." for x in d[r * columnas:(r + 1) * columnas])
                for r in range(filas)]
    return [input() for _ in range(filas)]


mapa = leer_mapa()
filas, columnas = len(mapa), len(mapa[0])

dist = [[-1] * columnas for _ in range(filas)]
cola = deque()
for r in range(filas):
    for c in range(columnas):
        if mapa[r][c] == "S":
            dist[r][c] = 0
            cola.append((r, c))

if not cola:
    print("No hay salidas")
else:
    while cola:                                  # todas las salidas parten juntas
        r, c = cola.popleft()
        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            if 0 <= nr < filas and 0 <= nc < columnas and mapa[nr][nc] != "#" and dist[nr][nc] == -1:
                dist[nr][nc] = dist[r][c] + 1
                cola.append((nr, nc))
    mejor = (-1, 0, 0)
    sin_salida = 0
    for r in range(filas):
        for c in range(columnas):
            if mapa[r][c] != "#":
                if dist[r][c] == -1:
                    sin_salida += 1
                elif dist[r][c] > mejor[0]:
                    mejor = (dist[r][c], r, c)
    print(f"Distancia máxima: {mejor[0]}, en la fila {mejor[1]}, columna {mejor[2]}")
    print("Sin salida:", sin_salida, "celda" if sin_salida == 1 else "celdas")
```

<!-- explicacion -->
Es un recorrido en anchura con **varios orígenes**: todas las salidas entran a la cola con distancia 0 antes de empezar. La cola mantiene la misma invariante que en un BFS normal, distancias en orden no decreciente, así que cada celda se visita por primera vez desde la salida más cercana. Equivale a agregar un nodo ficticio unido a todas las salidas y hacer un BFS desde él.

Cuesta O(filas · columnas), sin importar cuántas salidas haya. Un BFS por cada salida costaría eso multiplicado por la cantidad de salidas: con miles de salidas, cientos de millones de pasos.
