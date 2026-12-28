---
title: Entregas atípicas
difficulty: media
minutes: 12
tags:
  - quantile
  - outliers
summary: Encuentra los pedidos atípicos con la regla del rango intercuartílico.
hints:
  - Calcula q1 y q3 con quantile(0.25) y quantile(0.75), y el rango como q3 - q1.
  - text: Los límites son q1 - 1.5 * rango y q3 + 1.5 * rango. Filtra con una máscara que use | entre las dos condiciones.
    after: 2
  - text: Si el filtro no deja filas, len(atipicos) es 0 y no hay que mostrar la tabla.
    after: 3
tests:
  - files:
      entregas.csv: |
        pedido,minutos
        P01,22
        P02,25
        P03,19
        P04,31
        P05,27
        P06,24
        P07,75
        P08,21
        P09,26
        P10,23
        P11,28
        P12,20
    out: |
      Q1: 21.75
      Q3: 27.25
      Límites: 13.5 y 35.5
      Atípicos: 1
        pedido  minutos
      6    P07       75
  - files:
      entregas.csv: |
        pedido,minutos
        Q1,30
        Q2,32
        Q3,29
        Q4,31
        Q5,33
    hidden: true
    out: |
      Q1: 30.0
      Q3: 32.0
      Límites: 27.0 y 35.0
      Atípicos: 0
  - files:
      entregas.csv: |
        pedido,minutos
        R1,40
        R2,42
        R3,41
        R4,2
        R5,43
        R6,39
        R7,120
    hidden: true
    out: |
      Q1: 39.5
      Q3: 42.5
      Límites: 35.0 y 47.0
      Atípicos: 2
        pedido  minutos
      3     R4        2
      6     R7      120
check: tokens
---

`entregas.csv` tiene cuánto demoró cada pedido de un reparto, en minutos. Calcula el primer y el tercer cuartil, y con la regla del rango intercuartílico los límites para un valor atípico. Muestra los cuartiles, los límites y cuántos pedidos son atípicos. Si hay alguno, muestra también sus filas.

```csv file=entregas.csv
pedido,minutos
P01,22
P02,25
P03,19
P04,31
P05,27
P06,24
P07,75
P08,21
P09,26
P10,23
P11,28
P12,20
```

Con ese archivo:

```output
Q1: 21.75
Q3: 27.25
Límites: 13.5 y 35.5
Atípicos: 1
  pedido  minutos
6    P07       75
```

<!-- plantilla -->
```python
import pandas as pd

entregas = pd.read_csv("entregas.csv")

```

<!-- solucion -->
```python
import pandas as pd

entregas = pd.read_csv("entregas.csv")
minutos = entregas["minutos"]
q1 = minutos.quantile(0.25)
q3 = minutos.quantile(0.75)
rango = q3 - q1
bajo = q1 - 1.5 * rango
alto = q3 + 1.5 * rango
print("Q1:", q1)
print("Q3:", q3)
print("Límites:", bajo, "y", alto)

atipicos = entregas[(minutos < bajo) | (minutos > alto)]
print("Atípicos:", len(atipicos))
if len(atipicos) > 0:
    print(atipicos)
```

<!-- explicacion -->
El pedido de 75 minutos queda muy por encima del límite superior. Antes de sacarlo de un análisis habría que averiguar qué pasó: puede ser un error al registrarlo o una entrega que de verdad se atrasó.

<!-- pasos -->
1. Calcula el primer y el tercer cuartil de los minutos, y la distancia entre ellos.
2. Los límites están a una vez y media esa distancia: uno bajo el primer cuartil y otro sobre el tercero.
3. Muestra los cuartiles y los límites.
4. Filtra los pedidos que quedan fuera y muestra cuántos son.
5. Si hay alguno, muestra sus filas.

<!-- ojo -->
Un pedido también puede ser atípico por demorar muy poco.

<!-- pregunta -->
```quiz
question: Los cuartiles son 10 y 20. ¿Cuál es el límite de arriba?
options:
  - "25"
  - "30"
  - "35"
answer: 2
explain: La distancia es 10, y una vez y media son 15.
```
