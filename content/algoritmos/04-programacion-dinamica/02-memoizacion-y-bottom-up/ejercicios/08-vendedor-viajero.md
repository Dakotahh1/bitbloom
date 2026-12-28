---
title: El vendedor viajero
difficulty: dificil
minutes: 35
tags:
  - programación dinámica
  - vendedor viajero
  - subconjuntos
summary: Encuentra el recorrido más corto que visita todas las ciudades y vuelve al inicio, con programación dinámica sobre subconjuntos.
hints:
  - 'Representa cada conjunto de ciudades visitadas como un número: la ciudad k está en el conjunto S si el bit k vale 1, es decir, si `S >> k & 1`.'
  - text: 'dp[S][j] es el largo del camino más corto que parte en 0, visita exactamente las ciudades de S y termina en j. Para calcularlo, prueba cada ciudad k de S, distinta de j, como la anterior: dp[S][j] = mín dp[S sin j][k] + d(k, j).'
    after: 2
  - text: 'Recorre los conjuntos en orden numérico creciente: S sin j es menor que S, así que ya está calculado.'
    after: 3
tests:
  - in: |-
      5
      0 0
      4 0
      4 3
      0 3
      2 5
    out: |
      Largo mínimo: 18
      Recorrido: 0 3 4 2 1 0
  - in: |-
      3
      0 0
      10 0
      5 1
    out: |
      Largo mínimo: 22
      Recorrido: 0 2 1 0
  - in: |-
      12
      25 12
      21 11
      40 0
      33 49
      44 0
      21 43
      29 8
      14 7
      44 8
      38 11
      28 26
      20 42
    hidden: true
    out: |
      Largo mínimo: 176
      Recorrido: 0 10 11 5 3 9 8 4 2 6 7 1 0
  - in: |-
      10
      55 17
      39 20
      15 59
      43 7
      19 31
      56 25
      28 22
      1 30
      82 67
      58 100
    hidden: true
    out: |
      Largo mínimo: 350
      Recorrido: 0 5 9 8 2 7 4 6 1 3 0
  - in: |-
      4
      0 0
      1 1
      2 2
      3 3
    hidden: true
    out: |
      Largo mínimo: 12
      Recorrido: 0 3 2 1 0
---

Un vendedor parte en la ciudad 0, visita cada una de las demás exactamente una vez y vuelve a la ciudad 0. Las ciudades tienen coordenadas enteras y la distancia entre dos es la de Manhattan, |x₁ − x₂| + |y₁ − y₂|. La entrada trae la cantidad de ciudades, entre 3 y 12, y sus coordenadas.

Muestra el largo del recorrido más corto y el recorrido. Para que sea uno solo, reconstrúyelo desde el final: la última ciudad antes de volver a 0 es la de menor número entre las que logran el largo mínimo, y hacia atrás, cada ciudad anterior es la de menor número que logra el mínimo del tramo que queda. Con la entrada:

```
5
0 0
4 0
4 3
0 3
2 5
```

La salida es:

```output
Largo mínimo: 18
Recorrido: 0 3 4 2 1 0
```

Con 12 ciudades hay casi 20 millones de recorridos distintos; la PD tiene unos 50 000 estados.

<!-- plantilla -->
```python
n = int(input())
ciudades = [tuple(map(int, input().split())) for _ in range(n)]


def d(a, b):
    return abs(ciudades[a][0] - ciudades[b][0]) + abs(ciudades[a][1] - ciudades[b][1])
```

<!-- solucion -->
```python
n = int(input())
ciudades = [tuple(map(int, input().split())) for _ in range(n)]


def d(a, b):
    return abs(ciudades[a][0] - ciudades[b][0]) + abs(ciudades[a][1] - ciudades[b][1])


INF = float("inf")
TODAS = (1 << n) - 1
dp = [[INF] * n for _ in range(1 << n)]
dp[1][0] = 0
for S in range(1, 1 << n):
    if not S & 1:
        continue                       # todos los caminos parten en 0
    for j in range(1, n):
        if not S >> j & 1:
            continue
        previo = S & ~(1 << j)
        for k in range(n):
            if previo >> k & 1 and dp[previo][k] + d(k, j) < dp[S][j]:
                dp[S][j] = dp[previo][k] + d(k, j)

largo = min(dp[TODAS][j] + d(j, 0) for j in range(1, n))
ultimo = next(j for j in range(1, n) if dp[TODAS][j] + d(j, 0) == largo)

recorrido = [0, ultimo]
S, j = TODAS, ultimo
while j != 0:
    previo = S & ~(1 << j)
    k = next(k for k in range(n) if previo >> k & 1 and dp[previo][k] + d(k, j) == dp[S][j])
    recorrido.append(k)
    S, j = previo, k

print("Largo mínimo:", largo)
print("Recorrido:", *recorrido[::-1])
```

<!-- explicacion -->
Probar los (n − 1)!/2 recorridos es imposible incluso para unas pocas decenas de ciudades. La PD de Held y Karp observa que, para seguir un recorrido, solo importa qué ciudades ya se visitaron y dónde se está, no en qué orden se visitaron: el estado es (S, j). Hay 2ⁿ · n estados y cada uno prueba n ciudades anteriores: O(n² · 2ⁿ).

Sigue siendo exponencial, y no se conoce ningún algoritmo polinomial para este problema: es uno de los problemas difíciles del próximo módulo. Para cientos de ciudades se usan heurísticas, que no garantizan el óptimo.

<!-- pasos -->
1. El estado son dos cosas: qué ciudades ya visitaste y en cuál estás.
2. Guarda el menor largo de un camino que parte en 0, visita justo esas ciudades y termina ahí.
3. Para calcularlo, prueba cuál fue la ciudad anterior entre las ya visitadas.
4. Representa cada grupo de ciudades con los bits de un número. En orden creciente, un grupo aparece después de los que contiene.
5. Cuando estén todas, suma la vuelta a 0 y elige la mejor última ciudad.
6. Reconstruye desde ella, buscando en cada paso la de menor número que logra el mínimo.

<!-- ojo -->
Los empates se resuelven desde el final del recorrido, no desde el principio.
