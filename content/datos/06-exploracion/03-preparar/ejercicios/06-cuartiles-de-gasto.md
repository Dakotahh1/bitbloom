---
title: Cuartiles de gasto
difficulty: media
minutes: 10
tags:
  - qcut
  - groupby
summary: Reparte a los clientes en cuatro grupos del mismo tamaño según su gasto.
hints:
  - pd.qcut(gasto, 4, labels=[...]) elige los bordes para que los cuatro grupos tengan la misma cantidad de clientes.
  - text: Agrupa por la columna nueva para calcular el gasto promedio de cada grupo.
    after: 2
tests:
  - files:
      clientes.csv: |
        cliente,gasto
        1,12000
        2,45000
        3,8000
        4,31000
        5,67000
        6,22000
        7,15000
        8,54000
        9,38000
        10,9500
        11,27000
        12,81000
    out: |2
          cliente  gasto       grupo
      0         1  12000        bajo
      1         2  45000  medio alto
      2         3   8000        bajo
      3         4  31000  medio alto
      4         5  67000        alto
      5         6  22000  medio bajo
      6         7  15000  medio bajo
      7         8  54000        alto
      8         9  38000  medio alto
      9        10   9500        bajo
      10       11  27000  medio bajo
      11       12  81000        alto
      grupo
      bajo          3
      medio bajo    3
      medio alto    3
      alto          3
      Name: count, dtype: int64
      grupo
      bajo           9833.0
      medio bajo    21333.0
      medio alto    38000.0
      alto          67333.0
      Name: gasto, dtype: float64
  - files:
      clientes.csv: |
        cliente,gasto
        1,10
        2,20
        3,30
        4,40
        5,50
        6,60
        7,70
        8,80
    hidden: true
    out: |2
         cliente  gasto       grupo
      0        1     10        bajo
      1        2     20        bajo
      2        3     30  medio bajo
      3        4     40  medio bajo
      4        5     50  medio alto
      5        6     60  medio alto
      6        7     70        alto
      7        8     80        alto
      grupo
      bajo          2
      medio bajo    2
      medio alto    2
      alto          2
      Name: count, dtype: int64
      grupo
      bajo          15.0
      medio bajo    35.0
      medio alto    55.0
      alto          75.0
      Name: gasto, dtype: float64
check: tokens
---

`clientes.csv` tiene el gasto del último mes de cada cliente de una tienda. Reparte a los clientes en cuatro grupos con la misma cantidad cada uno, según su gasto, con los nombres `bajo`, `medio bajo`, `medio alto` y `alto`. Muestra la tabla con la columna nueva, cuántos clientes quedaron en cada grupo, en el orden de los grupos, y el gasto promedio de cada grupo, redondeado a la unidad.

```csv file=clientes.csv
cliente,gasto
1,12000
2,45000
3,8000
4,31000
5,67000
6,22000
7,15000
8,54000
9,38000
10,9500
11,27000
12,81000
```

Con ese archivo:

```output
    cliente  gasto       grupo
0         1  12000        bajo
1         2  45000  medio alto
2         3   8000        bajo
3         4  31000  medio alto
4         5  67000        alto
5         6  22000  medio bajo
6         7  15000  medio bajo
7         8  54000        alto
8         9  38000  medio alto
9        10   9500        bajo
10       11  27000  medio bajo
11       12  81000        alto
grupo
bajo          3
medio bajo    3
medio alto    3
alto          3
Name: count, dtype: int64
grupo
bajo           9833.0
medio bajo    21333.0
medio alto    38000.0
alto          67333.0
Name: gasto, dtype: float64
```

<!-- plantilla -->
```python
import pandas as pd

clientes = pd.read_csv("clientes.csv")

```

<!-- solucion -->
```python
import pandas as pd

clientes = pd.read_csv("clientes.csv")
clientes["grupo"] = pd.qcut(clientes["gasto"], 4, labels=["bajo", "medio bajo", "medio alto", "alto"])
print(clientes)
print(clientes["grupo"].value_counts(sort=False))
print(clientes.groupby("grupo")["gasto"].mean().round())
```

<!-- explicacion -->
Con `pd.cut` habría que elegir los bordes a mano, y los grupos podrían quedar muy desparejos. `pd.qcut` usa los cuartiles como bordes, así que cada grupo tiene la cuarta parte de los clientes, sea cual sea el rango de gastos.

<!-- pasos -->
1. Reparte los gastos en cuatro grupos con la misma cantidad de clientes, con sus nombres de menor a mayor.
2. Guarda esa columna y muestra la tabla.
3. Cuenta cuántos hay en cada grupo, sin cambiar el orden.
4. Agrupa por esa columna, saca el promedio del gasto y redondéalo.

<!-- ojo -->
La tabla se muestra en el orden del archivo, y no por grupo.

<!-- pregunta -->
```quiz
question: Hay 20 clientes. ¿Cuántos quedan en el grupo «alto»?
options:
  - "4"
  - "5"
  - Depende de cuánto gasten
answer: 1
explain: Son cuatro grupos con la misma cantidad.
```
