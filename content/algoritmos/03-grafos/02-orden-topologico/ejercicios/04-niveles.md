---
title: ¿Cuántos semestres?
difficulty: media
minutes: 18
tags:
  - grafos
  - orden topológico
  - caminos más largos
summary: Agrupa los ramos por semestre, tomando cada uno apenas se aprueban sus prerrequisitos.
hints:
  - 'Trabaja por capas: el primer semestre tiene los ramos sin prerrequisitos. Al «aprobarlos», descuenta el grado de entrada de sus sucesores.'
  - text: Los ramos que llegan a grado de entrada 0 mientras procesas un semestre van al siguiente, no al actual.
    after: 2
  - text: Si al terminar quedan ramos sin semestre, hay un ciclo.
    after: 3
tests:
  - in: |-
      8 8
      0 3
      1 3
      1 4
      3 5
      4 5
      2 6
      5 7
      6 7
    out: |
      Semestre 1: 0 1 2
      Semestre 2: 3 4 6
      Semestre 3: 5
      Semestre 4: 7
      Total: 4 semestres
  - in: |-
      3 3
      0 1
      1 2
      2 0
    out: |
      Imposible
  - in: |-
      12 12
      2 4
      0 1
      11 1
      10 2
      5 7
      3 0
      3 10
      8 11
      4 5
      1 5
      6 11
      5 9
    hidden: true
    out: |
      Semestre 1: 3 6 8
      Semestre 2: 0 10 11
      Semestre 3: 1 2
      Semestre 4: 4
      Semestre 5: 5
      Semestre 6: 7 9
      Total: 6 semestres
  - in: |-
      15 25
      8 9
      5 10
      0 3
      8 0
      6 2
      13 1
      5 14
      12 13
      5 6
      9 14
      7 11
      3 4
      0 11
      0 10
      7 12
      7 3
      9 2
      0 4
      13 2
      9 1
      7 6
      9 10
      9 4
      5 7
      9 0
    hidden: true
    out: |
      Semestre 1: 5 8
      Semestre 2: 7 9
      Semestre 3: 0 6 12 14
      Semestre 4: 3 10 11 13
      Semestre 5: 1 2 4
      Total: 5 semestres
  - in: 4 0
    hidden: true
    out: |
      Semestre 1: 0 1 2 3
      Total: 1 semestres
---

Cada nodo es un ramo y cada arco `u v` dice que `u` es prerrequisito de `v`. No hay límite de ramos por semestre, y cada ramo se toma en el primer semestre posible: apenas se aprobaron todos sus prerrequisitos.

Muestra los ramos de cada semestre, en orden creciente, y el total de semestres. Si los prerrequisitos forman un ciclo, muestra `Imposible`. Con la entrada:

```
8 8
0 3
1 3
1 4
3 5
4 5
2 6
5 7
6 7
```

La salida es:

```output
Semestre 1: 0 1 2
Semestre 2: 3 4 6
Semestre 3: 5
Semestre 4: 7
Total: 4 semestres
```

<!-- plantilla -->
```python
n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
entrada = [0] * n
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
sucesores = [[] for _ in range(n)]
entrada = [0] * n
for _ in range(m):
    u, v = map(int, input().split())
    sucesores[u].append(v)
    entrada[v] += 1

semestres = []
actual = [u for u in range(n) if entrada[u] == 0]
tomados = 0
while actual:
    semestres.append(sorted(actual))
    tomados += len(actual)
    siguiente = []
    for u in actual:
        for v in sucesores[u]:
            entrada[v] -= 1
            if entrada[v] == 0:
                siguiente.append(v)
    actual = siguiente

if tomados < n:
    print("Imposible")
else:
    for i, ramos in enumerate(semestres, 1):
        print(f"Semestre {i}:", *ramos)
    print("Total:", len(semestres), "semestres")
```

<!-- explicacion -->
El semestre de un ramo es uno más que el semestre más tardío entre sus prerrequisitos, así que la cantidad total de semestres es la cantidad de nodos del camino más largo del grafo. En un DAG, el camino más largo se calcula en O(n + m) siguiendo un orden topológico, aunque en un grafo cualquiera es un problema difícil.

Procesar por capas es Kahn con un detalle: los nodos que se liberan mientras se procesa una capa forman la siguiente.

<!-- pasos -->
1. Cuenta los prerrequisitos que le faltan a cada ramo.
2. El primer semestre son los que no necesitan ninguno.
3. Al terminar un semestre, descuenta uno a cada ramo que abren los que tomaste.
4. Los que quedan en cero forman el semestre siguiente.
5. Repite hasta que no haya más. Si quedaron ramos sin tomar, es imposible.

<!-- ojo -->
Dentro de cada semestre, los ramos van en orden creciente.

<!-- pregunta -->
```quiz
question: Los arcos son 0 → 1, 1 → 2 y 0 → 2. ¿En qué semestre se toma el 2?
options:
  - En el 2
  - En el 3
answer: 1
explain: Espera al 0 y también al 1, que recién se toma en el segundo semestre.
```
