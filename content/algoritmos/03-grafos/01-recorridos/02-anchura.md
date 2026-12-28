---
title: Recorrido en anchura
minutes: 16
---

¿Cuántos arcos hay que recorrer, como mínimo, para llegar desde un nodo s a cada uno de los demás? El **recorrido en anchura**, BFS por su nombre en inglés (*breadth-first search*), responde esa pregunta para todos los nodos a la vez.

La idea es avanzar por capas: primero s, después todos sus vecinos, que están a distancia 1, después los vecinos de esos que aún no se habían visto, que están a distancia 2, y así hasta que no quedan nodos por descubrir. Para atender los nodos en el orden en que se descubren se usa una **cola**.

```python run
from collections import deque

def bfs(ady, s):
    dist = [-1] * len(ady)
    padre = [-1] * len(ady)
    dist[s] = 0
    cola = deque([s])
    while cola:
        u = cola.popleft()
        for v in ady[u]:
            if dist[v] == -1:          # v se descubre por primera vez
                dist[v] = dist[u] + 1
                padre[v] = u
                cola.append(v)
    return dist, padre

ady = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2, 5], [3, 4], []]
dist, padre = bfs(ady, 0)
print("distancias:", dist)

camino = [5]
while padre[camino[-1]] != -1:
    camino.append(padre[camino[-1]])
print("camino a 5:", camino[::-1])
```

```output
distancias: [0, 1, 1, 2, 2, 3, -1]
camino a 5: [0, 1, 3, 5]
```

El nodo 6 no tiene vecinos y queda con distancia −1: no se puede llegar a él. La lista `padre` guarda desde dónde se descubrió cada nodo, y seguirla hacia atrás reconstruye un camino más corto.

> [!IMPORTANT]
> Usa `collections.deque`. Sacar el primer elemento de una lista con `pop(0)` corre todos los demás un lugar y cuesta O(n), lo que vuelve cuadrático el recorrido. `popleft` cuesta O(1).

## Por qué entrega las distancias correctas

La cola cumple un invariante: en todo momento contiene algunos nodos a distancia d seguidos de nodos a distancia d + 1, nunca más alejados. Por eso los nodos salen de la cola en orden de distancia, capa por capa.

Cuando v se descubre desde u, ya salieron de la cola todos los nodos más cercanos a s que u, y ninguno de ellos era vecino de v: si lo fuera, v se habría descubierto antes. Entonces no hay un camino más corto hasta v, y `dist[u] + 1` es su distancia definitiva.

```pip
idea: La primera vez que BFS llega a un nodo, llega por un camino más corto. Por eso su distancia ya no cambia.
question: Solo te interesa la distancia a un nodo. ¿Cuándo puedes detener el BFS?
options:
  - Cuando ese nodo sale de la cola
  - Cuando la cola queda vacía
  - Cuando visitaste la mitad de los nodos
answer: 0
explain: "Su distancia ya es definitiva: nada de lo que falta puede mejorarla."
```

## Cuánto cuesta

Cada nodo entra a la cola a lo más una vez, porque se marca al descubrirlo, y cuando sale se revisa su lista de vecinos completa. En total son n operaciones de cola y 2m revisiones de vecinos: **O(n + m)** con listas de adyacencia. Con una matriz, revisar los vecinos de cada nodo cuesta O(n), y el recorrido sube a O(n²).

> [!WARNING]
> Marca cada nodo cuando lo descubres, no cuando sale de la cola. Si lo marcas al sacarlo, mientras espera en la cola otros vecinos lo pueden volver a agregar.

## Grillas como grafos

Muchos problemas traen un grafo escondido. En un laberinto dibujado como grilla, cada celda libre es un nodo y sus vecinos son las celdas libres de arriba, abajo, izquierda y derecha. No hace falta construir las listas: los vecinos se calculan al vuelo.

```pip
idea: "Revisa los límites antes de mirar una celda. En Python la posición -1 no da error: lee el otro extremo de la lista."
```

```python run
from collections import deque

grilla = ["S..#",
          ".#..",
          "...E"]
filas, cols = len(grilla), len(grilla[0])
dist = {(0, 0): 0}
cola = deque([(0, 0)])
while cola:
    f, c = cola.popleft()
    for df, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        nf, nc = f + df, c + dc
        if 0 <= nf < filas and 0 <= nc < cols and grilla[nf][nc] != "#" and (nf, nc) not in dist:
            dist[(nf, nc)] = dist[(f, c)] + 1
            cola.append((nf, nc))
print("pasos hasta la salida:", dist[(2, 3)])
```

```output
pasos hasta la salida: 5
```

```quiz
question: En un BFS, ¿por qué se marca un nodo apenas se descubre y no cuando sale de la cola?
options:
  - Para que aparezca antes en el resultado
  - Para que cada nodo entre a la cola una sola vez; si no, puede entrar varias veces y el recorrido deja de ser O(n + m)
  - Porque si no, las distancias quedan negativas
answer: 1
explain: Si la marca se pone al sacar el nodo, mientras espera en la cola otros vecinos lo pueden volver a agregar. Marcar al descubrir garantiza n operaciones de cola en total.
```
