---
title: Reservar una sala
difficulty: media
minutes: 25
tags:
  - programación dinámica
  - intervalos
  - búsqueda binaria
summary: Elige qué reservas aceptar en una sala, sin que se traslapen, para obtener el mayor valor total.
hints:
  - Ordena las reservas por hora de inicio y, si empatan, por número. Para cada una, encuentra con `bisect_left` la primera reserva que empieza a la hora de término o después.
  - text: G[i] = máx(G[i + 1], valor[i] + G[sig(i)]), llenando desde el final, con G[n] = 0.
    after: 2
  - text: Al reconstruir, en la reserva i acéptala si valor[i] + G[sig(i)] = G[i] y salta a sig(i); si no, sigue con i + 1.
    after: 3
tests:
  - in: |-
      7
      9 12 40
      10 11 15
      11 14 30
      13 16 35
      8 10 20
      15 18 25
      12 13 10
    out: |
      Valor máximo: 90
      Reservas aceptadas: 4
      Aceptadas: 2 3 5 6
  - in: |-
      4
      1 5 10
      2 3 4
      3 4 4
      5 6 1
    out: |
      Valor máximo: 11
      Reservas aceptadas: 2
      Aceptadas: 1 4
  - in: 50000 7
    hidden: true
    out: |
      Valor máximo: 156350
      Reservas aceptadas: 2333
  - in: 20000 3
    hidden: true
    out: |
      Valor máximo: 99179
      Reservas aceptadas: 1483
  - in: |-
      1
      0 10 5
    hidden: true
    out: |
      Valor máximo: 5
      Reservas aceptadas: 1
      Aceptadas: 1
  - in: 15 9
    hidden: true
    out: |
      Valor máximo: 781
      Reservas aceptadas: 15
      Aceptadas: 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15
---

Una sala recibe `n` pedidos de reserva, numerados desde 1, cada uno con su hora de inicio, su hora de término y lo que paga. Dos reservas aceptadas no pueden traslaparse, pero una puede empezar justo a la hora en que termina otra. La plantilla lee los pedidos con `leer_reservas()`: las pruebas grandes traen `n semilla` y sus pedidos se generan.

Muestra el mayor valor total y cuántas reservas se aceptan; si `n` es 20 o menos, muestra también cuáles, en orden creciente de número. Si hay varias formas óptimas, recorre los pedidos por hora de inicio (y, si empatan, por número) y acepta cada uno siempre que aceptarlo todavía permita lograr el máximo. Con la entrada:

```
7
9 12 40
10 11 15
11 14 30
13 16 35
8 10 20
15 18 25
12 13 10
```

La salida es:

```output
Valor máximo: 90
Reservas aceptadas: 4
Aceptadas: 2 3 5 6
```

Las pruebas grandes tienen hasta 50 000 pedidos.

<!-- plantilla -->
```python
from bisect import bisect_left

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_reservas():
    """Lee n y las reservas. Si la primera línea trae una semilla, las reservas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(3 * n, primera[1], 1000000)
        return [(d[3 * i] % 100000, d[3 * i] % 100000 + 1 + d[3 * i + 1] % 500, 1 + d[3 * i + 2] % 100) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


reservas = leer_reservas()
n = len(reservas)
```

<!-- solucion -->
```python
from bisect import bisect_left

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_reservas():
    """Lee n y las reservas. Si la primera línea trae una semilla, las reservas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(3 * n, primera[1], 1000000)
        return [(d[3 * i] % 100000, d[3 * i] % 100000 + 1 + d[3 * i + 1] % 500, 1 + d[3 * i + 2] % 100) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


reservas = leer_reservas()
n = len(reservas)

orden = sorted(range(n), key=lambda k: (reservas[k][0], k))
inicios = [reservas[k][0] for k in orden]
sig = [bisect_left(inicios, reservas[k][1]) for k in orden]

G = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    G[i] = max(G[i + 1], reservas[orden[i]][2] + G[sig[i]])

aceptadas = []
i = 0
while i < n:
    if reservas[orden[i]][2] + G[sig[i]] == G[i]:
        aceptadas.append(orden[i] + 1)
        i = sig[i]
    else:
        i += 1

print("Valor máximo:", G[0])
print("Reservas aceptadas:", len(aceptadas))
if n <= 20:
    print("Aceptadas:", *sorted(aceptadas))
```

<!-- explicacion -->
Ordenar por inicio convierte el problema en una secuencia de decisiones: al decidir sobre la reserva i, todas las anteriores ya se decidieron, y si se acepta, la siguiente candidata es la primera que empieza cuando i termina. Como los inicios están ordenados, esa candidata se encuentra con búsqueda binaria.

En total son O(n log n) operaciones: el ordenamiento y una búsqueda binaria por pedido. Elegir siempre la reserva más valiosa o la que termina antes no funciona cuando los pedidos tienen valores distintos; la PD revisa las dos opciones en cada paso.

<!-- pasos -->
1. Ordena los pedidos por inicio y, si empatan, por número.
2. Para cada uno, busca el primero que empieza cuando él ya terminó. Con búsqueda binaria es rápido.
3. Llena una tabla desde el último: lo mejor entre saltarse el pedido, o aceptarlo y seguir en el que encontraste.
4. Para reconstruir, parte en el primero, y acéptalo si así todavía se logra el máximo.
5. Si lo aceptas, salta al que encontraste. Si no, sigue con el próximo.
6. Muestra los números en orden creciente.

<!-- ojo -->
Una reserva puede empezar justo cuando termina otra.
