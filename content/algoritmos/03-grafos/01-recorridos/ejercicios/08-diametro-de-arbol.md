---
title: El diámetro de un árbol
difficulty: dificil
minutes: 30
tags:
  - grafos
  - árboles
  - BFS
summary: Encuentra el camino más largo de un árbol enorme con dos recorridos en anchura, y su centro.
hints:
  - Arma las listas de adyacencia uniendo cada nodo i ≥ 1 con padre[i]. Escribe una función que haga BFS desde un nodo y devuelva las distancias y los padres del recorrido.
  - text: 'El nodo más lejano desde cualquier nodo es siempre un extremo de algún camino más largo. Con eso bastan dos BFS: uno desde 0 para encontrar u, y otro desde u para encontrar v.'
    after: 2
  - text: 'Para el centro, arma el camino de u a v con los padres del segundo BFS: si tiene d arcos, el centro está en la posición d // 2, y si d es impar también en la siguiente.'
    after: 3
tests:
  - in: 12 5 3
    out: |
      Padres: 0 0 2 2 3 3 4 7 6 9 10
      Diámetro: 8
      Extremos: 11 8
      Centro: 3
  - in: 15 8 15
    out: |
      Padres: 0 1 2 0 0 0 6 4 7 6 5 8 5 4
      Diámetro: 6
      Extremos: 3 9
      Centro: 0
  - in: 100000 7 100000
    hidden: true
    out: |
      Diámetro: 49
      Extremos: 89383 87652
      Centro: 0 6
  - in: 100000 9 3
    hidden: true
    out: |
      Diámetro: 49992
      Extremos: 99998 11
      Centro: 50148
  - in: 1 1 1
    hidden: true
    out: |
      Diámetro: 0
      Extremos: 0 0
      Centro: 0
  - in: 2 3 5
    hidden: true
    out: |
      Padres: 0
      Diámetro: 1
      Extremos: 1 0
      Centro: 0 1
  - in: 60000 4 40
    hidden: true
    out: |
      Diámetro: 3027
      Extremos: 59996 1027
      Centro: 29705 29722
---

Un **árbol** es un grafo conexo sin ciclos: entre dos nodos hay exactamente un camino. Su **diámetro** es la cantidad de arcos del camino más largo, y su **centro** es el nodo, o los dos nodos vecinos, que quedan al medio de ese camino. Aunque haya varios caminos de largo máximo, todos comparten el mismo centro.

La entrada trae `n`, una semilla y un número `k`, y la plantilla genera un árbol de `n` nodos: cada nodo `i ≥ 1` cuelga de un nodo anterior, `padre[i]`, que está a lo más `k` posiciones antes. Si `n` está entre 2 y 15, la plantilla muestra los padres de los nodos 1 en adelante.

Muestra el diámetro, sus extremos y el centro, con estas reglas:

- el primer extremo u es el nodo más lejano a 0, y el segundo, v, el más lejano a u; si hay empate, el de menor número;
- el centro va con sus nodos en orden creciente.

Con la entrada `12 5 3`:

```output
Padres: 0 0 2 2 3 3 4 7 6 9 10
Diámetro: 8
Extremos: 11 8
Centro: 3
```

Las pruebas grandes tienen 100 000 nodos. Con `k` pequeño el árbol es largo y delgado, y su diámetro supera los 30 000 arcos: revisar los caminos desde cada nodo no termina, y la recursión tampoco sirve.

<!-- plantilla -->
```python
from collections import deque

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, semilla, k = map(int, input().split())
datos = generar(n - 1, semilla, 1000000000)
padre = [-1] + [i - 1 - datos[i - 1] % min(i, k) for i in range(1, n)]
if 2 <= n <= 15:
    print("Padres:", *padre[1:])
```

<!-- solucion -->
```python
from collections import deque

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, semilla, k = map(int, input().split())
datos = generar(n - 1, semilla, 1000000000)
padre = [-1] + [i - 1 - datos[i - 1] % min(i, k) for i in range(1, n)]
if 2 <= n <= 15:
    print("Padres:", *padre[1:])

ady = [[] for _ in range(n)]
for i in range(1, n):
    ady[i].append(padre[i])
    ady[padre[i]].append(i)


def bfs(s):
    dist = [-1] * n
    previo = [-1] * n
    dist[s] = 0
    cola = deque([s])
    while cola:
        u = cola.popleft()
        for v in ady[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                previo[v] = u
                cola.append(v)
    return dist, previo


dist0, _ = bfs(0)
u = dist0.index(max(dist0))
dist_u, previo = bfs(u)
d = max(dist_u)
v = dist_u.index(d)

camino = [v]
while camino[-1] != u:
    camino.append(previo[camino[-1]])

print("Diámetro:", d)
print("Extremos:", u, v)
if d % 2 == 0:
    print("Centro:", camino[d // 2])
else:
    print("Centro:", *sorted([camino[d // 2], camino[d // 2 + 1]]))
```

<!-- explicacion -->
La clave es un hecho sobre árboles: desde cualquier nodo, el nodo más lejano es extremo de algún camino de largo máximo. Si no lo fuera, combinando el camino hasta él con un camino más largo se obtendría uno todavía más largo, lo que es imposible. Entonces, un BFS desde 0 encuentra un extremo u, y un BFS desde u encuentra el otro: dos recorridos, O(n) en total.

La alternativa directa, un BFS desde cada nodo, cuesta O(n²): con 100 000 nodos son 10 000 millones de pasos. Y como el árbol largo tiene caminos de decenas de miles de nodos, un DFS recursivo superaría el límite de recursión; BFS no tiene ese problema. El centro sale gratis del camino de u a v, y no depende de cuál camino más largo se elija.

<!-- pasos -->
1. Arma las listas de vecinos con los padres que genera la plantilla.
2. Haz un recorrido en anchura desde el 0 y quédate con el más lejano. Ese es el primer extremo.
3. Haz otro desde ese extremo. El más lejano es el segundo, y su distancia es el diámetro.
4. Con los padres del segundo recorrido, arma el camino entre los dos.
5. El centro es el nodo del medio, o los dos del medio si el diámetro es impar.

<!-- ojo -->
El diámetro cuenta arcos, no nodos.

<!-- pregunta -->
```quiz
question: El 1 y el 2 cuelgan del 0, el 3 cuelga del 1 y el 4 cuelga del 3. ¿Cuál es el diámetro?
options:
  - "3"
  - "4"
  - "5"
answer: 1
explain: El camino más largo es 2 0 1 3 4, que pasa por 4 arcos.
```
