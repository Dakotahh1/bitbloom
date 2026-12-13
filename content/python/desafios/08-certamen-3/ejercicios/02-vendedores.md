---
title: Ranking de vendedores
difficulty: dificil
minutes: 35
tags:
  - listas
  - tuplas
  - sort
summary: Suma las ventas de cada vendedor a partir de un registro y muestra el ranking.
tests:
  - in: |-
      6
      Camila 15000
      Diego 8000
      Camila 4000
      Elena 21000
      Diego 9500
      Elena 500
    out: |
      Elena: 21500
      Camila: 19000
      Diego: 17500
      Total general: 58000
  - in: |-
      1
      Unico 100
    out: |
      Unico: 100
      Total general: 100
  - in: |-
      5
      B 10
      A 10
      C 5
      A 1
      B 1
    hidden: true
    out: |
      A: 11
      B: 11
      C: 5
      Total general: 27
---

Un registro de ventas tiene una línea por venta con el nombre del vendedor (una palabra) y el monto. Un mismo vendedor puede aparecer varias veces.

Lee la cantidad de ventas `n` y las `n` líneas. Muestra cada vendedor con el total que vendió, ordenados de mayor a menor total; si dos vendedores tienen el mismo total, van en orden alfabético. Al final muestra el total general.

Con la entrada:

```
6
Camila 15000
Diego 8000
Camila 4000
Elena 21000
Diego 9500
Elena 500
```

La salida es:

```output
Elena: 21500
Camila: 19000
Diego: 17500
Total general: 58000
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
nombres = []
totales = []
for i in range(n):
    partes = input().split()
    nombre = partes[0]
    monto = int(partes[1])
    if nombre in nombres:
        pos = nombres.index(nombre)
        totales[pos] += monto
    else:
        nombres.append(nombre)
        totales.append(monto)

ranking = []
for i in range(len(nombres)):
    ranking.append((-totales[i], nombres[i]))
ranking.sort()

for total_negativo, nombre in ranking:
    print(f"{nombre}: {-total_negativo}")
print(f"Total general: {sum(totales)}")
```

<!-- explicacion -->
Dos listas paralelas acumulan el total de cada vendedor: `index` encuentra su posición si ya apareció. Para ordenar de mayor a menor total pero alfabéticamente en un empate, cada vendedor se guarda como la tupla `(-total, nombre)`: al ordenar de menor a mayor, el total más grande (el negativo más chico) queda primero y el nombre desempata en orden alfabético.
