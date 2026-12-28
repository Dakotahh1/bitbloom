---
title: Buscar un ciclo hamiltoniano
difficulty: dificil
minutes: 30
tags:
  - NP
  - ciclo hamiltoniano
  - backtracking
summary: Busca con retroceso el ciclo hamiltoniano menor en orden de un grafo, o demuestra que no existe.
hints:
  - Arma un camino desde 0 y extiéndelo con un vecino no visitado; cuando ya no se pueda, deshaz el último paso y prueba el siguiente vecino. Prueba los vecinos en orden creciente.
  - text: Con los vecinos en orden creciente, el primer ciclo que encuentres es el menor en orden. Detén la búsqueda apenas lo encuentres.
    after: 2
  - text: 'Una poda útil: si un nodo sin visitar se queda con menos de dos vecinos disponibles (sin visitar, o el extremo del camino, o el 0), el camino actual no puede completarse.'
    after: 3
tests:
  - in: |-
      6 9
      0 1
      1 2
      2 3
      3 4
      4 5
      5 0
      0 3
      1 4
      2 5
    out: |
      Ciclo: 0 1 2 3 4 5 0
  - in: |-
      10 15
      0 1
      1 2
      2 3
      3 4
      4 0
      0 5
      1 6
      2 7
      3 8
      4 9
      5 7
      7 9
      9 6
      6 8
      8 5
    out: |
      No hay ciclo hamiltoniano
  - in: |-
      8 13
      4 5
      3 6
      2 7
      0 7
      1 3
      0 1
      3 5
      0 6
      5 6
      3 7
      6 7
      2 5
      2 4
    hidden: true
    out: |
      Ciclo: 0 1 3 5 4 2 7 6 0
  - in: |-
      14 26
      4 11
      7 12
      9 13
      0 9
      1 10
      1 11
      5 10
      1 7
      2 12
      5 11
      5 8
      1 3
      0 13
      4 13
      0 8
      5 12
      2 13
      0 1
      2 3
      6 9
      2 7
      3 5
      3 6
      4 8
      7 8
      10 13
    hidden: true
    out: |
      Ciclo: 0 1 7 12 2 3 6 9 13 10 5 11 4 8 0
  - in: |-
      11 30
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
      5 6
      5 7
      5 8
      5 9
      5 10
      6 7
      6 8
      6 9
      6 10
      7 8
      7 9
      7 10
      8 9
      8 10
      9 10
    hidden: true
    out: |
      No hay ciclo hamiltoniano
  - in: |-
      4 3
      0 1
      1 2
      2 3
    hidden: true
    out: |
      No hay ciclo hamiltoniano
---

Busca un ciclo hamiltoniano en un grafo no dirigido con hasta 14 nodos. Escrito como una lista que parte y termina en 0, muestra el menor en orden: el que tiene el segundo nodo más chico y, si empatan, el tercero, y así. Si no hay ninguno, muestra `No hay ciclo hamiltoniano`. Con la entrada:

```
6 9
0 1
1 2
2 3
3 4
4 5
5 0
0 3
1 4
2 5
```

La salida es:

```output
Ciclo: 0 1 2 3 4 5 0
```

La segunda prueba es un grafo famoso de diez nodos, cada uno con tres vecinos, que no tiene ningún ciclo hamiltoniano.

<!-- plantilla -->
```python
n, m = map(int, input().split())
vecinos = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
vecinos = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    vecinos[u].append(v)
    vecinos[v].append(u)
for lista in vecinos:
    lista.sort()

visitado = [False] * n
camino = [0]
visitado[0] = True


def extender():
    u = camino[-1]
    if len(camino) == n:
        return 0 in vecinos[u]
    for v in vecinos[u]:
        if not visitado[v]:
            visitado[v] = True
            camino.append(v)
            if extender():
                return True
            camino.pop()
            visitado[v] = False
    return False


if extender():
    print("Ciclo:", *camino, 0)
else:
    print("No hay ciclo hamiltoniano")
```

<!-- explicacion -->
El retroceso, o *backtracking*, explora el árbol de caminos simples que parten en 0 y abandona cada rama apenas se atasca. En el peor caso revisa del orden de (n − 1)! caminos, y por eso solo sirve para grafos chicos; pero como los vecinos se prueban en orden creciente, el primer ciclo que encuentra es el menor en orden y la búsqueda termina ahí.

Cuando el grafo no tiene ciclo, como el de la segunda prueba, no hay atajo: hay que agotar todas las ramas para estar seguro, y nadie conoce un certificado corto de que un ciclo **no** existe. Con la reducción de la lección, el mismo resultado diría que el vendedor viajero con distancias 1 y 2 no logra un recorrido de largo n.

<!-- pasos -->
1. Ordena los vecinos de cada nodo.
2. Parte en el 0 y avanza a un vecino sin visitar, siempre el menor primero.
3. Si no puedes seguir, retrocede: desmarca el último nodo y prueba con el vecino que sigue.
4. Cuando el camino tenga todos los nodos, revisa que el último esté unido con el 0.
5. El primero que encuentras así es el menor en orden. Detente ahí.

<!-- ojo -->
Pasar por todos los nodos no basta: también hay que poder volver al 0.

<!-- pregunta -->
```quiz
question: Los arcos son 0-1, 1-2, 2-3, 3-0 y 0-2. ¿Qué ciclo se muestra?
options:
  - "0 1 2 3 0"
  - "0 3 2 1 0"
  - "0 1 2 0"
answer: 0
explain: Al revés también es un ciclo, pero el 1 es menor que el 3. El último no pasa por el 3.
```
