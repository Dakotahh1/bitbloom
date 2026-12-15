---
title: Tramos y escala
difficulty: media
minutes: 15
tags:
  - cut
  - escalar
summary: Agrupa a los clientes por tramo de edad y lleva su gasto a una escala de 0 a 1.
tests:
  - files:
      clientes.csv: |
        id,edad,gasto
        1,22,35000
        2,35,82000
        3,51,64000
        4,19,21000
        5,44,97000
        6,63,48000
        7,29,56000
        8,38,71000
    out: |2
         id   tramo  gasto_01
      0   1   joven      0.18
      1   2  adulto      0.80
      2   3   mayor      0.57
      3   4   joven      0.00
      4   5  adulto      1.00
      5   6   mayor      0.36
      6   7   joven      0.46
      7   8  adulto      0.66
      tramo
      joven     0.21
      adulto    0.82
      mayor     0.46
      Name: gasto_01, dtype: float64
  - files:
      clientes.csv: |
        id,edad,gasto
        1,25,10000
        2,40,30000
        3,60,20000
    hidden: true
    out: |2
         id   tramo  gasto_01
      0   1   joven       0.0
      1   2  adulto       1.0
      2   3   mayor       0.5
      tramo
      joven     0.0
      adulto    1.0
      mayor     0.5
      Name: gasto_01, dtype: float64
check: tokens
---

`clientes.csv` tiene la edad y el gasto del último mes de los clientes de una tienda. Agrega una columna `tramo` que clasifique la edad en `joven` (de 18 a 30 años), `adulto` (de 31 a 45) o `mayor` (de 46 a 65). Agrega otra, `gasto_01`, con el gasto llevado a una escala de 0 a 1 por mínimo y máximo, con dos decimales.

Muestra la tabla con las columnas `id`, `tramo` y `gasto_01`, y después el promedio de `gasto_01` por tramo, con dos decimales.

```csv file=clientes.csv
id,edad,gasto
1,22,35000
2,35,82000
3,51,64000
4,19,21000
5,44,97000
6,63,48000
7,29,56000
8,38,71000
```

Con ese archivo:

```output
   id   tramo  gasto_01
0   1   joven      0.18
1   2  adulto      0.80
2   3   mayor      0.57
3   4   joven      0.00
4   5  adulto      1.00
5   6   mayor      0.36
6   7   joven      0.46
7   8  adulto      0.66
tramo
joven     0.21
adulto    0.82
mayor     0.46
Name: gasto_01, dtype: float64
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
clientes["tramo"] = pd.cut(clientes["edad"], bins=[17, 30, 45, 65], labels=["joven", "adulto", "mayor"])
g = clientes["gasto"]
clientes["gasto_01"] = ((g - g.min()) / (g.max() - g.min())).round(2)
print(clientes[["id", "tramo", "gasto_01"]])
print(clientes.groupby("tramo")["gasto_01"].mean().round(2))
```

<!-- explicacion -->
Los intervalos de `pd.cut` incluyen el borde derecho y no el izquierdo, así que `bins=[17, 30, 45, 65]` arma de 18 a 30, de 31 a 45 y de 46 a 65. En la escala de 0 a 1, el menor gasto queda en 0 y el mayor en 1, y el resto se ubica en proporción entre ellos.
