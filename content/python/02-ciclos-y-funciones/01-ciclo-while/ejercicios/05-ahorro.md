---
title: Meses para la meta
difficulty: facil
minutes: 6
tags:
  - while
  - acumulador
summary: Suma un ahorro mes a mes hasta alcanzar una meta y cuenta cuántos meses tomó.
hints:
  - Usa un acumulador para lo ahorrado y un contador para los meses. Los dos parten en 0.
  - text: El ciclo sigue mientras lo ahorrado sea menor que la meta.
    after: 2
tests:
  - in: |-
      100000
      15000
    out: |
      Meses: 7
      Ahorro final: $105000
  - in: |-
      60000
      20000
    out: |
      Meses: 3
      Ahorro final: $60000
  - in: |-
      0
      5000
    hidden: true
    out: |
      Meses: 0
      Ahorro final: $0
  - in: |-
      1
      1000
    hidden: true
    out: |
      Meses: 1
      Ahorro final: $1000
  - in: |-
      250000
      30000
    hidden: true
    out: |
      Meses: 9
      Ahorro final: $270000
---

Quieres juntar dinero para una meta y ahorras lo mismo cada mes. Lee la meta y el ahorro mensual, dos enteros, y muestra cuántos meses tardas en llegar a la meta o pasarla, y cuánto vas a tener ahorrado ese mes. Resuélvelo con un ciclo, sumando mes a mes.

Con la entrada:

```
100000
15000
```

La salida es:

```output
Meses: 7
Ahorro final: $105000
```

<!-- plantilla -->
```python
meta = int(input())
mensual = int(input())
```

<!-- solucion -->
```python
meta = int(input())
mensual = int(input())
ahorrado = 0
meses = 0
while ahorrado < meta:
    ahorrado += mensual
    meses += 1
print(f"Meses: {meses}")
print(f"Ahorro final: ${ahorrado}")
```

<!-- explicacion -->
Cada vuelta del ciclo es un mes: se suma el ahorro y se cuenta el mes. La condición se revisa antes de cada vuelta, así que con una meta de 0 el ciclo no se ejecuta nunca y el resultado es 0 meses, que es lo correcto. Con la meta de 60000 y 20000 al mes, el ciclo termina justo en 60000, porque `<` deja de cumplirse al llegar exactamente a la meta.

<!-- pasos -->
1. Parte con nada ahorrado y cero meses.
2. Mientras no alcances la meta, suma el ahorro del mes y cuenta un mes más.
3. Muestra los meses y lo que juntaste.

<!-- ojo -->
Se muestra lo que juntaste, que puede ser más que la meta.
