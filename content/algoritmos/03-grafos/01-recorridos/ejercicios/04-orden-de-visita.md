---
title: Anchura contra profundidad
difficulty: facil
minutes: 15
tags:
  - grafos
  - BFS
  - DFS
summary: Muestra el orden en que BFS y DFS visitan los nodos, y el postorden del DFS.
hints:
  - 'Ordena cada lista de vecinos después de leer los arcos: así los dos recorridos revisan los vecinos de menor a mayor.'
  - text: El DFS recursivo agrega el nodo al preorden al entrar y al postorden al salir, después de revisar todos sus vecinos.
    after: 2
tests:
  - in: |-
      7 8 0
      0 1
      0 2
      1 3
      2 3
      3 4
      2 5
      4 6
      5 6
    out: |
      BFS: 0 1 2 3 5 4 6
      DFS preorden: 0 1 3 2 5 6 4
      DFS postorden: 4 6 5 2 3 1 0
  - in: |-
      7 6 0
      0 1
      0 2
      1 3
      1 4
      2 5
      2 6
    out: |
      BFS: 0 1 2 3 4 5 6
      DFS preorden: 0 1 3 4 2 5 6
      DFS postorden: 3 4 1 5 6 2 0
  - in: |-
      6 6 2
      0 1
      1 2
      2 3
      3 4
      4 5
      5 0
    hidden: true
    out: |
      BFS: 2 1 3 0 4 5
      DFS preorden: 2 1 0 5 4 3
      DFS postorden: 3 4 5 0 1 2
  - in: |-
      4 2 0
      1 2
      2 3
    hidden: true
    out: |
      BFS: 0
      DFS preorden: 0
      DFS postorden: 0
  - in: |-
      10 15 4
      3 9
      8 2
      5 9
      7 9
      1 9
      0 7
      4 8
      7 8
      6 2
      3 2
      8 6
      0 1
      2 9
      0 4
      6 9
    hidden: true
    out: |
      BFS: 4 0 8 1 7 2 6 9 3 5
      DFS preorden: 4 0 1 9 2 3 6 8 7 5
      DFS postorden: 3 7 8 6 2 5 9 1 0 4
---

La primera línea trae `n`, `m` y un nodo de origen `s`, y después vienen los arcos de un grafo no dirigido. Recorre el grafo desde `s` revisando siempre los vecinos en orden creciente, y muestra:

- el orden en que BFS saca los nodos de la cola;
- el preorden del DFS recursivo, el orden en que descubre los nodos;
- el postorden del mismo DFS, el orden en que termina con ellos.

Solo aparecen los nodos que se alcanzan desde `s`. Con la entrada:

```
7 8 0
0 1
0 2
1 3
2 3
3 4
2 5
4 6
5 6
```

La salida es:

```output
BFS: 0 1 2 3 5 4 6
DFS preorden: 0 1 3 2 5 6 4
DFS postorden: 4 6 5 2 3 1 0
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
for vecinos in ady:
    vecinos.sort()

orden = []
visto = [False] * n
visto[s] = True
cola = deque([s])
while cola:
    u = cola.popleft()
    orden.append(u)
    for v in ady[u]:
        if not visto[v]:
            visto[v] = True
            cola.append(v)


def dfs(u, visitado, pre, post):
    visitado[u] = True
    pre.append(u)
    for v in ady[u]:
        if not visitado[v]:
            dfs(v, visitado, pre, post)
    post.append(u)


pre, post = [], []
dfs(s, [False] * n, pre, post)
print("BFS:", *orden)
print("DFS preorden:", *pre)
print("DFS postorden:", *post)
```

<!-- explicacion -->
BFS se abre en abanico: visita todos los vecinos de s antes de alejarse. DFS se interna por el primer vecino hasta el fondo y recién después vuelve. En el árbol de la segunda prueba se ve clarísimo: BFS lo recorre por niveles y DFS rama por rama.

El postorden pone cada nodo después de todos los que se alcanzan desde él por el recorrido, y por eso s siempre queda al final. Esa propiedad es la que usa el orden topológico del próximo tema.

<!-- pasos -->
1. Ordena la lista de vecinos de cada nodo antes de empezar.
2. Para BFS, usa una cola y anota cada nodo cuando sale.
3. Para DFS, usa una función recursiva. Anota el nodo al llegar, visita a los vecinos sin marcar y, al terminar, anótalo en la otra lista.
4. Usa marcas nuevas en cada recorrido.

<!-- ojo -->
Solo van los nodos que se alcanzan desde el origen.
