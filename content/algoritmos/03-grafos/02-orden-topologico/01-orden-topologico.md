---
title: Orden topológico
minutes: 15
---

Para tomar un ramo hay que haber aprobado sus prerrequisitos; para compilar un módulo, primero hay que compilar los que importa; para servir un plato, primero hay que preparar sus partes. Todas estas situaciones son un grafo dirigido en que el arco (u, v) dice «u va antes que v».

Un **orden topológico** es una lista de todos los nodos en que cada arco apunta hacia adelante: para cada arco (u, v), u aparece antes que v.

Existe si y solo si el grafo no tiene **ciclos dirigidos**. Si a debe ir antes que b, b antes que c y c antes que a, ninguna lista sirve. Un grafo dirigido sin ciclos se llama **DAG**, por *directed acyclic graph*. Un DAG puede tener muchos órdenes topológicos, porque dos tareas que no dependen una de otra pueden ir en cualquier orden.

```pip
idea: Casi siempre hay más de un orden correcto. Si el tuyo no es igual al de otra persona, revisa los arcos antes de pensar que está mal.
question: Los arcos son 0 → 2 y 1 → 2. ¿Cuál **no** es un orden topológico?
options:
  - "0 1 2"
  - "1 0 2"
  - "0 2 1"
answer: 2
explain: El 1 tiene que ir antes que el 2.
```

## El algoritmo de Kahn

Un nodo sin arcos de entrada no depende de nadie, así que puede ir primero. Después de ponerlo en el orden se puede borrar del grafo junto con sus arcos, y eso deja otros nodos sin dependencias. El algoritmo lleva la cuenta con el **grado de entrada** de cada nodo:

```python run
from collections import deque

def kahn(n, arcos):
    sucesores = [[] for _ in range(n)]
    entrada = [0] * n
    for u, v in arcos:
        sucesores[u].append(v)
        entrada[v] += 1
    listos = deque(u for u in range(n) if entrada[u] == 0)
    orden = []
    while listos:
        u = listos.popleft()
        orden.append(u)
        for v in sucesores[u]:
            entrada[v] -= 1
            if entrada[v] == 0:
                listos.append(v)
    return orden          # si tiene menos de n nodos, hay un ciclo

print(kahn(6, [(0, 2), (1, 2), (2, 3), (1, 4), (4, 3), (3, 5)]))
print(kahn(4, [(0, 1), (1, 2), (2, 1), (2, 3)]))
```

```output
[0, 1, 2, 4, 3, 5]
[0]
```

En el segundo grafo, 1 y 2 dependen uno del otro: ninguno llega a grado de entrada 0, y el orden se queda con un solo nodo.

```pip
idea: El grado de entrada cuenta lo que a un nodo todavía le falta. Cuando llega a 0, ya no espera a nadie.
```

## Por qué funciona

Un nodo entra a `listos` solo cuando todos sus predecesores ya están en el orden, así que cada arco apunta hacia adelante. Si el algoritmo termina con los n nodos, el orden es correcto.

Si termina antes, cada nodo que quedó fuera tiene al menos un predecesor que también quedó fuera. Partiendo de cualquiera de ellos y retrocediendo de predecesor en predecesor, tarde o temprano se repite un nodo, porque son finitos: eso es un ciclo. Kahn no solo ordena; también **detecta** si hay ciclos.

## Cuánto cuesta

Contar los grados de entrada recorre los m arcos; cada nodo entra y sale de `listos` una vez, y cada arco se descuenta una vez. En total, **O(n + m)**.

Si se quiere un orden en particular, por ejemplo tomar siempre el nodo disponible de menor número, `listos` se cambia por un montículo de `heapq` y el costo sube a O(n log n + m):

```python run
import heapq

def kahn_menor(n, arcos):
    sucesores = [[] for _ in range(n)]
    entrada = [0] * n
    for u, v in arcos:
        sucesores[u].append(v)
        entrada[v] += 1
    listos = [u for u in range(n) if entrada[u] == 0]
    heapq.heapify(listos)
    orden = []
    while listos:
        u = heapq.heappop(listos)
        orden.append(u)
        for v in sucesores[u]:
            entrada[v] -= 1
            if entrada[v] == 0:
                heapq.heappush(listos, v)
    return orden

print(kahn_menor(6, [(5, 0), (0, 3), (3, 1), (4, 2)]))
```

```output
[4, 2, 5, 0, 3, 1]
```

Con la cola, el mismo grafo da 4 5 2 0 3 1: el 2 queda disponible después del 5 y espera su turno. Con el montículo pasa adelante porque es menor.

```quiz
question: El algoritmo de Kahn termina y el orden tiene menos nodos que el grafo. ¿Qué significa?
options:
  - Que algunos nodos no tienen arcos
  - Que el grafo tiene un ciclo dirigido, porque los nodos que faltan nunca llegaron a grado de entrada 0
  - Que hay que repetir el algoritmo desde los nodos que faltan
answer: 1
explain: Cada nodo que falta tiene un predecesor que también falta. Retrocediendo por esos predecesores se termina repitiendo un nodo, y eso es un ciclo. Un nodo sin arcos, en cambio, tiene grado de entrada 0 y entra al orden desde el principio.
```
