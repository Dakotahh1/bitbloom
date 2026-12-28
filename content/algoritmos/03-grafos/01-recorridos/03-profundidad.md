---
title: Recorrido en profundidad
minutes: 16
---

El **recorrido en profundidad**, DFS por *depth-first search*, avanza lo más lejos posible por un camino y, cuando ya no puede seguir, retrocede hasta el último nodo que todavía tiene vecinos sin visitar. Es la forma de explorar un laberinto siguiendo siempre un pasillo hasta el fondo antes de volver.

Su versión recursiva es muy corta:

```python run
def dfs(ady, u, visitado, pre, post):
    visitado[u] = True
    pre.append(u)                 # preorden: al llegar
    for v in ady[u]:
        if not visitado[v]:
            dfs(ady, v, visitado, pre, post)
    post.append(u)                # postorden: al terminar con todo lo que cuelga de u

ady = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2, 5], [3, 4], []]
visitado = [False] * len(ady)
pre, post = [], []
dfs(ady, 0, visitado, pre, post)
print("preorden: ", pre)
print("postorden:", post)
```

```output
preorden:  [0, 1, 3, 2, 4, 5]
postorden: [5, 4, 2, 3, 1, 0]
```

El **preorden** lista los nodos en el orden en que se descubren; el **postorden**, en el orden en que se terminan, cuando ya se exploró todo lo que se alcanza desde ellos. El postorden parece un detalle, pero es la base del orden topológico del próximo tema.

```pip
idea: Preorden es cuándo llegas, y postorden, cuándo te vas. Un nodo se va después de todo lo que se exploró desde él.
question: Haces un DFS desde s. ¿Qué lugar ocupa s en el postorden?
options:
  - El primero
  - El último
  - Depende del grafo
answer: 1
explain: Se termina con s cuando ya se terminó con todos los demás.
```

## El límite de recursión

Python detiene un programa que anida más de unas mil llamadas recursivas. En un grafo con un camino de cien mil nodos, el DFS recursivo se cae con `RecursionError`. La solución es manejar la pila a mano: cada elemento guarda un nodo y el punto de su lista de vecinos por el que va el recorrido.

```python run
def dfs_iterativo(ady, s, visitado, pre, post):
    visitado[s] = True
    pre.append(s)
    pila = [(s, iter(ady[s]))]
    while pila:
        u, vecinos = pila[-1]
        for v in vecinos:             # sigue desde donde quedó la lista de u
            if not visitado[v]:
                visitado[v] = True
                pre.append(v)
                pila.append((v, iter(ady[v])))
                break
        else:                         # la lista de u se agotó
            pila.pop()
            post.append(u)

ady = [[1, 2], [0, 3], [0, 3, 4], [1, 2, 5], [2, 5], [3, 4], []]
visitado = [False] * len(ady)
pre, post = [], []
dfs_iterativo(ady, 0, visitado, pre, post)
print("preorden: ", pre)
print("postorden:", post)
```

```output
preorden:  [0, 1, 3, 2, 4, 5]
postorden: [5, 4, 2, 3, 1, 0]
```

Entrega exactamente los mismos órdenes que la versión recursiva. `iter(ady[u])` recuerda en qué vecino iba, y el `else` del `for` se ejecuta solo cuando el ciclo termina sin `break`, es decir, cuando u ya no tiene vecinos nuevos.

## Componentes conexas

Un recorrido desde s visita exactamente los nodos a los que se puede llegar desde s: su **componente conexa**. Para encontrar todas las componentes basta repetir el recorrido desde cada nodo que siga sin visitar. Aquí el orden de visita no importa, así que sirve una pila simple que marca los nodos al agregarlos:

```python run
def componentes(ady):
    visitado = [False] * len(ady)
    grupos = []
    for s in range(len(ady)):
        if visitado[s]:
            continue
        visitado[s] = True
        pila, grupo = [s], []
        while pila:
            u = pila.pop()
            grupo.append(u)
            for v in ady[u]:
                if not visitado[v]:
                    visitado[v] = True
                    pila.append(v)
        grupos.append(sorted(grupo))
    return grupos

ady = [[1], [0], [3, 4], [2], [2], []]
print(componentes(ady))
```

```output
[[0, 1], [2, 3, 4], [5]]
```

Aunque se hacen varios recorridos, cada nodo se visita una sola vez en total y cada lista se revisa una sola vez: encontrar todas las componentes cuesta O(n + m).

```pip
idea: Partir un recorrido desde cada nodo no siempre es n veces más caro. Si las marcas se conservan, el trabajo se reparte.
```

## Anchura o profundidad

| Necesitas | Usa |
| --- | --- |
| Distancias en cantidad de arcos, caminos más cortos sin pesos | BFS |
| Preorden o postorden, ciclos, orden topológico | DFS |
| Saber qué nodos se alcanzan, o las componentes | Cualquiera |

Los dos cuestan O(n + m) con listas de adyacencia.

```quiz
question: Un DFS recursivo funciona en tus pruebas, pero se cae con un grafo que es un camino de 50 000 nodos. ¿Por qué?
options:
  - Porque el DFS es O(n²)
  - Porque Python limita la recursión a unas mil llamadas anidadas, y un camino largo la supera; hay que usar una pila propia
  - Porque el grafo tiene ciclos
answer: 1
explain: En un camino, cada llamada recursiva queda esperando a la siguiente, así que se anidan 50 000 llamadas. La versión con pila propia hace el mismo recorrido sin ese límite.
```
