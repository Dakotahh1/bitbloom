---
title: Sectores de ida y vuelta
difficulty: media
minutes: 25
tags:
  - grafos
  - componentes fuertemente conexas
  - Kosaraju
summary: Agrupa las esquinas de una ciudad con calles de un sentido en sectores donde se puede ir y volver.
hints:
  - Arma los sucesores y los predecesores. Haz un DFS sobre los sucesores anotando el postorden.
  - text: 'Recorre los nodos en postorden inverso y, desde cada uno sin componente, haz un DFS sobre los predecesores: lo que visita es una componente.'
    after: 2
  - text: Con la componente de cada nodo, cada arco u → v con componentes distintas es un arco del grafo reducido. Guárdalos en un conjunto para no repetirlos.
    after: 3
tests:
  - in: |-
      9 11
      0 1
      1 2
      2 0
      2 3
      3 4
      4 5
      5 3
      6 5
      6 7
      7 6
      7 8
    out: |
      Sector 1: 0 1 2
      Sector 2: 3 4 5
      Sector 3: 6 7
      Sector 4: 8
      Grafo reducido: 1 -> 2, 3 -> 2, 3 -> 4
  - in: |-
      4 3
      0 1
      1 2
      2 3
    out: |
      Sector 1: 0
      Sector 2: 1
      Sector 3: 2
      Sector 4: 3
      Grafo reducido: 1 -> 2, 2 -> 3, 3 -> 4
  - in: |-
      10 13
      8 5
      1 2
      3 4
      3 7
      6 9
      9 7
      9 1
      5 8
      5 4
      7 6
      0 1
      4 3
      2 0
    hidden: true
    out: |
      Sector 1: 0 1 2
      Sector 2: 3 4
      Sector 3: 5 8
      Sector 4: 6 7 9
      Grafo reducido: 2 -> 4, 3 -> 2, 4 -> 1
  - in: |-
      12 22
      8 6
      4 5
      4 2
      8 10
      4 1
      0 3
      6 11
      6 4
      8 5
      11 6
      2 8
      0 2
      3 2
      11 8
      3 5
      8 1
      11 10
      1 4
      6 1
      8 7
      10 9
      2 10
    hidden: true
    out: |
      Sector 1: 0
      Sector 2: 1 2 4 6 8 11
      Sector 3: 3
      Sector 4: 5
      Sector 5: 7
      Sector 6: 9
      Sector 7: 10
      Grafo reducido: 1 -> 2, 1 -> 3, 2 -> 4, 2 -> 5, 2 -> 7, 3 -> 2, 3 -> 4, 7 -> 6
  - in: |-
      5 5
      0 1
      1 2
      2 3
      3 4
      4 0
    hidden: true
    out: |
      Sector 1: 0 1 2 3 4
      Grafo reducido: ninguno
---

Cada nodo es una esquina y cada arco `u v` es una calle de un sentido de `u` a `v`. Un **sector** es una componente fuertemente conexa: un grupo de esquinas en que se puede ir de cualquiera a cualquiera.

Muestra los sectores con sus esquinas en orden creciente, ordenados por su menor esquina, y numerados desde 1 en ese orden. Después muestra los arcos del grafo reducido: un arco `a -> b` si alguna calle va de una esquina del sector `a` a una del sector `b`, sin repetir y en orden creciente; si no hay, muestra `Grafo reducido: ninguno`. Con la entrada:

```
9 11
0 1
1 2
2 0
2 3
3 4
4 5
5 3
6 5
6 7
7 6
7 8
```

La salida es:

```output
Sector 1: 0 1 2
Sector 2: 3 4 5
Sector 3: 6 7
Sector 4: 8
Grafo reducido: 1 -> 2, 3 -> 2, 3 -> 4
```

<!-- plantilla -->
```python
import sys
sys.setrecursionlimit(10000)

n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
```

<!-- solucion -->
```python
import sys
sys.setrecursionlimit(10000)

n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
suc = [[] for _ in range(n)]
pred = [[] for _ in range(n)]
for u, v in arcos:
    suc[u].append(v)
    pred[v].append(u)

visto, post = [False] * n, []


def dfs1(u):
    visto[u] = True
    for v in suc[u]:
        if not visto[v]:
            dfs1(v)
    post.append(u)


for u in range(n):
    if not visto[u]:
        dfs1(u)

comp = [-1] * n


def dfs2(u, c):
    comp[u] = c
    for v in pred[u]:
        if comp[v] == -1:
            dfs2(v, c)


total = 0
for u in reversed(post):
    if comp[u] == -1:
        dfs2(u, total)
        total += 1

grupos = [[] for _ in range(total)]
for u in range(n):
    grupos[comp[u]].append(u)
grupos.sort()                          # por su menor esquina
numero = [0] * total
for i, grupo in enumerate(grupos, 1):
    numero[comp[grupo[0]]] = i
    print(f"Sector {i}:", *grupo)

reducidos = sorted({(numero[comp[u]], numero[comp[v]]) for u, v in arcos if comp[u] != comp[v]})
if reducidos:
    print("Grafo reducido:", ", ".join(f"{a} -> {b}" for a, b in reducidos))
else:
    print("Grafo reducido: ninguno")
```

<!-- explicacion -->
Kosaraju encuentra las componentes con dos DFS: el primero, sobre el grafo original, solo calcula el postorden; el segundo, sobre el grafo invertido y en postorden inverso, recorre una componente por vez. Todo cuesta O(n + m).

Para presentar los sectores ordenados hay que renumerar: Kosaraju los encuentra en un orden topológico del grafo reducido, que en general no coincide con el orden de su menor esquina. El grafo reducido muestra la estructura de la ciudad: de un sector se puede pasar a otro, pero nunca volver.

<!-- pasos -->
1. Haz un DFS de todo el grafo y anota el orden en que terminan las esquinas.
2. Da vuelta todas las calles.
3. Recorre las esquinas desde la última en terminar. Cada una sin sector abre uno, con todas las que alcanza en el grafo dado vuelta.
4. Ordena los sectores por su menor esquina y numéralos.
5. Por cada calle que une dos sectores distintos, anota el par de números. Muéstralos ordenados.

<!-- ojo -->
Dos calles distintas pueden unir los mismos sectores, y ese arco va una sola vez.
