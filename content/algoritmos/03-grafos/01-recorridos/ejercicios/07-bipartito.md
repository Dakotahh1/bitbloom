---
title: Dos turnos
difficulty: media
minutes: 20
tags:
  - grafos
  - BFS
  - grafos bipartitos
summary: Decide si un grupo de personas se puede repartir en dos turnos sin que coincidan dos que no deben estar juntas.
hints:
  - Haz un BFS desde el menor nodo de cada componente. Un nodo a distancia par va al turno A y uno a distancia impar, al turno B.
  - text: 'Con las distancias calculadas, revisa los arcos en el orden de la entrada: el primero cuyos dos extremos tienen distancias de la misma paridad demuestra que no se puede.'
    after: 2
tests:
  - in: |-
      7 6
      0 1
      0 3
      1 2
      2 3
      2 4
      5 6
    out: |
      Se puede
      Turno A: 0 2 5
      Turno B: 1 3 4 6
  - in: |-
      5 5
      0 1
      1 2
      2 3
      3 4
      4 0
    out: |
      No se puede: 2 y 3 quedan en el mismo turno
  - in: |-
      8 8
      0 4
      0 5
      1 5
      1 6
      2 6
      2 7
      3 7
      3 4
    hidden: true
    out: |
      Se puede
      Turno A: 0 1 2 3
      Turno B: 4 5 6 7
  - in: |-
      6 5
      0 1
      2 3
      3 4
      4 2
      1 5
    hidden: true
    out: |
      No se puede: 3 y 4 quedan en el mismo turno
  - in: 4 0
    hidden: true
    out: |
      Se puede
      Turno A: 0 1 2 3
      Turno B:
  - in: |-
      12 13
      0 1
      1 2
      2 3
      3 4
      4 5
      5 6
      6 7
      7 8
      8 9
      9 10
      10 11
      11 0
      3 8
    hidden: true
    out: |
      Se puede
      Turno A: 0 2 4 6 8 10
      Turno B: 1 3 5 7 9 11
---

En un taller hay `n` personas, y cada arco `u v` dice que `u` y `v` no pueden quedar en el mismo turno. ¿Se puede repartir a todos en dos turnos, A y B, respetando todas las restricciones? En términos de grafos: ¿es **bipartito**?

Para que la respuesta sea una sola, el turno de cada persona se decide por la paridad de su distancia en arcos al menor nodo de su componente: distancia par, turno A; impar, turno B.

- Si ningún arco une a dos personas del mismo turno, muestra `Se puede` y los dos turnos con sus nodos en orden creciente.
- Si no, muestra el primer arco de la entrada que une a dos personas del mismo turno, como en `No se puede: 1 y 4 quedan en el mismo turno`.

Con la entrada:

```
7 6
0 1
0 3
1 2
2 3
2 4
5 6
```

La salida es:

```output
Se puede
Turno A: 0 2 5
Turno B: 1 3 4 6
```

Con la segunda prueba, cinco personas en ronda, no se puede.

<!-- plantilla -->
```python
from collections import deque

n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
```

<!-- solucion -->
```python
from collections import deque

n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
ady = [[] for _ in range(n)]
for u, v in arcos:
    ady[u].append(v)
    ady[v].append(u)

dist = [-1] * n
for s in range(n):
    if dist[s] != -1:
        continue
    dist[s] = 0
    cola = deque([s])
    while cola:
        u = cola.popleft()
        for v in ady[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                cola.append(v)

conflicto = None
for u, v in arcos:
    if dist[u] % 2 == dist[v] % 2:
        conflicto = (u, v)
        break

if conflicto is None:
    print("Se puede")
    print("Turno A:", *[u for u in range(n) if dist[u] % 2 == 0])
    print("Turno B:", *[u for u in range(n) if dist[u] % 2 == 1])
else:
    print(f"No se puede: {conflicto[0]} y {conflicto[1]} quedan en el mismo turno")
```

<!-- explicacion -->
Si el grafo es bipartito, cada arco cruza de un turno al otro, así que recorrer un camino alterna los turnos: los nodos a distancia par de s quedan en el turno de s y los de distancia impar en el otro. Por eso la paridad de la distancia de BFS da un reparto válido siempre que exista alguno.

Si un arco une dos nodos de la misma paridad, los caminos más cortos desde s hasta sus extremos, más ese arco, forman un ciclo de largo impar, y un ciclo impar no se puede repartir en dos turnos que se alternan. Un grafo es bipartito si y solo si no tiene ciclos impares. Todo cuesta O(n + m).

<!-- pasos -->
1. Recorre los nodos en orden. Cada uno que siga sin distancia es el menor de su componente: parte ahí un recorrido en anchura.
2. Guarda la distancia de cada nodo.
3. Si es par, va en el turno A. Si es impar, en el B.
4. Revisa los arcos en el orden de la entrada. El primero que une a dos del mismo turno es la respuesta.
5. Si no hay ninguno, muestra los dos turnos.

<!-- ojo -->
Puede haber varias componentes, y cada una empieza en su propio nodo.

<!-- pregunta -->
```quiz
question: Las restricciones son 0-1, 1-2 y 2-0. ¿Se puede repartir en dos turnos?
options:
  - Sí
  - "No"
answer: 1
explain: El 1 y el 2 quedan a distancia 1 del 0, así que van en el mismo turno.
```
