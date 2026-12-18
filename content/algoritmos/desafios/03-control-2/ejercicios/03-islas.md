---
title: Islas en el mapa
difficulty: media
minutes: 20
tags:
  - grafos
  - componentes conexas
  - grillas
summary: Cuenta las islas de un mapa y encuentra la más grande con un recorrido iterativo.
tests:
  - in: |-
      6 9
      ##..#....
      #..###.##
      ...#.#.#.
      .###.....
      .#...##..
      ...#.##.#
    out: |
      Islas: 6
      La más grande: 10 celdas, desde la fila 0, columna 4
  - in: |-
      2 4
      ....
      ....
    out: |
      Islas: 0
  - in: 400 500 7 45
    hidden: true
    out: |
      Islas: 17599
      La más grande: 168 celdas, desde la fila 35, columna 431
  - in: 300 400 3 62
    hidden: true
    out: |
      Islas: 2503
      La más grande: 64891 celdas, desde la fila 0, columna 39
  - in: |-
      3 3
      #.#
      .#.
      #.#
    hidden: true
    out: |
      Islas: 5
      La más grande: 1 celda, desde la fila 0, columna 0
  - in: |-
      2 3
      ###
      ###
    hidden: true
    out: |
      Islas: 1
      La más grande: 6 celdas, desde la fila 0, columna 0
---

Un mapa es una grilla con tierra `#` y agua `.`. Dos celdas de tierra pertenecen a la misma **isla** si se puede ir de una a otra pasando solo por tierra, entre vecinas de arriba, abajo, izquierda y derecha. Cuenta las islas y encuentra la más grande. Una isla se identifica por su primera celda en orden de lectura: de arriba hacia abajo y, en cada fila, de izquierda a derecha. Si varias islas empatan en tamaño, gana la que tiene la primera celda antes en ese orden.

La primera línea trae la cantidad de filas y de columnas, y después vienen las filas; si la primera línea trae además una semilla y un porcentaje, la plantilla genera un mapa con aproximadamente ese porcentaje de tierra. Muestra la cantidad de islas y, si hay alguna, el tamaño de la más grande y su primera celda, con filas y columnas numeradas desde 0. Con la entrada:

```
6 9
##..#....
#..###.##
...#.#.#.
.###.....
.#...##..
...#.##.#
```

La salida es:

```output
Islas: 6
La más grande: 10 celdas, desde la fila 0, columna 4
```

En las pruebas grandes hay islas de decenas de miles de celdas: una búsqueda recursiva supera el límite de recursión de Python.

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


def leer_terreno():
    """Lee el mapa. Si la primera línea trae una semilla y un porcentaje de tierra, el mapa se genera."""
    primera = list(map(int, input().split()))
    filas, columnas = primera[0], primera[1]
    if len(primera) == 4:
        d = generar(filas * columnas, primera[2], 100)
        return ["".join("#" if x < primera[3] else "." for x in d[r * columnas:(r + 1) * columnas])
                for r in range(filas)]
    return [input() for _ in range(filas)]


mapa = leer_terreno()
filas, columnas = len(mapa), len(mapa[0])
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


def leer_terreno():
    """Lee el mapa. Si la primera línea trae una semilla y un porcentaje de tierra, el mapa se genera."""
    primera = list(map(int, input().split()))
    filas, columnas = primera[0], primera[1]
    if len(primera) == 4:
        d = generar(filas * columnas, primera[2], 100)
        return ["".join("#" if x < primera[3] else "." for x in d[r * columnas:(r + 1) * columnas])
                for r in range(filas)]
    return [input() for _ in range(filas)]


mapa = leer_terreno()
filas, columnas = len(mapa), len(mapa[0])

visto = [[False] * columnas for _ in range(filas)]
islas = 0
mayor = (0, 0, 0)
for r in range(filas):
    for c in range(columnas):
        if mapa[r][c] == "#" and not visto[r][c]:
            islas += 1                           # (r, c) es la primera celda de una isla nueva
            visto[r][c] = True
            pila = [(r, c)]
            tamano = 0
            while pila:
                y, x = pila.pop()
                tamano += 1
                for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                    if 0 <= ny < filas and 0 <= nx < columnas and mapa[ny][nx] == "#" and not visto[ny][nx]:
                        visto[ny][nx] = True
                        pila.append((ny, nx))
            if tamano > mayor[0]:
                mayor = (tamano, r, c)

print("Islas:", islas)
if islas > 0:
    celdas = "celda" if mayor[0] == 1 else "celdas"
    print(f"La más grande: {mayor[0]} {celdas}, desde la fila {mayor[1]}, columna {mayor[2]}")
```

<!-- explicacion -->
Cada isla es una componente conexa de un grafo implícito: los nodos son las celdas de tierra y los arcos unen vecinas. Recorrer la grilla en orden de lectura y lanzar una búsqueda desde cada celda de tierra no visitada encuentra cada isla exactamente una vez, y justo desde su primera celda en orden de lectura. Por eso, comparar con mayor estricto deja el empate a favor de la isla que aparece primero.

La búsqueda usa una pila explícita en vez de recursión, y marca cada celda al meterla en la pila para no agregarla dos veces. Todo cuesta O(filas · columnas). Con un 62 % de tierra, casi toda la tierra forma una sola isla gigante: una versión recursiva necesitaría decenas de miles de llamadas anidadas.
