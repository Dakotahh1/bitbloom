---
title: Grados y vecinos
difficulty: facil
minutes: 12
tags:
  - grafos
  - listas de adyacencia
summary: Arma las listas de adyacencia de un grafo y comprueba que la suma de los grados es el doble de los arcos.
hints:
  - Arma una lista vacía por nodo. Cada arco `u v` agrega v a la lista de u y u a la de v.
  - text: El grado de un nodo es el largo de su lista. Para el grado máximo, calcula primero el máximo y después recorre los nodos buscando los que lo alcanzan.
    after: 2
tests:
  - in: |-
      6 7
      0 1
      0 2
      1 2
      2 3
      3 4
      2 4
      1 4
    out: |
      0: grado 2, vecinos 1 2
      1: grado 3, vecinos 0 2 4
      2: grado 4, vecinos 0 1 3 4
      3: grado 2, vecinos 2 4
      4: grado 3, vecinos 1 2 3
      5: grado 0, sin vecinos
      Suma de grados: 14 = 2 · 7
      Grado máximo: 4, en el nodo 2
  - in: |-
      5 5
      0 1
      1 2
      2 3
      3 4
      4 0
    out: |
      0: grado 2, vecinos 1 4
      1: grado 2, vecinos 0 2
      2: grado 2, vecinos 1 3
      3: grado 2, vecinos 2 4
      4: grado 2, vecinos 0 3
      Suma de grados: 10 = 2 · 5
      Grado máximo: 2, en los nodos 0 1 2 3 4
  - in: |-
      7 6
      3 0
      3 1
      3 2
      3 4
      3 5
      3 6
    hidden: true
    out: |
      0: grado 1, vecinos 3
      1: grado 1, vecinos 3
      2: grado 1, vecinos 3
      3: grado 6, vecinos 0 1 2 4 5 6
      4: grado 1, vecinos 3
      5: grado 1, vecinos 3
      6: grado 1, vecinos 3
      Suma de grados: 12 = 2 · 6
      Grado máximo: 6, en el nodo 3
  - in: 3 0
    hidden: true
    out: |
      0: grado 0, sin vecinos
      1: grado 0, sin vecinos
      2: grado 0, sin vecinos
      Suma de grados: 0 = 2 · 0
      Grado máximo: 0, en los nodos 0 1 2
  - in: |-
      9 14
      2 1
      4 1
      7 6
      3 1
      7 0
      4 3
      1 5
      0 8
      0 6
      3 6
      3 7
      7 8
      3 5
      7 4
    hidden: true
    out: |
      0: grado 3, vecinos 6 7 8
      1: grado 4, vecinos 2 3 4 5
      2: grado 1, vecinos 1
      3: grado 5, vecinos 1 4 5 6 7
      4: grado 3, vecinos 1 3 7
      5: grado 2, vecinos 1 3
      6: grado 3, vecinos 0 3 7
      7: grado 5, vecinos 0 3 4 6 8
      8: grado 2, vecinos 0 7
      Suma de grados: 28 = 2 · 14
      Grado máximo: 5, en los nodos 3 7
  - in: 1 0
    hidden: true
    out: |
      0: grado 0, sin vecinos
      Suma de grados: 0 = 2 · 0
      Grado máximo: 0, en el nodo 0
---

Un grafo no dirigido llega así: una línea con `n` y `m`, y después `m` líneas con los arcos `u v`, con los nodos numerados de 0 a n − 1. No hay arcos repetidos ni arcos de un nodo a sí mismo.

Para cada nodo, muestra su grado y sus vecinos en orden creciente. Después muestra la suma de los grados, comprobando que es el doble de `m`, y el grado máximo con el nodo que lo alcanza; si son varios, la línea termina como `en los nodos 1 4`. Con la entrada:

```
6 7
0 1
0 2
1 2
2 3
3 4
2 4
1 4
```

La salida es:

```output
0: grado 2, vecinos 1 2
1: grado 3, vecinos 0 2 4
2: grado 4, vecinos 0 1 3 4
3: grado 2, vecinos 2 4
4: grado 3, vecinos 1 2 3
5: grado 0, sin vecinos
Suma de grados: 14 = 2 · 7
Grado máximo: 4, en el nodo 2
```

<!-- plantilla -->
```python
n, m = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    ady[u].append(v)
    ady[v].append(u)

for u in range(n):
    if ady[u]:
        print(f"{u}: grado {len(ady[u])}, vecinos", *sorted(ady[u]))
    else:
        print(f"{u}: grado 0, sin vecinos")

suma = sum(len(vecinos) for vecinos in ady)
print(f"Suma de grados: {suma} = 2 · {m}")

maximo = max(len(vecinos) for vecinos in ady)
nodos = [u for u in range(n) if len(ady[u]) == maximo]
if len(nodos) == 1:
    print(f"Grado máximo: {maximo}, en el nodo {nodos[0]}")
else:
    print(f"Grado máximo: {maximo}, en los nodos", *nodos)
```

<!-- explicacion -->
Cada arco se guarda dos veces, una en la lista de cada extremo, y por eso la suma de los largos de las listas es exactamente 2m. Esa misma cuenta dice cuánto cuesta recorrer el grafo completo: n listas con 2m vecinos en total, O(n + m).

Armar las listas cuesta O(n + m). Ordenar la lista de cada nodo para mostrarla agrega O(g log g) por un nodo de grado g, que en total no pasa de O(m log n).

<!-- pasos -->
1. Guarda cada arco en las listas de sus dos extremos.
2. El grado de un nodo es el tamaño de su lista.
3. Muestra sus vecinos ordenados, o avisa que no tiene.
4. Suma todos los grados y busca el máximo.
5. Junta los nodos que alcanzan ese máximo, y elige la frase según sean uno o varios.

<!-- ojo -->
Un nodo puede no aparecer en ningún arco, y también se muestra.

<!-- pregunta -->
```quiz
question: Hay 4 nodos y los arcos 0-1, 1-2 y 1-3. ¿Qué dice la última línea?
options:
  - "Grado máximo: 3, en el nodo 1"
  - "Grado máximo: 3, en los nodos 1"
  - "Grado máximo: 1, en los nodos 0 2 3"
answer: 0
explain: El 1 toca los tres arcos, y es el único con ese grado.
```
