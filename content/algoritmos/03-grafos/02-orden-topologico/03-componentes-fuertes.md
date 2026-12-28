---
title: Componentes fuertemente conexas
minutes: 16
---

En un grafo dirigido, poder ir de u a v no garantiza poder volver. Dos nodos están **fuertemente conectados** si hay un camino de u a v y otro de v a u. Esa relación agrupa los nodos en **componentes fuertemente conexas**: grupos en que todos llegan a todos.

En una ciudad con calles de un sentido, una componente es un sector donde se puede ir y volver entre cualquier par de esquinas sin salir de él. En una red de páginas, es un grupo en que, siguiendo enlaces, se llega de cualquier página a cualquier otra.

```pip
idea: Para saber si dos nodos van juntos, busca un camino de ida y otro de vuelta. No hace falta que pasen por los mismos nodos.
question: Los arcos son 0 → 1, 1 → 2, 2 → 0 y 2 → 3. ¿Cuántas componentes fuertemente conexas hay?
options:
  - "1"
  - "2"
  - "4"
answer: 1
explain: El 0, el 1 y el 2 forman un ciclo. Desde el 3 no se puede volver, así que va solo.
```

Si cada componente se reduce a un solo nodo, queda el **grafo reducido**, y ese grafo siempre es un DAG: si dos componentes se alcanzaran mutuamente, serían una sola.

## El algoritmo de Kosaraju

1. Hacer un DFS sobre todo el grafo y anotar el postorden.
2. Invertir todos los arcos.
3. Recorrer los nodos en postorden inverso, del último en terminar al primero. Desde cada nodo que siga sin componente, hacer un DFS en el grafo invertido: ese recorrido visita exactamente una componente.

```python run
def kosaraju(n, arcos):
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
        for v in pred[u]:          # arcos invertidos
            if comp[v] == -1:
                dfs2(v, c)
    total = 0
    for u in reversed(post):
        if comp[u] == -1:
            dfs2(u, total)
            total += 1
    return total, comp

arcos = [(0, 1), (1, 2), (2, 0), (2, 3), (3, 4), (4, 5), (5, 3), (6, 5), (6, 7), (7, 6)]
total, comp = kosaraju(8, arcos)
print("componentes:", total)
print("componente de cada nodo:", comp)
```

```output
componentes: 3
componente de cada nodo: [1, 1, 1, 2, 2, 2, 0, 0]
```

Las componentes son {6, 7}, {0, 1, 2} y {3, 4, 5}, numeradas en el orden en que Kosaraju las encuentra: el nodo 6 fue el último en terminar el primer DFS. En el grafo reducido hay dos arcos, de {6, 7} a {3, 4, 5} y de {0, 1, 2} a {3, 4, 5}. Fíjate en que la numeración es un orden topológico del grafo reducido: eso no es casualidad, como muestra la explicación que sigue.

```pip
idea: "Dar vuelta todos los arcos no cambia las componentes: la ida pasa a ser vuelta, y la vuelta, ida. Solo cambia hacia dónde se sale de cada una."
```

## Por qué funciona

La clave es una propiedad del primer DFS: si hay un arco desde la componente C hacia otra componente D, el último nodo en terminar de C termina después que todos los de D. O el recorrido entró a C primero y desde ahí alcanzó todo D antes de cerrar C, o entró a D primero y lo terminó entero sin poder llegar a C, porque desde D no se vuelve a C.

Por eso los arcos del grafo reducido van siempre de una componente que termina más tarde a una que termina antes, y el postorden inverso recorre las componentes en orden topológico. En particular, el nodo que termina último está en una componente a la que no llega ningún arco desde otra componente. En el grafo invertido, de esa componente no sale ningún arco hacia afuera, así que el DFS desde ese nodo queda atrapado en ella y la visita completa, sin salirse. Al seguir con el postorden inverso, el mismo argumento vale para las componentes que quedan.

## Cuánto cuesta

Dos recorridos y armar el grafo invertido: **O(n + m)**. Igual que antes, para grafos grandes los dos DFS deben usar una pila propia.

Las componentes sirven para simplificar un grafo antes de analizarlo: muchas preguntas sobre un grafo dirigido cualquiera se responden mirando su grafo reducido, que es un DAG, y en un DAG funcionan el orden topológico y todo lo que se apoya en él.

```quiz
question: ¿Por qué el grafo reducido de un grafo dirigido nunca tiene ciclos?
options:
  - Porque Kosaraju borra los arcos que forman ciclos
  - Porque si hubiera un ciclo entre componentes, sus nodos se alcanzarían todos entre sí y formarían una sola componente
  - Porque cada componente tiene un solo nodo
answer: 1
explain: Un ciclo en el grafo reducido permitiría ir de cualquier componente del ciclo a cualquier otra y volver. Entonces todos esos nodos estarían fuertemente conectados, contradiciendo que fueran componentes distintas.
```
