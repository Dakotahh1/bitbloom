---
title: Encontrar un ciclo
difficulty: facil
minutes: 18
tags:
  - grafos
  - DFS
  - ciclos
summary: Busca un ciclo dirigido con un DFS de tres colores y muestra sus nodos.
hints:
  - 'Usa los tres colores de la lección: blanco sin visitar, gris abierto y negro terminado. Un arco hacia un nodo gris cierra un ciclo.'
  - text: Lleva una lista con los nodos grises en el orden en que se abrieron. Cuando aparece el arco u → v con v gris, el ciclo es esa lista desde la posición de v hasta el final, más v otra vez.
    after: 2
tests:
  - in: |-
      7 7
      0 1
      1 2
      2 3
      3 4
      4 2
      1 5
      5 6
    out: |
      Ciclo: 2 3 4 2
  - in: |-
      5 5
      0 1
      0 2
      2 1
      1 3
      3 4
    out: |
      Sin ciclos
  - in: |-
      4 3
      0 1
      1 2
      3 3
    hidden: true
    out: |
      Ciclo: 3 3
  - in: |-
      12 20
      5 2
      6 10
      0 1
      8 1
      5 9
      0 8
      3 0
      1 6
      6 1
      3 1
      8 6
      0 9
      1 3
      9 0
      6 0
      8 2
      4 6
      2 8
      1 9
      4 8
    hidden: true
    out: |
      Ciclo: 0 1 3 0
  - in: |-
      10 18
      4 3
      9 7
      6 1
      9 4
      1 3
      0 3
      2 7
      4 7
      9 3
      6 0
      6 2
      8 7
      9 8
      6 9
      2 5
      5 7
      9 1
      1 7
    hidden: true
    out: |
      Sin ciclos
  - in: |-
      6 6
      5 4
      4 3
      3 2
      2 1
      1 0
      0 5
    hidden: true
    out: |
      Ciclo: 0 5 4 3 2 1 0
---

Busca un ciclo en un grafo dirigido con un DFS: empieza desde los nodos en orden creciente que sigan sin visitar y revisa los sucesores de cada nodo en orden creciente. Detente en el primer arco que vuelve a un nodo abierto y muestra el ciclo que cierra, partiendo y terminando en ese nodo. Puede haber arcos de un nodo a sí mismo, que ya son un ciclo.

Si no hay ciclos, muestra `Sin ciclos`. Con la entrada:

```
7 7
0 1
1 2
2 3
3 4
4 2
1 5
5 6
```

La salida es:

```output
Ciclo: 2 3 4 2
```

En la segunda prueba, el arco 2 → 1 llega a un nodo ya visitado, pero terminado: no hay ciclo.

<!-- plantilla -->
```python
n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    sucesores[u].append(v)
for lista in sucesores:
    lista.sort()

color = ["blanco"] * n
abiertos = []


def buscar(u):
    """Devuelve un ciclo alcanzable desde u, o None."""
    color[u] = "gris"
    abiertos.append(u)
    for v in sucesores[u]:
        if color[v] == "gris":
            return abiertos[abiertos.index(v):] + [v]
        if color[v] == "blanco":
            ciclo = buscar(v)
            if ciclo:
                return ciclo
    color[u] = "negro"
    abiertos.pop()
    return None


ciclo = None
for u in range(n):
    if color[u] == "blanco":
        ciclo = buscar(u)
        if ciclo:
            break

if ciclo:
    print("Ciclo:", *ciclo)
else:
    print("Sin ciclos")
```

<!-- explicacion -->
Los nodos grises son las llamadas recursivas que siguen abiertas, y forman un camino desde donde partió el recorrido hasta el nodo actual. Un arco hacia uno de ellos vuelve atrás en ese camino, y el tramo desde ese nodo hasta el actual, más el arco, es un ciclo.

Un nodo negro ya terminó: todo lo que se alcanza desde él se exploró sin volver a los abiertos, así que un arco hacia él no cierra nada. El recorrido completo cuesta O(n + m).

<!-- pasos -->
1. Ordena los sucesores de cada nodo.
2. Haz un DFS con tres colores: sin visitar, abierto y terminado.
3. Guarda en una lista los nodos abiertos, en el orden en que se abrieron. Al terminar con uno, sácalo.
4. Si un arco llega a un nodo abierto, el ciclo son los de la lista desde ese nodo hasta el actual, y de vuelta a él.
5. Detén todo el recorrido apenas lo encuentres.

<!-- ojo -->
Un arco que sale y llega al mismo nodo también cuenta. Revisa que tu programa lo vea.

<!-- pregunta -->
```quiz
question: Los arcos son 0 → 1, 1 → 2, 2 → 3 y 3 → 1. ¿Qué ciclo se muestra?
options:
  - "1 2 3"
  - "1 2 3 1"
  - "0 1 2 3 1"
answer: 1
explain: Parte y termina en el nodo al que vuelve el arco. El 0 lleva hasta el ciclo, pero no es parte de él.
```
