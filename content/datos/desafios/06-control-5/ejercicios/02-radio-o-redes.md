---
title: Radio o redes
difficulty: media
minutes: 15
tags:
  - corr
  - idxmax
summary: Decide qué canal de publicidad acompaña más a las ventas.
tests:
  - files:
      campanas.csv: |
        semana,radio,redes,ventas
        1,120,80,410
        2,90,150,520
        3,150,60,390
        4,60,200,610
        5,110,120,480
        6,80,90,400
        7,140,170,590
        8,70,110,450
        9,130,140,540
        10,100,60,370
    out: |2
              radio  redes  ventas
      radio    1.00  -0.29   -0.11
      redes   -0.29   1.00    0.98
      ventas  -0.11   0.98    1.00
      Más relacionado con las ventas: redes (0.98)
  - files:
      campanas.csv: |
        semana,radio,redes,ventas
        1,100,10,200
        2,200,30,300
        3,300,20,400
        4,400,40,500
    hidden: true
    out: |2
              radio  redes  ventas
      radio     1.0    0.8     1.0
      redes     0.8    1.0     0.8
      ventas    1.0    0.8     1.0
      Más relacionado con las ventas: radio (1.0)
check: tokens
---

`campanas.csv` tiene, para diez semanas, cuánto se gastó en publicidad por radio y por redes sociales, en miles de pesos, y cuánto se vendió. Muestra la matriz de correlación de las tres columnas de montos, con dos decimales. Después muestra el canal cuya correlación con las ventas es mayor, con ese valor.

```csv file=campanas.csv
semana,radio,redes,ventas
1,120,80,410
2,90,150,520
3,150,60,390
4,60,200,610
5,110,120,480
6,80,90,400
7,140,170,590
8,70,110,450
9,130,140,540
10,100,60,370
```

Con ese archivo:

```output
        radio  redes  ventas
radio    1.00  -0.29   -0.11
redes   -0.29   1.00    0.98
ventas  -0.11   0.98    1.00
Más relacionado con las ventas: redes (0.98)
```

<!-- plantilla -->
```python
import pandas as pd

campanas = pd.read_csv("campanas.csv")

```

<!-- solucion -->
```python
import pandas as pd

campanas = pd.read_csv("campanas.csv")
matriz = campanas[["radio", "redes", "ventas"]].corr().round(2)
print(matriz)

con_ventas = matriz["ventas"].drop("ventas")
canal = con_ventas.idxmax()
print(f"Más relacionado con las ventas: {canal} ({con_ventas[canal]})")
```

<!-- explicacion -->
La columna `ventas` de la matriz tiene la correlación de cada variable con las ventas, incluida la de las ventas consigo mismas, que siempre es 1. Por eso se saca antes de buscar el máximo. La semana se deja fuera: es un número de orden, no una medida.
