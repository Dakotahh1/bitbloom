---
title: Reclamos por área
difficulty: media
minutes: 10
tags:
  - plot de pandas
  - value_counts
summary: Cuenta los reclamos de cada área y grafícalos directo desde pandas.
hints:
  - value_counts() cuenta los reclamos de cada área, del mayor al menor.
  - text: 'Una Series tiene su propio plot: cuenta.plot(kind="barh", title="..."). Ordénala de menor a mayor para que la barra más larga quede arriba.'
    after: 2
tests:
  - files:
      reclamos.csv: |
        fecha,area
        2026-05-02,Despacho
        2026-05-02,Facturación
        2026-05-03,Despacho
        2026-05-03,Atención
        2026-05-04,Producto
        2026-05-04,Despacho
        2026-05-05,Facturación
        2026-05-05,Despacho
        2026-05-06,Atención
        2026-05-06,Facturación
        2026-05-07,Despacho
        2026-05-07,Producto
        2026-05-08,Facturación
        2026-05-08,Atención
        2026-05-09,Despacho
    figures: 1
    out: |
      area
      Despacho       6
      Facturación    4
      Atención       3
      Producto       2
      Name: count, dtype: int64
      Despacho: 40.0 % del total
  - files:
      reclamos.csv: |
        fecha,area
        2026-06-01,Bodega
        2026-06-02,Bodega
        2026-06-03,Caja
    hidden: true
    figures: 1
    out: |
      area
      Bodega    2
      Caja      1
      Name: count, dtype: int64
      Bodega: 66.7 % del total
check: tokens
---

`reclamos.csv` tiene los reclamos de una semana, con la fecha y el área a la que apuntan. Muestra cuántos reclamos recibió cada área, de más a menos, y qué porcentaje del total fue para el área con más reclamos, con un decimal.

Después grafica las cuentas con el `plot` de pandas, en barras horizontales, con la barra más larga arriba y el título `Reclamos por área`.

```csv file=reclamos.csv
fecha,area
2026-05-02,Despacho
2026-05-02,Facturación
2026-05-03,Despacho
2026-05-03,Atención
2026-05-04,Producto
2026-05-04,Despacho
2026-05-05,Facturación
2026-05-05,Despacho
2026-05-06,Atención
2026-05-06,Facturación
2026-05-07,Despacho
2026-05-07,Producto
2026-05-08,Facturación
2026-05-08,Atención
2026-05-09,Despacho
```

Con ese archivo:

```output
area
Despacho       6
Facturación    4
Atención       3
Producto       2
Name: count, dtype: int64
Despacho: 40.0 % del total
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

reclamos = pd.read_csv("reclamos.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

reclamos = pd.read_csv("reclamos.csv")
cuenta = reclamos["area"].value_counts()
print(cuenta)
print(f"{cuenta.index[0]}: {cuenta.iloc[0] / cuenta.sum() * 100:.1f} % del total")

cuenta.sort_values().plot(kind="barh", title="Reclamos por área")
plt.show()
```

<!-- explicacion -->
En un gráfico de barras horizontales, la primera barra queda abajo. Por eso se ordena de menor a mayor antes de graficar: así la más larga queda arriba, donde se lee primero.

<!-- pasos -->
1. Cuenta cuántos reclamos tiene cada área: ya sale de más a menos. Muéstralo.
2. El porcentaje es la primera cuenta dividida por la suma de todas.
3. Ordena las cuentas para el gráfico: en las barras horizontales, lo primero queda abajo.
4. Dibuja con el título que se pide y muéstralo.

<!-- ojo -->
En el gráfico, la barra más larga va arriba.

<!-- pregunta -->
```quiz
question: Hay 20 reclamos, y el área con más tiene 8. ¿Qué porcentaje es?
options:
  - "8.0 %"
  - "40.0 %"
  - "60.0 %"
answer: 1
explain: Son 8 de 20.
```
