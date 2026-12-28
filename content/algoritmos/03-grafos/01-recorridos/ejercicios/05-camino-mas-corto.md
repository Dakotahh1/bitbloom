---
title: Calles de un sentido
difficulty: media
minutes: 18
tags:
  - grafos
  - BFS
  - caminos
summary: Encuentra el camino con menos calles entre dos esquinas de una ciudad con calles de un solo sentido.
hints:
  - 'Guarda solo `ady[u].append(v)`: el arco va de u a v. Ordena las listas para revisar los sucesores en orden creciente.'
  - text: Haz un BFS desde el origen de cada consulta guardando el padre de cada nodo. El camino se arma siguiendo los padres desde el destino y dándolo vuelta.
    after: 2
tests:
  - in: |-
      8 10
      0 1
      0 2
      1 3
      2 3
      3 4
      2 5
      5 4
      4 6
      6 0
      7 0
      5
      0 6
      3 0
      1 5
      0 7
      2 2
    out: |
      0 -> 6: 4 calles, 0 1 3 4 6
      3 -> 0: 3 calles, 3 4 6 0
      1 -> 5: 6 calles, 1 3 4 6 0 2 5
      0 -> 7: sin camino
      2 -> 2: 0 calles, 2
  - in: |-
      4 4
      0 1
      1 2
      2 3
      0 3
      3
      0 3
      1 0
      3 3
    out: |
      0 -> 3: 1 calle, 0 3
      1 -> 0: sin camino
      3 -> 3: 0 calles, 3
  - in: |-
      15 32
      3 4
      1 11
      6 7
      2 1
      1 0
      6 8
      14 4
      0 3
      5 4
      12 2
      13 1
      4 3
      14 0
      13 10
      12 4
      3 2
      10 13
      11 13
      13 14
      5 1
      13 9
      5 10
      3 7
      4 1
      14 13
      13 8
      13 4
      0 14
      4 9
      11 14
      4 13
      12 8
      6
      0 14
      5 2
      9 9
      3 11
      14 0
      7 1
    hidden: true
    out: |
      0 -> 14: 1 calle, 0 14
      5 -> 2: 3 calles, 5 4 3 2
      9 -> 9: 0 calles, 9
      3 -> 11: 3 calles, 3 2 1 11
      14 -> 0: 1 calle, 14 0
      7 -> 1: sin camino
  - in: |-
      6 8
      0 1
      1 2
      2 3
      3 4
      4 5
      0 2
      2 4
      1 5
      3
      0 5
      5 0
      1 4
    hidden: true
    out: |
      0 -> 5: 2 calles, 0 1 5
      5 -> 0: sin camino
      1 -> 4: 2 calles, 1 2 4
---

Cada nodo es una esquina y cada arco `u v` es una calle de un solo sentido, que va de `u` a `v`. Después de los arcos viene la cantidad de consultas y una línea por consulta, con un origen y un destino.

Para cada consulta, muestra el camino que usa menos calles, o `sin camino` si no se puede llegar. Si hay varios caminos igual de cortos, usa el que entrega BFS al revisar los sucesores en orden creciente y guardar como padre de cada nodo el primero que lo descubre. Con la entrada:

```
8 10
0 1
0 2
1 3
2 3
3 4
2 5
5 4
4 6
6 0
7 0
5
0 6
3 0
1 5
0 7
2 2
```

La salida es:

```output
0 -> 6: 4 calles, 0 1 3 4 6
3 -> 0: 3 calles, 3 4 6 0
1 -> 5: 6 calles, 1 3 4 6 0 2 5
0 -> 7: sin camino
2 -> 2: 0 calles, 2
```

<!-- plantilla -->
```python
from collections import deque

n, m = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())

q = int(input())
for _ in range(q):
    origen, destino = map(int, input().split())
```

<!-- solucion -->
```python
from collections import deque

n, m = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    ady[u].append(v)
for sucesores in ady:
    sucesores.sort()


def camino(origen, destino):
    padre = [-1] * n
    visto = [False] * n
    visto[origen] = True
    cola = deque([origen])
    while cola:
        u = cola.popleft()
        if u == destino:
            break
        for v in ady[u]:
            if not visto[v]:
                visto[v] = True
                padre[v] = u
                cola.append(v)
    if not visto[destino]:
        return None
    ruta = [destino]
    while ruta[-1] != origen:
        ruta.append(padre[ruta[-1]])
    return ruta[::-1]


q = int(input())
for _ in range(q):
    origen, destino = map(int, input().split())
    ruta = camino(origen, destino)
    if ruta is None:
        print(f"{origen} -> {destino}: sin camino")
    else:
        calles = len(ruta) - 1
        palabra = "calle" if calles == 1 else "calles"
        print(f"{origen} -> {destino}: {calles} {palabra},", *ruta)
```

<!-- explicacion -->
En un grafo dirigido, BFS funciona igual que en uno no dirigido: solo hay que seguir los arcos en su sentido. Que se pueda ir de 0 a 7 no dice nada de la vuelta, y por eso la consulta `0 7` no tiene camino aunque exista la calle de 7 a 0.

Cada consulta cuesta O(n + m). La búsqueda se puede cortar apenas sale el destino de la cola, porque su distancia ya es definitiva. Si todas las consultas partieran del mismo origen, un solo BFS bastaría: el árbol de padres sirve para todos los destinos a la vez.

<!-- pasos -->
1. Guarda cada calle solo en el sentido en que va, y ordena los sucesores.
2. En cada consulta, haz un recorrido en anchura desde el origen, con marcas nuevas.
3. Anota para cada nodo desde cuál se descubrió.
4. Si el destino no se descubrió, no hay camino.
5. Si se descubrió, sigue los padres desde el destino hasta el origen, y da vuelta lo que juntaste.

<!-- ojo -->
Ir de una esquina a ella misma es un camino de 0 calles.

<!-- pregunta -->
```quiz
question: Las calles van de 0 a 1, de 1 a 2, de 2 a 3 y de 0 a 3. ¿Qué camino se muestra de 0 a 3?
options:
  - "0 3"
  - "0 1 2 3"
  - "3 0"
answer: 0
explain: Usa una sola calle, y el otro usa tres.
```
