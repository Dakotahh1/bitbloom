---
title: Monedas a gran escala
difficulty: facil
minutes: 16
tags:
  - programación dinámica
  - bottom-up
  - reconstrucción
summary: Calcula con una tabla la menor cantidad de monedas para montos de hasta 100 000 y muestra cuáles usar.
hints:
  - 'Llena una tabla `f` desde 0 hasta el mayor monto pedido, en orden creciente: f[M] = 1 + mín f[M − c] entre las monedas que caben, con f[0] = 0.'
  - text: Para reconstruir, desde M toma la moneda más grande c con f[M − c] = f[M] − 1, réstala y repite hasta llegar a 0.
    after: 2
  - text: Cuenta cuántas veces usas cada moneda con un diccionario y muéstralas de mayor a menor.
    after: 3
tests:
  - in: |-
      1 5 12
      3
      15
      20
      99999
    out: |
      15: 3 monedas, 5 x 3
      20: 4 monedas, 5 x 4
      99999: 8335 monedas, 12 x 8332 + 5 x 3
  - in: |-
      7 23 40
      4
      1
      46
      100000
      33
    out: |
      1: imposible
      46: 2 monedas, 23 x 2
      100000: 2500 monedas, 40 x 2500
      33: imposible
  - in: |-
      3 7 11 25
      4
      2
      5
      88888
      47
    hidden: true
    out: |
      2: imposible
      5: imposible
      88888: 3558 monedas, 25 x 3555 + 7 x 1 + 3 x 2
      47: 3 monedas, 25 x 1 + 11 x 2
  - in: |-
      1
      1
      12
    hidden: true
    out: |
      12: 12 monedas, 1 x 12
  - in: |-
      6 10 15
      3
      29
      30
      99997
    hidden: true
    out: |
      29: imposible
      30: 2 monedas, 15 x 2
      99997: 6668 monedas, 15 x 6665 + 10 x 1 + 6 x 2
---

Los montos ahora llegan hasta 100 000, y la recursión directa no termina nunca. La primera línea trae los valores de las monedas; después vienen la cantidad de montos y un monto por línea.

Para cada monto, muestra la menor cantidad de monedas y cuáles usar, agrupadas como `valor x cantidad` y de mayor a menor valor, o `imposible`. Si hay varias formas óptimas, elige siempre la moneda más grande que todavía permite pagar el resto con el óptimo. Con la entrada:

```
1 5 12
3
15
20
99999
```

La salida es:

```output
15: 3 monedas, 5 x 3
20: 4 monedas, 5 x 4
99999: 8335 monedas, 12 x 8332 + 5 x 3
```

<!-- plantilla -->
```python
monedas = list(map(int, input().split()))
q = int(input())
montos = [int(input()) for _ in range(q)]
```

<!-- solucion -->
```python
INF = float("inf")
monedas = list(map(int, input().split()))
q = int(input())
montos = [int(input()) for _ in range(q)]

tope = max(montos)
f = [0] + [INF] * tope
for m in range(1, tope + 1):
    for c in monedas:
        if c <= m and f[m - c] + 1 < f[m]:
            f[m] = f[m - c] + 1

for m in montos:
    if f[m] == INF:
        print(f"{m}: imposible")
        continue
    usadas = {}
    resto = m
    while resto > 0:
        for c in sorted(monedas, reverse=True):
            if c <= resto and f[resto - c] == f[resto] - 1:
                usadas[c] = usadas.get(c, 0) + 1
                resto -= c
                break
    detalle = " + ".join(f"{c} x {k}" for c, k in sorted(usadas.items(), reverse=True))
    print(f"{m}: {f[m]} monedas, {detalle}")
```

<!-- explicacion -->
La tabla tiene un casillero por monto y cada uno revisa todas las monedas: O(M · k) para el mayor monto M y k monedas, unas 400 000 operaciones con cuatro monedas. Se llena una sola vez y sirve para todos los montos pedidos.

La reconstrucción desanda la tabla: si f[M − c] = f[M] − 1, existe una solución óptima que empieza con la moneda c, y el resto se resuelve igual. Probar las monedas de mayor a menor fija cuál de las soluciones óptimas se muestra.

<!-- pasos -->
1. Busca el monto más grande. Con una sola tabla hasta ahí respondes todas las consultas.
2. Llénala de menor a mayor: en cada monto prueba cada moneda que cabe, y mira lo que falta, que ya está resuelto.
3. Marca con infinito los montos que no se pueden pagar.
4. Para saber cuáles usar, parte en el monto y busca la moneda más grande que deja un resto con una moneda menos.
5. Repite con el resto hasta llegar a 0, contando cuántas van de cada valor.

<!-- ojo -->
La moneda más grande que cabe no siempre se puede usar: el resto también tiene que quedar óptimo.

<!-- pregunta -->
```quiz
question: Hay monedas de 1, 3 y 4, y el monto es 10. ¿Qué detalle se muestra?
options:
  - "4 x 2 + 1 x 2"
  - "4 x 1 + 3 x 2"
  - "3 x 2 + 4 x 1"
answer: 1
explain: Bastan 3 monedas, y las de mayor valor van primero.
```
