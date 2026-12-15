---
title: Consumo de agua
difficulty: media
minutes: 15
tags:
  - quantile
  - IQR
  - atípicos
summary: Encuentra los departamentos con un consumo de agua fuera de lo normal.
tests:
  - files:
      agua.csv: |
        depto,m3
        101,14.2
        102,12.8
        103,15.1
        104,0.4
        201,13.5
        202,16.0
        203,41.7
        204,14.8
        301,12.1
        302,15.6
        303,13.9
        304,17.2
    out: |
      Mediana: 14.50
      Q1: 13.32  Q3: 15.70
      Límites: 9.76 y 19.26
         depto    m3
      6    203  41.7
      3    104   0.4
  - files:
      agua.csv: |
        depto,m3
        11,10.0
        12,11.0
        13,12.0
        14,13.0
        15,14.0
    hidden: true
    out: |
      Mediana: 12.00
      Q1: 11.00  Q3: 13.00
      Límites: 8.00 y 16.00
      Sin atípicos
  - files:
      agua.csv: |
        depto,m3
        1,9.5
        2,10.2
        3,30.0
        4,10.8
        5,11.1
        6,9.9
        7,29.0
        8,10.4
    hidden: true
    out: |
      Mediana: 10.60
      Q1: 10.12  Q3: 15.57
      Límites: 1.95 y 23.75
         depto    m3
      2      3  30.0
      6      7  29.0
check: tokens
---

`agua.csv` tiene el consumo de agua del mes de cada departamento de un edificio, en metros cúbicos. Un consumo muy alto puede ser una filtración, y uno muy bajo, un departamento vacío.

Con la regla del rango intercuartílico, muestra la mediana, el primer y el tercer cuartil y los dos límites, todos con dos decimales. Después muestra los departamentos atípicos con su consumo, ordenados de mayor a menor consumo, o `Sin atípicos` si no hay ninguno.

```csv file=agua.csv
depto,m3
101,14.2
102,12.8
103,15.1
104,0.4
201,13.5
202,16.0
203,41.7
204,14.8
301,12.1
302,15.6
303,13.9
304,17.2
```

Con ese archivo:

```output
Mediana: 14.50
Q1: 13.32  Q3: 15.70
Límites: 9.76 y 19.26
   depto    m3
6    203  41.7
3    104   0.4
```

<!-- plantilla -->
```python
import pandas as pd

agua = pd.read_csv("agua.csv")

```

<!-- solucion -->
```python
import pandas as pd

agua = pd.read_csv("agua.csv")
q1 = agua["m3"].quantile(0.25)
q3 = agua["m3"].quantile(0.75)
iqr = q3 - q1
bajo = q1 - 1.5 * iqr
alto = q3 + 1.5 * iqr
print(f"Mediana: {agua['m3'].median():.2f}")
print(f"Q1: {q1:.2f}  Q3: {q3:.2f}")
print(f"Límites: {bajo:.2f} y {alto:.2f}")

atipicos = agua[(agua["m3"] < bajo) | (agua["m3"] > alto)]
if len(atipicos) == 0:
    print("Sin atípicos")
else:
    print(atipicos.sort_values("m3", ascending=False))
```

<!-- explicacion -->
Los límites se calculan con los cuartiles, que casi no se mueven por los valores extremos: por eso la regla detecta a la vez la filtración del 203 y el departamento vacío del 104. Con el promedio y la desviación, esos dos valores habrían agrandado la desviación y quedado más cerca de pasar como normales.
