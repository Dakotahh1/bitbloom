---
title: Recocido simulado para el viajero
difficulty: dificil
minutes: 35
tags:
  - búsqueda local
  - recocido simulado
  - vendedor viajero
summary: Aplica recocido simulado con movimientos 2-opt y un azar reproducible para escapar de los óptimos locales.
hints:
  - 'Llama a `azar` exactamente en el orden pedido: dos veces al comienzo de cada iteración y una tercera solo si el movimiento alarga el recorrido. Una llamada de más o de menos cambia todo lo que sigue.'
  - text: 'Con `or`, la tercera llamada se hace solo cuando hace falta: `if delta <= 0 or azar(1000000) < int(1000000 * math.exp(-delta / T)):`.'
    after: 2
  - text: Actualiza la temperatura al final de cada iteración, también en las que no hacen nada, y guarda una copia del recorrido cada vez que encuentres uno estrictamente más corto que el mejor.
    after: 3
tests:
  - in: |-
      9
      2 1
      8 7
      1 6
      9 2
      4 4
      7 9
      3 8
      6 3
      0 3
      20 0.998 3000 7
    out: |
      Inicial: largo 70
      Final: largo 38
      Mejor: largo 38
      Aceptados: 562 movimientos, 233 alargaban el recorrido
      Mejor recorrido: 0 8 2 6 5 1 3 7 4
  - in: |-
      4
      0 0
      0 5
      5 0
      5 5
      10 0.99 50 1
    out: |
      Inicial: largo 30
      Final: largo 30
      Mejor: largo 20
      Aceptados: 10 movimientos, 3 alargaban el recorrido
      Mejor recorrido: 0 1 3 2
  - in: |-
      60 4
      100 0.99995 60000 7
    hidden: true
    out: |
      Inicial: largo 37212
      Final: largo 7598
      Mejor: largo 7584
      Aceptados: 1031 movimientos, 402 alargaban el recorrido
  - in: |-
      40 11
      100 0.999923 60000 7
    hidden: true
    out: |
      Inicial: largo 27342
      Final: largo 6276
      Mejor: largo 6276
      Aceptados: 705 movimientos, 262 alargaban el recorrido
  - in: |-
      16
      16 18
      43 58
      43 51
      54 56
      11 41
      14 42
      9 55
      14 41
      46 11
      8 4
      34 54
      13 47
      18 1
      27 8
      53 43
      38 0
      40 0.999 8000 3
    hidden: true
    out: |
      Inicial: largo 626
      Final: largo 250
      Mejor: largo 250
      Aceptados: 602 movimientos, 198 alargaban el recorrido
      Mejor recorrido: 0 9 12 13 15 8 14 3 1 2 10 6 11 4 5 7
---

Aplica recocido simulado a un recorrido por `n` paradas, con la distancia de Manhattan y los movimientos de 2-opt. Para que el resultado se pueda comprobar, el azar sale de la función `azar(k)` de la plantilla, que entrega un entero entre 0 y `k − 1` y avanza una secuencia fija: hay que llamarla exactamente como se indica.

Parte del recorrido en el orden de entrada y con temperatura `T = T0`. En cada una de las `L` iteraciones:

1. Sortea `i = azar(n)` y después `j = azar(n)`, y llama `a` al menor y `b` al mayor.
2. Si `b − a ≥ 2`, y no ocurre que `a` sea 0 y `b` sea `n − 1`, considera el movimiento de 2-opt que invierte el tramo de la posición `a + 1` a la `b`, con cambio de largo Δ. Si Δ ≤ 0, se acepta. Si Δ > 0, sortea `u = azar(1000000)` y acéptalo si `u < int(1000000 * math.exp(-Δ / T))`. En cualquier otro caso, la iteración no hace nada más.
3. Al final de la iteración, `T = T * alfa`.

Lleva el mejor recorrido visto, y reemplázalo solo por uno estrictamente más corto. Muestra el largo inicial, el final y el mejor, cuántos movimientos se aceptaron y cuántos de ellos alargaban el recorrido y, si `n` es a lo más 20, el mejor recorrido. La entrada trae las paradas, como en el ejercicio de 2-opt, y una última línea con `T0`, `alfa`, `L` y la semilla del azar. Con la entrada:

```
9
2 1
8 7
1 6
9 2
4 4
7 9
3 8
6 3
0 3
20 0.998 3000 7
```

La salida es:

```output
Inicial: largo 70
Final: largo 38
Mejor: largo 38
Aceptados: 562 movimientos, 233 alargaban el recorrido
Mejor recorrido: 0 8 2 6 5 1 3 7 4
```

<!-- plantilla -->
```python
import math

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
datos = input().split()
T0, alfa = float(datos[0]), float(datos[1])
L, semilla = int(datos[2]), int(datos[3])
estado = semilla


def azar(k):
    """Entero al azar entre 0 y k - 1. Cada llamada avanza la secuencia."""
    global estado
    estado = (estado * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
    return (estado >> 33) % k
```

<!-- solucion -->
```python
import math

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
datos = input().split()
T0, alfa = float(datos[0]), float(datos[1])
L, semilla = int(datos[2]), int(datos[3])
estado = semilla


def azar(k):
    """Entero al azar entre 0 y k - 1. Cada llamada avanza la secuencia."""
    global estado
    estado = (estado * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
    return (estado >> 33) % k


D = [[abs(xa - xb) + abs(ya - yb) for (xb, yb) in paradas] for (xa, ya) in paradas]
recorrido = list(range(n))
actual = sum(D[recorrido[k]][recorrido[(k + 1) % n]] for k in range(n))
inicial = actual
mejor_largo, mejor = actual, recorrido[:]
aceptados = peores = 0
T = T0
for _ in range(L):
    i, j = azar(n), azar(n)
    a, b = min(i, j), max(i, j)
    if b - a >= 2 and not (a == 0 and b == n - 1):
        p, q = recorrido[a], recorrido[a + 1]
        r, s = recorrido[b], recorrido[(b + 1) % n]
        delta = D[p][r] + D[q][s] - D[p][q] - D[r][s]
        if delta <= 0 or azar(1000000) < int(1000000 * math.exp(-delta / T)):
            recorrido[a + 1:b + 1] = reversed(recorrido[a + 1:b + 1])
            actual += delta
            aceptados += 1
            if delta > 0:
                peores += 1
            if actual < mejor_largo:
                mejor_largo, mejor = actual, recorrido[:]
    T *= alfa

print("Inicial: largo", inicial)
print("Final: largo", actual)
print("Mejor: largo", mejor_largo)
print(f"Aceptados: {aceptados} movimiento{'' if aceptados == 1 else 's'}, {peores} alargaban el recorrido")
if n <= 20:
    print("Mejor recorrido:", *mejor)
```

<!-- explicacion -->
Cada iteración cuesta O(1) para evaluar el movimiento y O(n) cuando se acepta, por la inversión del tramo. A diferencia de 2-opt con mejor mejora, el recocido no revisa todo el vecindario: prueba un vecino al azar por iteración, así que puede hacer muchas más iteraciones en el mismo tiempo.

En una de las pruebas, con 60 paradas, 2-opt se quedaba en 8662 desde el orden de entrada y en 8046 desde el vecino más cercano; el recocido, partiendo del mismo orden de entrada, llega a 7584. Al comienzo acepta muchos movimientos que alargan el recorrido y explora; al enfriarse, acepta cada vez menos y termina puliendo la solución como una búsqueda local. Con otra temperatura inicial u otra velocidad de enfriamiento el resultado cambia, y por eso esos parámetros se ajustan con experimentos.

<!-- pasos -->
1. Sigue cada iteración en el mismo orden del enunciado. Aquí el orden de los sorteos importa.
2. El cambio de largo sale de cuatro distancias, como en 2-opt.
3. Si no alarga el recorrido, acéptalo. Si lo alarga, sortea y compara con la fórmula.
4. Al aceptarlo, invierte el tramo, actualiza el largo y cuenta si lo alargaba.
5. Cuando aparezca un recorrido más corto que todos los anteriores, guarda una copia.
6. Baja la temperatura al final de cada iteración, también si no se hizo nada.

<!-- ojo -->
Cada llamada a azar avanza la secuencia. Una de más o de menos cambia todo lo que sigue.

<!-- pregunta -->
```quiz
question: "El movimiento es válido y deja el largo igual: Δ es 0. ¿Qué se hace?"
options:
  - Se acepta, sin sortear u
  - Se sortea u, para ver si se acepta
  - Se rechaza
answer: 0
explain: Con Δ ≤ 0 se acepta directo. u se sortea solo cuando el recorrido se alarga.
```
