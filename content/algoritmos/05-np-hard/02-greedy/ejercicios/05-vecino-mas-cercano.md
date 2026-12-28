---
title: El vecino más cercano
difficulty: media
minutes: 22
tags:
  - greedy
  - vendedor viajero
  - heurísticas
summary: Arma recorridos con la heurística del vecino más cercano desde cada parada y encuentra el mejor inicio.
hints:
  - 'Precalcula una matriz de distancias `D[a][b]`: cada recorrido la consulta muchas veces.'
  - text: 'Si guardas las paradas pendientes en una lista ordenada, `min(pendientes, key=lambda p: fila[p])` devuelve el primero de los mínimos, que es el de menor número.'
    after: 2
  - text: Escribe una función que reciba la parada inicial y devuelva el largo y el recorrido; después pruébala con todos los inicios.
    after: 3
tests:
  - in: |-
      7
      1 4
      7 1
      0 4
      9 7
      4 6
      5 0
      7 5
    out: |
      Desde la parada 0: largo 40
      Recorrido: 0 2 4 6 1 5 3
      Mejor inicio: parada 5, largo 32
      Recorrido: 5 1 6 3 4 0 2
  - in: |-
      3
      0 0
      5 0
      2 0
    out: |
      Desde la parada 0: largo 10
      Recorrido: 0 2 1
      Mejor inicio: parada 0, largo 10
      Recorrido: 0 2 1
  - in: |-
      15
      17 3
      32 30
      23 26
      2 8
      10 26
      11 22
      28 40
      0 2
      34 24
      28 0
      15 4
      10 10
      30 14
      40 17
      31 31
    hidden: true
    out: |
      Desde la parada 0: largo 188
      Recorrido: 0 10 11 3 7 9 12 13 8 1 14 6 2 4 5
      Mejor inicio: parada 3, largo 166
      Recorrido: 3 7 10 0 9 12 13 8 1 14 6 2 4 5 11
  - in: 120 9
    hidden: true
    out: |
      Desde la parada 0: largo 12882
      Mejor inicio: parada 70, largo 11656
  - in: 60 4
    hidden: true
    out: |
      Desde la parada 0: largo 9616
      Mejor inicio: parada 3, largo 8134
  - in: |-
      5
      0 0
      10 0
      0 10
      10 10
      5 5
    hidden: true
    out: |
      Desde la parada 0: largo 50
      Recorrido: 0 1 3 2 4
      Mejor inicio: parada 0, largo 50
      Recorrido: 0 1 3 2 4
---

Un furgón de reparto debe visitar `n` paradas de una ciudad con calles en cuadrícula, numeradas desde 0, y volver a la parada donde partió. La distancia entre dos paradas es la de Manhattan: |x₁ − x₂| + |y₁ − y₂|.

Aplica la heurística del vecino más cercano: desde la parada actual, ir a la parada no visitada más cercana; si empatan, a la de menor número. Calcula el largo del recorrido que parte en 0 y, probando todas las paradas como inicio, el más corto de todos; si empatan, el de menor parada inicial. Si `n` es a lo más 20, muestra también ambos recorridos, sin repetir la parada final.

La entrada trae `n` y una línea por parada con sus coordenadas; si la primera línea trae además una semilla, la plantilla genera coordenadas entre 0 y 999. Con la entrada:

```
7
1 4
7 1
0 4
9 7
4 6
5 0
7 5
```

La salida es:

```output
Desde la parada 0: largo 40
Recorrido: 0 2 4 6 1 5 3
Mejor inicio: parada 5, largo 32
Recorrido: 5 1 6 3 4 0 2
```

Hay hasta 120 paradas.

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_paradas():
    """Lee las paradas. Si la primera línea trae una semilla, las coordenadas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000)
        return [(d[2 * i], d[2 * i + 1]) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


paradas = leer_paradas()
n = len(paradas)
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_paradas():
    """Lee las paradas. Si la primera línea trae una semilla, las coordenadas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000)
        return [(d[2 * i], d[2 * i + 1]) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


paradas = leer_paradas()
n = len(paradas)

D = [[abs(xa - xb) + abs(ya - yb) for (xb, yb) in paradas] for (xa, ya) in paradas]


def vecino_mas_cercano(inicio):
    recorrido = [inicio]
    pendientes = [p for p in range(n) if p != inicio]
    largo = 0
    while pendientes:
        fila = D[recorrido[-1]]
        siguiente = min(pendientes, key=lambda p: fila[p])   # el primero de los mínimos
        largo += fila[siguiente]
        recorrido.append(siguiente)
        pendientes.remove(siguiente)
    return largo + D[recorrido[-1]][inicio], recorrido


largo, recorrido = vecino_mas_cercano(0)
print(f"Desde la parada 0: largo {largo}")
if n <= 20:
    print("Recorrido:", *recorrido)

mejor_largo, mejor_inicio = min((vecino_mas_cercano(s)[0], s) for s in range(n))
print(f"Mejor inicio: parada {mejor_inicio}, largo {mejor_largo}")
if n <= 20:
    print("Recorrido:", *vecino_mas_cercano(mejor_inicio)[1])
```

<!-- explicacion -->
Cada recorrido cuesta O(n²): n pasos, y en cada uno se revisan las paradas pendientes. Probar todos los inicios multiplica por n, O(n³), lo que todavía es razonable para unas cien paradas. Como `min` devuelve el primero de los mínimos y la lista de pendientes está ordenada, el empate queda resuelto sin código extra.

El inicio importa: el vecino más cercano decide todo según dónde parte, y las paradas que deja para el final pueden costar caro. Probar varios inicios y quedarse con el mejor es una forma simple de mejorar una heurística constructiva, y anticipa la idea de los reinicios de la búsqueda local.

<!-- pasos -->
1. Calcula una sola vez las distancias entre todas las paradas.
2. Escribe una función que arme el recorrido desde una parada: en cada paso va a la no visitada más cercana.
3. Suma cada tramo, y al final el de vuelta a la parada inicial.
4. Úsala con la parada 0. Después pruébala con todas y quédate con el menor largo.
5. Muestra los recorridos solo si son pocas paradas.

<!-- ojo -->
La vuelta a la parada inicial se suma al largo, pero no se escribe en el recorrido.
