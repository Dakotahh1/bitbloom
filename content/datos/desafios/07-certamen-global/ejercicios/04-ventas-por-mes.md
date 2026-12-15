---
title: Ventas por mes
difficulty: media
minutes: 20
tags:
  - fechas
  - groupby
  - gráfico
summary: Suma las ventas de cada mes y grafícalas con barras.
tests:
  - files:
      ventas.csv: |
        fecha,monto
        2026-01-05,12000
        2026-01-18,8500
        2026-01-27,15200
        2026-02-03,9800
        2026-02-14,22400
        2026-02-25,7100
        2026-03-02,13300
        2026-03-11,11800
        2026-03-29,16900
        2026-04-07,6400
        2026-04-19,9900
    figures: 1
    out: |
      mes
      1    35700
      2    39300
      3    42000
      4    16300
      Name: monto, dtype: int64
      Mejor mes: 3 (42000)
  - files:
      ventas.csv: |
        fecha,monto
        2026-05-02,1000
        2026-06-10,3000
        2026-06-20,500
    hidden: true
    figures: 1
    out: |
      mes
      5    1000
      6    3500
      Name: monto, dtype: int64
      Mejor mes: 6 (3500)
check: tokens
---

`ventas.csv` tiene las ventas de una tienda con su fecha. Convierte la fecha, suma las ventas de cada mes y muéstralas. Después muestra el mes con más ventas, con su número y su total.

Termina con un gráfico de barras de las ventas por mes, con el título `Ventas por mes`. Puedes hacerlo con matplotlib, con pandas o con plotnine.

```csv file=ventas.csv
fecha,monto
2026-01-05,12000
2026-01-18,8500
2026-01-27,15200
2026-02-03,9800
2026-02-14,22400
2026-02-25,7100
2026-03-02,13300
2026-03-11,11800
2026-03-29,16900
2026-04-07,6400
2026-04-19,9900
```

Con ese archivo:

```output
mes
1    35700
2    39300
3    42000
4    16300
Name: monto, dtype: int64
Mejor mes: 3 (42000)
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas["fecha"] = pd.to_datetime(ventas["fecha"])
ventas["mes"] = ventas["fecha"].dt.month
por_mes = ventas.groupby("mes")["monto"].sum()
print(por_mes)
mejor = por_mes.idxmax()
print(f"Mejor mes: {mejor} ({por_mes[mejor]})")

por_mes.plot(kind="bar", rot=0, title="Ventas por mes")
plt.show()
```

<!-- explicacion -->
`.dt.month` saca el número del mes de cada fecha, y desde ahí es un `groupby` como cualquier otro. La Series que resulta se grafica directo con `plot(kind="bar")`, con los meses en el eje x.
