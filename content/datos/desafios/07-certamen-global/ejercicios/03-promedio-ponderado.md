---
title: Promedio ponderado
difficulty: dificil
minutes: 25
tags:
  - merge
  - agg
  - groupby
summary: Calcula el promedio de cada estudiante ponderando sus notas por los créditos de cada ramo.
tests:
  - files:
      ramos.csv: |
        ramo,creditos
        Cálculo,6
        Programación,5
        Física,4
        Inglés,2
      notas.csv: |
        estudiante,ramo,nota
        Ana,Cálculo,5.5
        Ana,Programación,6.4
        Ana,Inglés,6.8
        Bruno,Cálculo,4.2
        Bruno,Física,4.8
        Bruno,Programación,5.1
        Carla,Física,6.1
        Carla,Cálculo,6.3
        Carla,Inglés,5.0
        Diego,Programación,3.8
        Diego,Inglés,4.5
    out: |
      estudiante
      Ana      6.05
      Carla    6.02
      Bruno    4.66
      Diego    4.00
      dtype: float64
      Mejor promedio: Ana
  - files:
      ramos.csv: |
        ramo,creditos
        A,1
        B,3
      notas.csv: |
        estudiante,ramo,nota
        Eva,A,7.0
        Eva,B,4.0
        Iván,B,5.0
    hidden: true
    out: |
      estudiante
      Iván    5.00
      Eva     4.75
      dtype: float64
      Mejor promedio: Iván
check: tokens
---

`ramos.csv` tiene los créditos de cada ramo y `notas.csv` la nota final de cada estudiante en los ramos que cursó. En un promedio ponderado, cada nota pesa según los créditos de su ramo: se suma cada nota por sus créditos y se divide por el total de créditos cursados.

Muestra el promedio ponderado de cada estudiante con dos decimales, del más alto al más bajo, y después quién tiene el mejor.

```csv file=ramos.csv
ramo,creditos
Cálculo,6
Programación,5
Física,4
Inglés,2
```

```csv file=notas.csv
estudiante,ramo,nota
Ana,Cálculo,5.5
Ana,Programación,6.4
Ana,Inglés,6.8
Bruno,Cálculo,4.2
Bruno,Física,4.8
Bruno,Programación,5.1
Carla,Física,6.1
Carla,Cálculo,6.3
Carla,Inglés,5.0
Diego,Programación,3.8
Diego,Inglés,4.5
```

Con esos archivos:

```output
estudiante
Ana      6.05
Carla    6.02
Bruno    4.66
Diego    4.00
dtype: float64
Mejor promedio: Ana
```

<!-- plantilla -->
```python
import pandas as pd

ramos = pd.read_csv("ramos.csv")
notas = pd.read_csv("notas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ramos = pd.read_csv("ramos.csv")
notas = pd.read_csv("notas.csv")
todo = notas.merge(ramos, on="ramo")
todo["puntos"] = todo["nota"] * todo["creditos"]

suma = todo.groupby("estudiante").agg(puntos=("puntos", "sum"), creditos=("creditos", "sum"))
promedio = (suma["puntos"] / suma["creditos"]).round(2).sort_values(ascending=False)
print(promedio)
print("Mejor promedio:", promedio.idxmax())
```

<!-- explicacion -->
Promediar las notas directamente daría el mismo peso a Inglés, de 2 créditos, que a Cálculo, de 6. Con `merge` cada nota recibe los créditos de su ramo, y la agregación con nombre suma en una sola tabla los puntos y los créditos de cada estudiante.
