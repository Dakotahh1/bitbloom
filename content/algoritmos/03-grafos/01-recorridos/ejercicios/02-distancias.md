---
title: Capas desde un nodo
difficulty: facil
minutes: 14
tags:
  - grafos
  - BFS
summary: Recorre un grafo en anchura y agrupa los nodos según su distancia en arcos desde el origen.
hints:
  - Haz un BFS desde s con `collections.deque`, guardando la distancia de cada nodo; −1 marca los que aún no se descubren.
  - text: 'Al terminar, recorre los nodos en orden creciente y agrégalos a la capa de su distancia: así cada capa queda ordenada sin ordenar nada.'
    after: 2
tests:
  - in: |-
      8 8 0
      0 1
      0 2
      1 3
      2 3
      2 4
      3 5
      4 5
      6 7
    out: |
      Capa 0: 0
      Capa 1: 1 2
      Capa 2: 3 4
      Capa 3: 5
      Inalcanzables: 6 7
  - in: |-
      6 5 3
      0 1
      1 2
      2 3
      3 4
      4 5
    out: |
      Capa 0: 3
      Capa 1: 2 4
      Capa 2: 1 5
      Capa 3: 0
      Inalcanzables: ninguno
  - in: |-
      5 4 4
      0 1
      1 2
      2 0
      3 1
    hidden: true
    out: |
      Capa 0: 4
      Inalcanzables: 0 1 2 3
  - in: |-
      6 15 5
      0 1
      0 2
      0 3
      0 4
      0 5
      1 2
      1 3
      1 4
      1 5
      2 3
      2 4
      2 5
      3 4
      3 5
      4 5
    hidden: true
    out: |
      Capa 0: 5
      Capa 1: 0 1 2 3 4
      Inalcanzables: ninguno
  - in: |-
      12 13 7
      0 1
      1 5
      2 11
      10 4
      4 9
      3 9
      0 9
      10 2
      6 10
      6 11
      8 5
      8 7
      8 4
    hidden: true
    out: |
      Capa 0: 7
      Capa 1: 8
      Capa 2: 4 5
      Capa 3: 1 9 10
      Capa 4: 0 2 3 6
      Capa 5: 11
      Inalcanzables: ninguno
  - in: 1 0 0
    hidden: true
    out: |
      Capa 0: 0
      Inalcanzables: ninguno
---

La primera línea trae `n`, `m` y un nodo de origen `s`; después vienen los `m` arcos de un grafo no dirigido. La **capa** k es el conjunto de nodos que están a exactamente k arcos de `s`, por el camino más corto.

Muestra cada capa, desde la 0, con sus nodos en orden creciente. Al final, muestra los nodos a los que no se puede llegar desde `s`, o `Inalcanzables: ninguno`. Con la entrada:

```
8 8 0
0 1
0 2
1 3
2 3
2 4
3 5
4 5
6 7
```

La salida es:

```output
Capa 0: 0
Capa 1: 1 2
Capa 2: 3 4
Capa 3: 5
Inalcanzables: 6 7
```

<!-- plantilla -->
```python
from collections import deque

n, m, s = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
from collections import deque

n, m, s = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    ady[u].append(v)
    ady[v].append(u)

dist = [-1] * n
dist[s] = 0
cola = deque([s])
while cola:
    u = cola.popleft()
    for v in ady[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            cola.append(v)

capas = [[] for _ in range(max(dist) + 1)]
for u in range(n):
    if dist[u] >= 0:
        capas[dist[u]].append(u)
for k, capa in enumerate(capas):
    print(f"Capa {k}:", *capa)

fuera = [u for u in range(n) if dist[u] == -1]
if fuera:
    print("Inalcanzables:", *fuera)
else:
    print("Inalcanzables: ninguno")
```

<!-- explicacion -->
BFS descubre los nodos justamente por capas: primero toda la capa 1, después toda la capa 2, y así. Al terminar, `dist` tiene la distancia de cada nodo, y agruparlos por esa distancia es una pasada más sobre los n nodos.

Los nodos que quedan con −1 están en otras componentes del grafo: ningún camino los une con s. Todo el trabajo es O(n + m).

<!-- pasos -->
1. Haz un recorrido en anchura desde s, guardando la distancia de cada nodo.
2. Reparte los nodos según su distancia. Si los recorres en orden, cada capa queda ordenada.
3. Muestra las capas, desde la 0 hasta la última.
4. Los que quedaron sin distancia son los inalcanzables.

<!-- ojo -->
El origen no siempre es el nodo 0.
