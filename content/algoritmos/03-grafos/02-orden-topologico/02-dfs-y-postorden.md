---
title: DFS y el postorden
minutes: 16
---

El recorrido en profundidad ofrece otra forma de ordenar un DAG, y de paso encuentra los ciclos. La idea sale del postorden: un nodo se termina recién cuando ya se terminó todo lo que se alcanza desde él.

## Tres colores

Durante un DFS, cada nodo está en uno de tres estados:

- **blanco**: todavía no se visita;
- **gris**: se empezó a visitar y sigue abierto, porque falta explorar parte de lo que se alcanza desde él;
- **negro**: ya se terminó.

En todo momento, los nodos grises forman un camino desde donde partió el recorrido hasta el nodo actual: son las llamadas recursivas que siguen abiertas. Si desde el nodo actual sale un arco hacia un nodo gris, ese arco cierra un ciclo. Se llama **arco de retroceso**.

```pip
idea: Gris quiere decir «empecé con él y todavía no termino». Al terminar pasa a negro, y ya no vuelve a cambiar.
question: El DFS partió en 0, siguió a 3 y ahora está en 5. ¿Qué nodos están grises?
options:
  - Solo el 5
  - El 0, el 3 y el 5
  - El 0 y el 3
answer: 1
explain: "Ninguno de los tres ha terminado: el 0 espera al 3, y el 3 espera al 5."
```

## El postorden al revés

Si el grafo no tiene ciclos, para cada arco (u, v) el nodo v se termina antes que u:

- si v estaba blanco, el DFS lo visita desde u y lo termina antes de terminar u;
- si v ya estaba negro, ya había terminado;
- v no puede estar gris, porque el arco sería de retroceso y habría un ciclo.

Entonces, al dar vuelta el postorden, todos los arcos apuntan hacia adelante: es un orden topológico.

```pip
idea: El primero en terminar es uno que ya no tiene a dónde seguir. Por eso va al final, y la lista se da vuelta.
```

```python run
def orden_dfs(n, arcos):
    sucesores = [[] for _ in range(n)]
    for u, v in arcos:
        sucesores[u].append(v)
    color = ["blanco"] * n
    post = []

    def visitar(u):
        color[u] = "gris"
        for v in sucesores[u]:
            if color[v] == "gris":
                raise ValueError(f"ciclo: el arco {u} -> {v} vuelve a un nodo abierto")
            if color[v] == "blanco":
                visitar(v)
        color[u] = "negro"
        post.append(u)

    for u in range(n):
        if color[u] == "blanco":
            visitar(u)
    return post[::-1]

print(orden_dfs(6, [(0, 2), (1, 2), (2, 3), (1, 4), (4, 3), (3, 5)]))
try:
    orden_dfs(4, [(0, 1), (1, 2), (2, 1), (2, 3)])
except ValueError as error:
    print(error)
```

```output
[1, 4, 0, 2, 3, 5]
ciclo: el arco 2 -> 1 vuelve a un nodo abierto
```

La excepción corta todas las llamadas recursivas de una vez apenas aparece el ciclo. Para mostrar el ciclo completo, basta guardar en una lista los nodos grises en el orden en que se abrieron: cuando aparece el arco de retroceso u → v, el ciclo son los nodos de esa lista desde v hasta u.

## Por qué hacen falta dos colores para lo visitado

Al revisar un arco (u, v), el color de v dice qué tipo de arco es:

| Color de v | Tipo de arco | Qué significa |
| --- | --- | --- |
| blanco | de árbol | el DFS llega a v por primera vez, desde u |
| gris | de retroceso | v está abierto, más arriba en el recorrido: hay un ciclo |
| negro | de avance o cruzado | v ya terminó: no forma ciclo |

Con un solo marcador de «visitado» no se distingue el segundo caso del tercero. En el grafo con los arcos 0 → 1, 0 → 2 y 2 → 1, el DFS llega a 1 desde 0, lo termina y después, desde 2, encuentra el arco hacia 1 ya visitado. Eso no es un ciclo: 1 está negro, no gris.

## Kahn o DFS

Los dos cuestan O(n + m). Kahn es iterativo y natural cuando hay que elegir entre las tareas disponibles o agruparlas por etapas. El DFS entrega el ciclo concreto cuando existe, y su postorden es la base del algoritmo de la próxima lección. En grafos grandes, recuerda que el DFS recursivo choca con el límite de recursión de Python; la versión con pila propia de «Recorrido en profundidad» entrega el mismo postorden.

```quiz
question: En un DFS revisas el arco u → v y v ya está negro. ¿Hay un ciclo?
options:
  - Sí, porque v ya se había visitado
  - No; v ya terminó, así que desde v no se llega a u, que sigue abierto
  - Depende de si v es menor que u
answer: 1
explain: Si desde v se llegara a u, el DFS habría visitado u mientras v estaba abierto, y v no podría haber terminado antes. Solo un arco hacia un nodo gris cierra un ciclo.
```
