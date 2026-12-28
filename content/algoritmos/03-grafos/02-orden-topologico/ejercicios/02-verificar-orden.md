---
title: ¿Es un orden válido?
difficulty: facil
minutes: 12
tags:
  - grafos
  - orden topológico
summary: Revisa si varias propuestas de orden respetan todos los arcos de un grafo dirigido.
hints:
  - 'Para cada propuesta, arma una lista `pos` con la posición de cada nodo: `pos[x]` es el lugar donde aparece x.'
  - text: Una propuesta es válida si `pos[u] < pos[v]` para todos los arcos. Revisa los arcos en el orden de la entrada y detente en el primero que falle.
    after: 2
tests:
  - in: |-
      6 6
      0 2
      1 2
      2 3
      1 4
      4 3
      3 5
      3
      1 4 0 2 3 5
      0 1 2 3 4 5
      1 0 4 2 3 5
    out: |
      Propuesta 1: válida
      Propuesta 2: el arco 4 -> 3 queda al revés
      Propuesta 3: válida
  - in: |-
      3 2
      2 1
      1 0
      2
      2 1 0
      0 1 2
    out: |
      Propuesta 1: válida
      Propuesta 2: el arco 2 -> 1 queda al revés
  - in: |-
      14 26
      12 9
      6 10
      13 5
      13 9
      7 5
      5 9
      12 5
      8 11
      10 13
      11 2
      6 0
      7 13
      3 11
      4 1
      8 10
      11 9
      7 1
      11 6
      3 13
      7 4
      11 12
      7 0
      3 9
      7 2
      8 4
      11 7
      3
      3 8 11 6 7 0 2 4 10 12 1 13 5 9
      4 10 12 11 8 6 5 1 13 7 9 0 3 2
      3 8 11 12 6 10 7 4 13 2 1 5 9 0
    hidden: true
    out: |
      Propuesta 1: válida
      Propuesta 2: el arco 6 -> 10 queda al revés
      Propuesta 3: válida
  - in: |-
      4 0
      1
      3 1 2 0
    hidden: true
    out: |
      Propuesta 1: válida
---

Después de los arcos de un grafo dirigido viene la cantidad de propuestas y una línea por propuesta, con los `n` nodos en algún orden. Una propuesta es un **orden topológico** si cada arco `u v` tiene a `u` antes que a `v`.

Para cada propuesta, di si es válida o muestra el primer arco de la entrada que queda al revés. Con la entrada:

```
6 6
0 2
1 2
2 3
1 4
4 3
3 5
3
1 4 0 2 3 5
0 1 2 3 4 5
1 0 4 2 3 5
```

La salida es:

```output
Propuesta 1: válida
Propuesta 2: el arco 4 -> 3 queda al revés
Propuesta 3: válida
```

<!-- plantilla -->
```python
n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
q = int(input())
for i in range(1, q + 1):
    propuesta = list(map(int, input().split()))
```

<!-- solucion -->
```python
n, m = map(int, input().split())
arcos = [tuple(map(int, input().split())) for _ in range(m)]
q = int(input())
for i in range(1, q + 1):
    propuesta = list(map(int, input().split()))
    pos = [0] * n
    for lugar, x in enumerate(propuesta):
        pos[x] = lugar
    malo = None
    for u, v in arcos:
        if pos[u] > pos[v]:
            malo = (u, v)
            break
    if malo is None:
        print(f"Propuesta {i}: válida")
    else:
        print(f"Propuesta {i}: el arco {malo[0]} -> {malo[1]} queda al revés")
```

<!-- explicacion -->
Verificar es mucho más fácil que encontrar: con la posición de cada nodo a mano, cada arco se revisa en O(1), y cada propuesta cuesta O(n + m). Buscar `propuesta.index(u)` para cada arco funcionaría, pero costaría O(n) por arco.

Un mismo grafo puede tener muchos órdenes válidos, como muestra la primera prueba. Esta idea de revisar rápido una respuesta propuesta vuelve en el último módulo: es la que define la clase NP.

<!-- pasos -->
1. Para cada propuesta, anota en qué lugar quedó cada nodo.
2. Recorre los arcos en el orden de la entrada.
3. Si el primer nodo del arco quedó después que el segundo, está al revés: muéstralo y no sigas buscando.
4. Si ninguno está al revés, la propuesta es válida.

<!-- ojo -->
El arco que se muestra es el primero de la entrada, no el primero que notas al leer la propuesta.
