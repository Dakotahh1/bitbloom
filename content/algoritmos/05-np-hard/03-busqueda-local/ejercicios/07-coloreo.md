---
title: Colorear con búsqueda tabú
difficulty: dificil
minutes: 35
tags:
  - búsqueda local
  - búsqueda tabú
  - coloreo de grafos
summary: Elimina los conflictos de un coloreo con descenso y con búsqueda tabú, y compara hasta dónde llega cada uno.
hints:
  - Mantén `cuenta[v][c]`, la cantidad de vecinos de `v` con color `c`. Al cambiar `v` del color `a` al `c`, cada vecino `u` resta 1 en `cuenta[u][a]` y suma 1 en `cuenta[u][c]`.
  - text: 'Genera los movimientos como tuplas `(cambio, nodo, color)` solo para los nodos en conflicto, los que cumplen `cuenta[v][color[v]] > 0`: `min` sobre esas tuplas aplica directamente las reglas de empate.'
    after: 2
  - text: 'Para la lista tabú basta un diccionario `prohibido[(v, a)] = iteracion + T`: el movimiento está prohibido mientras su valor sea mayor o igual que la iteración actual.'
    after: 3
tests:
  - in: |-
      12 22 3
      7 0
      9 0
      11 7
      1 5
      8 0
      6 10
      8 3
      10 3
      7 4
      0 6
      8 10
      1 2
      4 1
      11 5
      8 6
      3 4
      4 9
      7 8
      3 11
      5 8
      1 7
      2 8
      300 4
    out: |
      Inicial: 8 conflictos
      Descenso: 1 conflicto después de 5 movimientos
      Tabú: sin conflictos en la iteración 10
      Colores: 2 0 1 1 2 1 1 1 0 0 2 2
  - in: |-
      10 15 3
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
      200 3
    out: |
      Inicial: 2 conflictos
      Descenso: 0 conflictos después de 2 movimientos
      Tabú: sin conflictos en la iteración 2
      Colores: 0 1 2 0 1 2 2 1 1 0
  - in: |-
      40 150 4
      6 15
      30 31
      36 38
      22 18
      6 13
      19 39
      13 10
      30 34
      20 16
      1 2
      12 14
      19 15
      17 9
      3 31
      34 29
      15 8
      38 5
      17 29
      27 16
      34 20
      39 31
      0 26
      19 36
      32 18
      0 3
      38 9
      37 30
      3 18
      24 6
      36 34
      18 19
      35 33
      19 1
      17 24
      20 26
      16 23
      36 6
      38 30
      4 16
      31 10
      27 25
      11 28
      31 28
      8 3
      34 28
      10 12
      29 0
      23 9
      0 30
      9 0
      30 32
      0 1
      3 23
      17 16
      35 20
      23 17
      12 38
      18 4
      24 36
      37 18
      38 3
      36 16
      14 21
      18 27
      20 19
      38 31
      15 33
      25 35
      35 18
      19 31
      35 27
      4 10
      17 25
      0 12
      26 5
      33 12
      11 38
      14 39
      4 12
      2 36
      11 24
      3 25
      24 14
      35 38
      17 15
      14 29
      6 12
      21 12
      37 10
      15 10
      18 11
      23 32
      36 31
      4 2
      11 10
      17 20
      21 23
      34 19
      10 19
      18 2
      16 0
      37 5
      27 34
      28 12
      35 1
      22 12
      34 3
      38 0
      28 26
      14 4
      28 23
      2 20
      6 5
      23 7
      30 8
      15 1
      35 9
      5 19
      33 4
      35 10
      23 18
      10 20
      32 9
      38 2
      14 23
      22 16
      27 11
      20 1
      32 28
      23 29
      26 4
      2 25
      22 4
      26 14
      2 15
      14 1
      9 33
      12 26
      38 37
      9 34
      37 6
      38 4
      38 28
      25 21
      17 28
      11 21
      29 10
      26 15
      15 23
      7 34
      3000 7
    hidden: true
    out: |
      Inicial: 31 conflictos
      Descenso: 3 conflictos después de 16 movimientos
      Tabú: sin conflictos en la iteración 39
  - in: |-
      50 300 5
      24 4
      9 19
      31 2
      42 34
      31 35
      25 14
      35 44
      5 16
      29 21
      30 3
      5 19
      41 19
      44 23
      15 12
      32 17
      9 49
      42 0
      31 13
      37 1
      20 12
      47 13
      28 15
      22 37
      41 12
      33 39
      31 9
      24 6
      38 49
      40 21
      19 30
      36 11
      17 1
      10 33
      32 26
      5 12
      29 2
      13 39
      20 46
      1 45
      22 43
      37 48
      2 7
      2 21
      39 45
      34 40
      22 46
      0 36
      12 42
      7 13
      4 44
      4 49
      19 15
      9 1
      39 6
      9 20
      43 0
      46 42
      35 21
      43 9
      28 42
      15 40
      44 28
      27 35
      19 39
      27 18
      22 47
      8 47
      37 17
      33 31
      17 8
      47 40
      19 33
      45 43
      35 38
      38 40
      31 48
      48 44
      15 32
      47 0
      41 42
      4 9
      28 24
      27 30
      13 43
      45 5
      19 34
      22 21
      33 47
      3 15
      37 25
      26 40
      49 8
      47 9
      47 48
      32 47
      30 8
      34 9
      44 27
      17 35
      6 40
      42 16
      40 11
      24 32
      31 42
      34 49
      9 36
      41 9
      22 14
      11 35
      45 31
      33 49
      32 45
      49 41
      30 46
      39 7
      49 7
      41 11
      0 5
      21 38
      29 25
      37 26
      47 15
      34 21
      42 40
      29 43
      17 40
      39 44
      25 28
      37 27
      34 13
      0 13
      8 6
      36 20
      1 20
      14 32
      2 38
      13 22
      34 17
      38 44
      25 13
      31 40
      38 39
      20 40
      45 8
      9 6
      13 26
      16 21
      26 5
      9 29
      4 2
      40 24
      21 42
      3 16
      36 29
      14 28
      17 27
      47 25
      39 37
      47 19
      40 2
      5 44
      40 16
      43 35
      3 48
      1 39
      15 27
      43 24
      17 28
      18 9
      12 34
      36 23
      30 39
      10 24
      28 9
      2 46
      12 6
      10 49
      44 17
      33 46
      17 25
      4 37
      1 49
      46 1
      19 8
      21 30
      10 43
      31 5
      12 19
      21 37
      2 39
      14 7
      32 13
      38 14
      8 0
      38 5
      21 43
      0 9
      45 2
      28 11
      29 49
      43 17
      16 49
      39 14
      10 22
      29 13
      15 49
      38 24
      3 46
      10 1
      35 37
      37 18
      43 40
      42 26
      46 43
      12 46
      19 44
      19 22
      3 35
      22 45
      12 10
      7 11
      27 33
      33 28
      15 35
      13 17
      7 24
      41 22
      7 15
      10 37
      42 17
      48 23
      38 36
      32 6
      27 8
      14 44
      12 13
      9 24
      35 36
      34 24
      22 7
      30 47
      7 18
      11 14
      8 28
      18 35
      1 21
      11 24
      13 19
      18 23
      4 10
      16 17
      38 25
      18 21
      15 0
      0 23
      43 42
      15 39
      13 40
      31 17
      2 35
      12 21
      24 25
      4 48
      44 7
      43 14
      36 10
      21 10
      36 44
      46 6
      28 45
      24 26
      8 38
      12 35
      32 20
      5 10
      16 31
      25 10
      26 45
      23 17
      32 19
      8 42
      24 16
      2 8
      14 48
      8 41
      10 18
      25 23
      32 44
      6 15
      0 33
      22 42
      19 18
      23 49
      43 28
      45 15
      1 13
      11 6
      48 29
      25 49
      22 0
      3000 7
    hidden: true
    out: |
      Inicial: 55 conflictos
      Descenso: 10 conflictos después de 25 movimientos
      Tabú: después de 3000 iteraciones, el mejor coloreo tiene 1 conflicto
  - in: |-
      50 300 5
      24 4
      9 19
      31 2
      42 34
      31 35
      25 14
      35 44
      5 16
      29 21
      30 3
      5 19
      41 19
      44 23
      15 12
      32 17
      9 49
      42 0
      31 13
      37 1
      20 12
      47 13
      28 15
      22 37
      41 12
      33 39
      31 9
      24 6
      38 49
      40 21
      19 30
      36 11
      17 1
      10 33
      32 26
      5 12
      29 2
      13 39
      20 46
      1 45
      22 43
      37 48
      2 7
      2 21
      39 45
      34 40
      22 46
      0 36
      12 42
      7 13
      4 44
      4 49
      19 15
      9 1
      39 6
      9 20
      43 0
      46 42
      35 21
      43 9
      28 42
      15 40
      44 28
      27 35
      19 39
      27 18
      22 47
      8 47
      37 17
      33 31
      17 8
      47 40
      19 33
      45 43
      35 38
      38 40
      31 48
      48 44
      15 32
      47 0
      41 42
      4 9
      28 24
      27 30
      13 43
      45 5
      19 34
      22 21
      33 47
      3 15
      37 25
      26 40
      49 8
      47 9
      47 48
      32 47
      30 8
      34 9
      44 27
      17 35
      6 40
      42 16
      40 11
      24 32
      31 42
      34 49
      9 36
      41 9
      22 14
      11 35
      45 31
      33 49
      32 45
      49 41
      30 46
      39 7
      49 7
      41 11
      0 5
      21 38
      29 25
      37 26
      47 15
      34 21
      42 40
      29 43
      17 40
      39 44
      25 28
      37 27
      34 13
      0 13
      8 6
      36 20
      1 20
      14 32
      2 38
      13 22
      34 17
      38 44
      25 13
      31 40
      38 39
      20 40
      45 8
      9 6
      13 26
      16 21
      26 5
      9 29
      4 2
      40 24
      21 42
      3 16
      36 29
      14 28
      17 27
      47 25
      39 37
      47 19
      40 2
      5 44
      40 16
      43 35
      3 48
      1 39
      15 27
      43 24
      17 28
      18 9
      12 34
      36 23
      30 39
      10 24
      28 9
      2 46
      12 6
      10 49
      44 17
      33 46
      17 25
      4 37
      1 49
      46 1
      19 8
      21 30
      10 43
      31 5
      12 19
      21 37
      2 39
      14 7
      32 13
      38 14
      8 0
      38 5
      21 43
      0 9
      45 2
      28 11
      29 49
      43 17
      16 49
      39 14
      10 22
      29 13
      15 49
      38 24
      3 46
      10 1
      35 37
      37 18
      43 40
      42 26
      46 43
      12 46
      19 44
      19 22
      3 35
      22 45
      12 10
      7 11
      27 33
      33 28
      15 35
      13 17
      7 24
      41 22
      7 15
      10 37
      42 17
      48 23
      38 36
      32 6
      27 8
      14 44
      12 13
      9 24
      35 36
      34 24
      22 7
      30 47
      7 18
      11 14
      8 28
      18 35
      1 21
      11 24
      13 19
      18 23
      4 10
      16 17
      38 25
      18 21
      15 0
      0 23
      43 42
      15 39
      13 40
      31 17
      2 35
      12 21
      24 25
      4 48
      44 7
      43 14
      36 10
      21 10
      36 44
      46 6
      28 45
      24 26
      8 38
      12 35
      32 20
      5 10
      16 31
      25 10
      26 45
      23 17
      32 19
      8 42
      24 16
      2 8
      14 48
      8 41
      10 18
      25 23
      32 44
      6 15
      0 33
      22 42
      19 18
      23 49
      43 28
      45 15
      1 13
      11 6
      48 29
      25 49
      22 0
      3000 10
    hidden: true
    out: |
      Inicial: 55 conflictos
      Descenso: 10 conflictos después de 25 movimientos
      Tabú: sin conflictos en la iteración 210
  - in: |-
      10 15 2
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
      300 3
    hidden: true
    out: |
      Inicial: 4 conflictos
      Descenso: 3 conflictos después de 1 movimiento
      Tabú: después de 300 iteraciones, el mejor coloreo tiene 3 conflictos
  - in: |-
      30 60 3
      29 8
      28 22
      27 2
      14 22
      4 7
      25 8
      22 1
      29 24
      29 19
      2 25
      21 2
      20 6
      4 17
      4 14
      14 24
      24 28
      15 26
      22 17
      27 9
      6 1
      13 3
      25 13
      1 21
      11 13
      5 10
      7 29
      3 26
      8 22
      15 1
      23 24
      28 8
      17 2
      10 1
      1 23
      9 6
      12 18
      21 4
      0 28
      4 16
      7 26
      21 12
      4 25
      24 2
      8 6
      9 24
      28 13
      15 12
      15 9
      11 16
      20 22
      19 16
      15 17
      20 11
      16 2
      20 10
      27 16
      28 12
      14 13
      23 18
      20 3
      2000 5
    hidden: true
    out: |
      Inicial: 19 conflictos
      Descenso: 1 conflicto después de 11 movimientos
      Tabú: sin conflictos en la iteración 13
      Colores: 0 1 2 0 2 2 0 0 2 1 0 0 2 2 1 0 1 1 0 0 2 0 0 2 0 1 2 0 1 1
---

Colorear un grafo con `k` colores, de modo que dos nodos unidos por un arco no compartan color, es NP-completo desde k = 3. Una búsqueda local puede permitir conflictos e intentar eliminarlos: la función objetivo es la cantidad de arcos cuyos extremos tienen el mismo color, y un movimiento cambia el color de un nodo **en conflicto**, uno que comparte color con algún vecino.

Si `cuenta[v][c]` es la cantidad de vecinos de `v` con color `c`, cambiar `v` del color `a` al `c` cambia los conflictos en `cuenta[v][c] − cuenta[v][a]`. Parte siempre del coloreo en que el nodo `v` tiene el color `v % k` y compara dos búsquedas:

- **Descenso:** mejor mejora. En cada paso, el movimiento que más baja los conflictos; si empatan, el del nodo menor y, después, el del color menor. Se detiene cuando ningún movimiento los baja.
- **Tabú:** en cada iteración, el mejor movimiento permitido, aunque suba los conflictos, con los mismos empates. Después de cambiar `v` del color `a` a otro, devolver `v` al color `a` queda prohibido durante las `T` iteraciones siguientes, salvo que deje menos conflictos que el mejor coloreo visto hasta ese momento. Se detiene al llegar a cero conflictos o después de `L` iteraciones.

La primera línea trae `n`, `m` y `k`; después vienen los arcos, y la última línea trae `L` y `T`. Muestra los conflictos iniciales, el resultado de cada búsqueda y, si la búsqueda tabú llegó a cero conflictos y `n` es a lo más 30, el color de cada nodo. Si no llegó, su línea es como `Tabú: después de 500 iteraciones, el mejor coloreo tiene 2 conflictos`. Con la entrada:

```
12 22 3
7 0
9 0
11 7
1 5
8 0
6 10
8 3
10 3
7 4
0 6
8 10
1 2
4 1
11 5
8 6
3 4
4 9
7 8
3 11
5 8
1 7
2 8
300 4
```

La salida es:

```output
Inicial: 8 conflictos
Descenso: 1 conflicto después de 5 movimientos
Tabú: sin conflictos en la iteración 10
Colores: 2 0 1 1 2 1 1 1 0 0 2 2
```

<!-- plantilla -->
```python
n, m, k = map(int, input().split())
vecinos = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
L, T = map(int, input().split())
```

<!-- solucion -->
```python
n, m, k = map(int, input().split())
vecinos = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    vecinos[u].append(v)
    vecinos[v].append(u)
L, T = map(int, input().split())


def contar(x, palabra):
    return f"{x} {palabra}" + ("" if x == 1 else "s")


def preparar():
    color = [v % k for v in range(n)]
    cuenta = [[0] * k for _ in range(n)]
    for v in range(n):
        for u in vecinos[v]:
            cuenta[v][color[u]] += 1
    return color, cuenta, sum(cuenta[v][color[v]] for v in range(n)) // 2


def movimientos(color, cuenta):
    """Los movimientos de los nodos en conflicto, como (cambio, nodo, color)."""
    return [(cuenta[v][c] - cuenta[v][color[v]], v, c)
            for v in range(n) if cuenta[v][color[v]] > 0
            for c in range(k) if c != color[v]]


def mover(color, cuenta, v, c):
    a = color[v]
    color[v] = c
    for u in vecinos[v]:
        cuenta[u][a] -= 1
        cuenta[u][c] += 1


color, cuenta, conflictos = preparar()
print("Inicial:", contar(conflictos, "conflicto"))
pasos = 0
while True:
    mejor = min(movimientos(color, cuenta), default=None)
    if mejor is None or mejor[0] >= 0:
        break
    cambio, v, c = mejor
    mover(color, cuenta, v, c)
    conflictos += cambio
    pasos += 1
print(f"Descenso: {contar(conflictos, 'conflicto')} después de {contar(pasos, 'movimiento')}")

color, cuenta, conflictos = preparar()
mejor_visto = conflictos
prohibido = {}
iteracion = 0
while conflictos > 0 and iteracion < L:
    iteracion += 1
    permitidos = [mv for mv in movimientos(color, cuenta)
                  if prohibido.get((mv[1], mv[2]), 0) < iteracion or conflictos + mv[0] < mejor_visto]
    if not permitidos:
        continue
    cambio, v, c = min(permitidos)
    a = color[v]
    mover(color, cuenta, v, c)
    conflictos += cambio
    prohibido[(v, a)] = iteracion + T
    mejor_visto = min(mejor_visto, conflictos)

if conflictos == 0:
    print("Tabú: sin conflictos en la iteración", iteracion)
    if n <= 30:
        print("Colores:", *color)
else:
    print(f"Tabú: después de {L} iteraciones, el mejor coloreo tiene {contar(mejor_visto, 'conflicto')}")
```

<!-- explicacion -->
Cada iteración revisa (k − 1) movimientos por cada nodo en conflicto y evalúa cada uno en O(1) con la tabla `cuenta`; aplicar un movimiento cuesta O(grado). El descenso se detiene en el primer óptimo local, mientras que la búsqueda tabú sigue moviéndose: acepta empeorar y la lista tabú le impide deshacer de inmediato lo que acaba de hacer, así que sale de los óptimos locales.

En el ejemplo, el descenso se detiene con un conflicto, mientras que la búsqueda tabú, que acepta empeorar, encuentra un coloreo sin conflictos en la iteración 10. La duración tabú importa: en las pruebas, un mismo grafo se resuelve en la iteración 210 con T = 10, pero con T = 7 la búsqueda da vueltas entre coloreos parecidos y no baja de un conflicto en 3000 iteraciones. Y si no existe un coloreo con k colores, como pasa con el grafo de la segunda prueba si solo hay 2, ninguna búsqueda puede llegar a cero: lo único que se puede informar es el mejor coloreo encontrado.

<!-- pasos -->
1. Para cada nodo, cuenta cuántos vecinos tiene de cada color.
2. Con esas cuentas, el cambio de un movimiento es una resta: los del color nuevo menos los del actual.
3. El descenso aplica el que más baja los conflictos, y se detiene cuando ninguno los baja.
4. La búsqueda tabú parte otra vez del coloreo inicial, y aplica el mejor movimiento permitido, aunque los suba.
5. Anota hasta qué iteración queda prohibido devolverle a un nodo el color que dejó.
6. Al cambiar un nodo, actualiza las cuentas de sus vecinos.

<!-- ojo -->
Un movimiento prohibido se permite si deja menos conflictos que el mejor coloreo visto.

<!-- pregunta -->
```quiz
question: Hay 2 colores, y los arcos son 0-1, 0-2 y 1-3. ¿Cuántos conflictos tiene el coloreo inicial?
options:
  - "0"
  - "1"
  - "2"
answer: 2
explain: Los colores son 0 1 0 1, así que chocan 0-2 y 1-3.
```
