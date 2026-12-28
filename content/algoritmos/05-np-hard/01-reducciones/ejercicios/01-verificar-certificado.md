---
title: Verificar un ciclo hamiltoniano
difficulty: facil
minutes: 14
tags:
  - NP
  - certificados
  - ciclo hamiltoniano
summary: Comprueba en tiempo lineal si una propuesta es un ciclo que pasa una vez por cada nodo.
hints:
  - Guarda los arcos en un conjunto de pares ordenados, `(min(u, v), max(u, v))`, para preguntar en O(1) si dos nodos están unidos.
  - text: Primero busca repetidos recorriendo la propuesta con un conjunto de nodos vistos. Después revisa cada par de nodos consecutivos, incluido el último con el primero.
    after: 2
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
      4
      0 1 2 3 4 5
      0 3 2 1 4 5
      0 2 1 4 3 2
      0 2 1 4 3 5
    out: |
      Propuesta 1: es un ciclo hamiltoniano
      Propuesta 2: es un ciclo hamiltoniano
      Propuesta 3: repite el nodo 2
      Propuesta 4: no existe el arco 0-2
  - in: |-
      3 2
      0 1
      1 2
      1
      0 1 2
    out: |
      Propuesta 1: no existe el arco 2-0
  - in: |-
      12 22
      5 6
      2 6
      2 11
      3 4
      0 10
      3 8
      8 10
      0 2
      7 11
      3 5
      0 7
      3 10
      1 6
      0 6
      6 8
      5 11
      0 4
      3 9
      9 11
      1 7
      2 5
      8 9
      4
      4 3 10 8 9 11 5 2 6 1 7 0
      10 11 4 5 7 9 3 8 1 0 6 2
      0 7 1 6 2 5 11 9 8 10 3 4
      4 3 10 8 9 11 5 2 6 1 7 4
    hidden: true
    out: |
      Propuesta 1: es un ciclo hamiltoniano
      Propuesta 2: no existe el arco 10-11
      Propuesta 3: es un ciclo hamiltoniano
      Propuesta 4: repite el nodo 4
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
      2
      0 1 2 3 4 9 7 5 8 6
      0 5 7 2 1 6 9 4 3 8
    hidden: true
    out: |
      Propuesta 1: no existe el arco 6-0
      Propuesta 2: no existe el arco 8-0
---

Un **ciclo hamiltoniano** recorre todos los nodos de un grafo exactamente una vez y vuelve al inicio. Encontrar uno es difícil, pero verificar una propuesta es fácil: esa es la idea de un certificado.

Después de los arcos de un grafo no dirigido viene la cantidad de propuestas y una línea por propuesta, con `n` nodos. Para cada una, di si es un ciclo hamiltoniano. Si no lo es, muestra el primer nodo que aparece repetido o, si no hay repetidos, el primer par de nodos consecutivos que no está unido, contando el último con el primero. Con la entrada:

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
4
0 1 2 3 4 5
0 3 2 1 4 5
0 2 1 4 3 2
0 2 1 4 3 5
```

La salida es:

```output
Propuesta 1: es un ciclo hamiltoniano
Propuesta 2: es un ciclo hamiltoniano
Propuesta 3: repite el nodo 2
Propuesta 4: no existe el arco 0-2
```

<!-- plantilla -->
```python
n, m = map(int, input().split())
arcos = set()
for _ in range(m):
    u, v = map(int, input().split())
q = int(input())
for i in range(1, q + 1):
    propuesta = list(map(int, input().split()))
```

<!-- solucion -->
```python
n, m = map(int, input().split())
arcos = set()
for _ in range(m):
    u, v = map(int, input().split())
    arcos.add((min(u, v), max(u, v)))

q = int(input())
for i in range(1, q + 1):
    propuesta = list(map(int, input().split()))
    vistos, repetido = set(), None
    for x in propuesta:
        if x in vistos:
            repetido = x
            break
        vistos.add(x)
    if repetido is not None:
        print(f"Propuesta {i}: repite el nodo {repetido}")
        continue
    falla = None
    for k in range(n):
        u, v = propuesta[k], propuesta[(k + 1) % n]
        if (min(u, v), max(u, v)) not in arcos:
            falla = (u, v)
            break
    if falla is None:
        print(f"Propuesta {i}: es un ciclo hamiltoniano")
    else:
        print(f"Propuesta {i}: no existe el arco {falla[0]}-{falla[1]}")
```

<!-- explicacion -->
Verificar cuesta O(n + m): armar el conjunto de arcos, una pasada para los repetidos y n consultas en O(1). Si la propuesta tiene n nodos sin repetir, pasa por todos; si además cada par consecutivo está unido, es un ciclo hamiltoniano.

En cambio, para encontrar uno no se conoce nada esencialmente mejor que probar órdenes, y hay hasta (n − 1)!/2. Esa asimetría entre verificar y encontrar es exactamente lo que define a la clase NP.

<!-- pasos -->
1. Guarda los arcos en un conjunto, de forma que 0-1 y 1-0 sean lo mismo.
2. En cada propuesta, recorre los nodos de izquierda a derecha y busca el primero que ya apareció.
3. Si no hay repetidos, revisa cada par de nodos seguidos, y al final el último con el primero.
4. El primer par sin arco es la falla.
5. Si nada falla, es un ciclo hamiltoniano.

<!-- ojo -->
El par se muestra en el orden de la propuesta, aunque el arco venga escrito al revés en la entrada.
