---
title: Ventas por vendedor
difficulty: facil
minutes: 12
tags:
  - groupby
  - porcentajes
summary: Suma las ventas de cada vendedor y calcula su parte del total.
tests:
  - files:
      ventas.csv: |
        fecha,vendedor,monto
        2026-03-02,Carla,45000
        2026-03-02,Andrés,23000
        2026-03-03,Beatriz,31000
        2026-03-03,Carla,28000
        2026-03-04,Andrés,19000
        2026-03-04,Beatriz,26000
        2026-03-05,Carla,52000
        2026-03-05,Andrés,36000
    out: |
      vendedor
      Carla      125000
      Andrés      78000
      Beatriz     57000
      Name: monto, dtype: int64
      vendedor
      Carla      48.1
      Andrés     30.0
      Beatriz    21.9
      Name: monto, dtype: float64
      Más vendió: Carla
  - files:
      ventas.csv: |
        fecha,vendedor,monto
        2026-04-01,Diego,10000
        2026-04-01,Elena,30000
        2026-04-02,Diego,20000
        2026-04-03,Elena,40000
    hidden: true
    out: |
      vendedor
      Elena    70000
      Diego    30000
      Name: monto, dtype: int64
      vendedor
      Elena    70.0
      Diego    30.0
      Name: monto, dtype: float64
      Más vendió: Elena
check: tokens
---

Con `ventas.csv`, suma lo que vendió cada vendedor y muéstralo de mayor a menor. Después muestra qué porcentaje del total vendió cada uno, con un decimal y en el mismo orden, y quién vendió más.

```csv file=ventas.csv
fecha,vendedor,monto
2026-03-02,Carla,45000
2026-03-02,Andrés,23000
2026-03-03,Beatriz,31000
2026-03-03,Carla,28000
2026-03-04,Andrés,19000
2026-03-04,Beatriz,26000
2026-03-05,Carla,52000
2026-03-05,Andrés,36000
```

Con ese archivo:

```output
vendedor
Carla      125000
Andrés      78000
Beatriz     57000
Name: monto, dtype: int64
vendedor
Carla      48.1
Andrés     30.0
Beatriz    21.9
Name: monto, dtype: float64
Más vendió: Carla
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
por_vendedor = ventas.groupby("vendedor")["monto"].sum().sort_values(ascending=False)
print(por_vendedor)
print((por_vendedor / por_vendedor.sum() * 100).round(1))
print("Más vendió:", por_vendedor.idxmax())
```

<!-- explicacion -->
Dividir la Series por su propia suma da la parte de cada vendedor; como la Series ya está ordenada, los porcentajes salen en el mismo orden.
