---
title: Contar caminos
difficulty: media
minutes: 22
tags:
  - grafos
  - orden topológico
  - conteo
summary: Cuenta los caminos entre dos nodos de un DAG sin recorrerlos uno por uno, y mide el más corto y el más largo.
hints:
  - Los caminos que llegan a v son la suma de los que llegan a cada predecesor de v. Para que esos valores estén listos al calcular v, recorre los nodos en orden topológico.
  - text: Empieza con caminos[s] = 1 y todos los demás en 0. Con la misma pasada puedes llevar el largo mínimo y máximo de los caminos que llegan a cada nodo.
    after: 2
  - text: 'Los números de nodo no siguen el orden de las dependencias: calcula el orden topológico con Kahn antes de acumular.'
    after: 3
tests:
  - in: |-
      7 9
      0 1
      0 2
      1 3
      2 3
      1 4
      3 5
      4 5
      2 5
      6 0
      0 5
    out: |
      Caminos de 0 a 5: 4
      El más corto: 2 arcos
      El más largo: 3 arcos
  - in: |-
      7 9
      0 1
      0 2
      1 3
      2 3
      1 4
      3 5
      4 5
      2 5
      6 0
      5 0
    out: |
      Caminos de 5 a 0: 0
  - in: |-
      121 170
      7 119
      5 104
      83 15
      11 111
      99 39
      92 48
      100 47
      42 51
      103 27
      119 29
      66 57
      37 41
      112 15
      106 12
      96 99
      48 14
      9 97
      104 35
      1 95
      64 0
      50 60
      11 64
      86 76
      45 3
      77 72
      40 56
      28 35
      101 34
      34 83
      15 90
      116 21
      68 34
      31 2
      55 43
      70 44
      29 52
      6 99
      13 25
      91 109
      38 48
      97 85
      27 71
      47 79
      89 52
      47 40
      39 49
      52 53
      101 68
      2 75
      60 70
      26 50
      48 36
      50 70
      21 42
      46 85
      78 100
      67 50
      53 78
      73 5
      37 103
      101 32
      22 11
      99 10
      45 88
      69 119
      11 0
      32 34
      87 114
      118 13
      120 57
      34 112
      17 2
      71 63
      25 107
      59 51
      90 76
      98 13
      114 16
      113 97
      44 106
      72 67
      57 38
      3 88
      102 37
      106 91
      109 17
      72 26
      27 23
      10 49
      54 72
      93 114
      6 96
      2 58
      43 81
      70 84
      49 1
      0 80
      33 78
      12 109
      97 46
      95 7
      109 31
      108 45
      0 116
      95 69
      19 70
      58 118
      62 88
      85 120
      58 98
      105 18
      115 37
      88 115
      35 54
      4 107
      56 114
      74 6
      13 4
      2 20
      82 6
      73 30
      119 52
      18 55
      80 21
      21 59
      88 102
      110 43
      56 87
      51 108
      107 74
      94 47
      117 99
      111 0
      76 9
      15 86
      14 73
      18 110
      50 19
      114 105
      6 117
      43 22
      73 24
      76 113
      97 65
      81 11
      61 95
      56 93
      51 8
      84 106
      78 94
      75 58
      52 33
      65 85
      16 18
      23 63
      36 73
      57 92
      49 61
      24 5
      41 27
      45 62
      85 66
      20 58
      8 45
      5 28
      107 82
      30 5
      79 56
      119 89
      35 77
      101 63
    hidden: true
    out: |
      Caminos de 101 a 63: 63403380965376
      El más corto: 70 arcos
      El más largo: 80 arcos
  - in: |-
      10 12
      3 6
      8 3
      4 8
      7 6
      0 4
      8 7
      1 9
      0 5
      6 2
      2 9
      6 1
      5 8
      0 9
    hidden: true
    out: |
      Caminos de 0 a 9: 8
      El más corto: 6 arcos
      El más largo: 6 arcos
  - in: |-
      14 30
      1 2
      4 9
      12 0
      9 13
      5 8
      12 7
      10 7
      2 0
      1 11
      13 7
      6 7
      2 13
      1 7
      5 11
      5 0
      12 10
      1 10
      9 7
      10 8
      4 3
      5 2
      1 0
      4 8
      2 7
      4 5
      6 11
      8 0
      8 11
      9 8
      0 7
      1 7
    hidden: true
    out: |
      Caminos de 1 a 7: 7
      El más corto: 1 arco
      El más largo: 4 arcos
  - in: |-
      3 1
      0 1
      2 2
    hidden: true
    out: |
      Caminos de 2 a 2: 1
      El más corto: 0 arcos
      El más largo: 0 arcos
---

Después de los arcos de un DAG viene una línea con dos nodos, `s` y `t`. Muestra cuántos caminos distintos van de `s` a `t` y, si hay al menos uno, cuántos arcos tienen el más corto y el más largo (si es uno solo, `1 arco`). Con la entrada:

```
7 9
0 1
0 2
1 3
2 3
1 4
3 5
4 5
2 5
6 0
0 5
```

La salida es:

```output
Caminos de 0 a 5: 4
El más corto: 2 arcos
El más largo: 3 arcos
```

Una prueba oculta encadena 40 rombos, y la cantidad de caminos supera los 60 billones: no se pueden recorrer uno por uno. El camino de `s` a sí mismo, sin arcos, cuenta como un camino.

<!-- plantilla -->
```python
from collections import deque

n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
entrada = [0] * n
for _ in range(m):
    u, v = map(int, input().split())
s, t = map(int, input().split())
```

<!-- solucion -->
```python
from collections import deque

n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
entrada = [0] * n
for _ in range(m):
    u, v = map(int, input().split())
    sucesores[u].append(v)
    entrada[v] += 1
s, t = map(int, input().split())

cola = deque(u for u in range(n) if entrada[u] == 0)
orden = []
while cola:
    u = cola.popleft()
    orden.append(u)
    for v in sucesores[u]:
        entrada[v] -= 1
        if entrada[v] == 0:
            cola.append(v)

caminos = [0] * n
corto = [None] * n
largo = [None] * n
caminos[s], corto[s], largo[s] = 1, 0, 0
for u in orden:
    if caminos[u] == 0:
        continue
    for v in sucesores[u]:
        caminos[v] += caminos[u]
        corto[v] = corto[u] + 1 if corto[v] is None else min(corto[v], corto[u] + 1)
        largo[v] = largo[u] + 1 if largo[v] is None else max(largo[v], largo[u] + 1)

def arcos(k):
    return "1 arco" if k == 1 else f"{k} arcos"


print(f"Caminos de {s} a {t}: {caminos[t]}")
if caminos[t]:
    print("El más corto:", arcos(corto[t]))
    print("El más largo:", arcos(largo[t]))
```

<!-- explicacion -->
Contar caminos uno por uno cuesta tanto como caminos hay, y en un DAG pueden ser exponencialmente muchos: cada rombo duplica la cuenta. Acumulando en orden topológico, cada arco se usa una sola vez y todo cuesta O(n + m), aunque el resultado tenga catorce cifras.

Funciona porque, al procesar un nodo, ya se procesaron todos sus predecesores y su cuenta está completa. Es la primera aparición de una idea que se desarrolla en el próximo módulo: resolver un problema combinando las respuestas de subproblemas ya resueltos, en el orden correcto.

<!-- pasos -->
1. Busca un orden topológico. Así, cuando llegas a un nodo, ya pasaste por todos los que llevan a él.
2. Parte con un camino en s y cero en los demás.
3. En ese orden, cada nodo suma sus caminos a los de cada uno de sus sucesores.
4. Al mismo tiempo, guarda el largo del camino más corto y el del más largo hasta cada nodo.
5. Sáltate los nodos a los que no se llega desde s.
6. Muestra lo que quedó en t.

<!-- ojo -->
Si un camino tiene un solo arco, se escribe en singular.

<!-- pregunta -->
```quiz
question: Los arcos son 0 → 1, 0 → 2, 1 → 3, 2 → 3, 3 → 4 y 3 → 5. ¿Cuántos caminos van de 0 a 5?
options:
  - "1"
  - "2"
  - "4"
answer: 1
explain: Hay dos formas de llegar al 3, y desde ahí una sola de llegar al 5.
```
