---
title: Salir del laberinto
difficulty: media
minutes: 20
tags:
  - grafos
  - BFS
  - grillas
summary: Encuentra la salida más corta de un laberinto dibujado como grilla y marca el camino.
hints:
  - Cada celda que no es `#` es un nodo. Sus vecinos son las celdas libres de arriba, abajo, izquierda y derecha, en ese orden.
  - text: Guarda en una grilla de padres desde qué celda se descubrió cada una. Desde E, sigue los padres hasta S y marca con `*` las celdas intermedias.
    after: 2
  - text: Para modificar una fila, conviértela en lista con `list(fila)` y vuelve a unirla con `"".join(...)` al mostrarla.
    after: 3
tests:
  - in: |-
      5 7
      S.#....
      .##.##.
      ...#...
      .#...#.
      .#.#.#E
    out: |
      Pasos: 12
      S.#....
      *##.##.
      ***#***
      .#***#*
      .#.#.#E
  - in: |-
      3 3
      S.#
      .##
      #.E
    out: |
      Sin salida
  - in: |-
      9 15
      S.#.#.#.#......
      #......#..#....
      ....##.....#..#
      .##...#....#.#.
      ......##...#.#.
      ...#.......#.#.
      ...##.....#....
      .#.#....#.##.#.
      ..#..###.#...#E
    hidden: true
    out: |
      Pasos: 26
      S*#.#.#.#***...
      #******#**#**..
      ....##***..#*.#
      .##...#....#*#.
      ......##...#*#.
      ...#.......#*#.
      ...##.....#.***
      .#.#....#.##.#*
      ..#..###.#...#E
  - in: |-
      1 2
      SE
    hidden: true
    out: |
      Pasos: 1
      SE
  - in: |-
      5 8
      S..#....
      ##.#.##.
      ...#..#.
      .####.#.
      ......#E
    hidden: true
    out: |
      Pasos: 25
      S**#****
      ##*#*##*
      ***#**#*
      *####*#*
      ******#E
  - in: |-
      12 20
      S.....#....#.#..##..
      .#.#.##.##......#...
      ...###..#........#.#
      ..#...###.#.......#.
      ..#.#........###..##
      ...#....#.#..#....#.
      #............#......
      #...................
      #...................
      #......#........##..
      #..#.###.###....#.#.
      ..#..#.#.........#.E
    hidden: true
    out: |
      Pasos: 30
      S.....#....#.#..##..
      *#.#.##.##......#...
      *..###..#........#.#
      *.#...###.#.......#.
      *.#.#........###..##
      **.#....#.#..#....#.
      #*...........#......
      #*..................
      #******************.
      #......#........##**
      #..#.###.###....#.#*
      ..#..#.#.........#.E
  - in: |-
      5 5
      S....
      ####.
      .....
      .####
      ....E
    hidden: true
    out: |
      Pasos: 16
      S****
      ####*
      *****
      *####
      ****E
---

La primera línea trae la cantidad de filas y de columnas, y después viene el laberinto: `#` es una pared, `.` un pasillo, `S` la entrada y `E` la salida. En cada paso se avanza a una celda vecina de arriba, abajo, izquierda o derecha que no sea pared.

Muestra cuántos pasos tiene el camino más corto y el laberinto con las celdas de ese camino marcadas con `*`, sin tocar `S` ni `E`. Si no hay salida, muestra `Sin salida`. Para que el camino sea uno solo, revisa los vecinos en el orden arriba, abajo, izquierda, derecha, y guarda como padre de cada celda la primera que la descubre. Con la entrada:

```
5 7
S.#....
.##.##.
...#...
.#...#.
.#.#.#E
```

La salida es:

```output
Pasos: 12
S.#....
*##.##.
***#***
.#***#*
.#.#.#E
```

<!-- plantilla -->
```python
from collections import deque

filas, columnas = map(int, input().split())
grilla = [input() for _ in range(filas)]
```

<!-- solucion -->
```python
from collections import deque

filas, columnas = map(int, input().split())
grilla = [input() for _ in range(filas)]

for f in range(filas):
    for c in range(columnas):
        if grilla[f][c] == "S":
            inicio = (f, c)
        elif grilla[f][c] == "E":
            salida = (f, c)

padre = {inicio: None}
cola = deque([inicio])
while cola:
    f, c = cola.popleft()
    if (f, c) == salida:
        break
    for df, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nf, nc = f + df, c + dc
        if 0 <= nf < filas and 0 <= nc < columnas and grilla[nf][nc] != "#" and (nf, nc) not in padre:
            padre[(nf, nc)] = (f, c)
            cola.append((nf, nc))

if salida not in padre:
    print("Sin salida")
else:
    dibujo = [list(fila) for fila in grilla]
    pasos = 0
    celda = padre[salida]
    while celda != inicio:
        dibujo[celda[0]][celda[1]] = "*"
        celda = padre[celda]
        pasos += 1
    print("Pasos:", pasos + 1)
    for fila in dibujo:
        print("".join(fila))
```

<!-- explicacion -->
La grilla es un grafo con una celda por nodo y a lo más cuatro arcos por celda, así que m es O(n) y el BFS cuesta O(filas · columnas). No hace falta construir las listas de vecinos: se calculan al vuelo sumando los cuatro desplazamientos.

El diccionario `padre` sirve a la vez para marcar las celdas descubiertas y para reconstruir el camino. Los pasos son las celdas del camino sin contar S: las marcadas con `*` más el paso final hacia E.

<!-- pasos -->
1. Guarda dónde están la entrada y la salida.
2. Haz un recorrido en anchura por las celdas, y anota desde cuál se descubrió cada una.
3. Mira a las vecinas en el orden que pide el enunciado.
4. Si la salida no se descubrió, avisa.
5. Si se descubrió, sigue los padres desde la salida hasta la entrada, marcando las celdas y contando los pasos.

<!-- ojo -->
La salida no se marca, pero el paso que llega a ella sí se cuenta.
