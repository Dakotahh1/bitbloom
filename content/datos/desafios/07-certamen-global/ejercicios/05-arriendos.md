---
title: Arriendos
difficulty: dificil
minutes: 30
tags:
  - atípicos
  - corr
  - groupby
summary: Quita los arriendos atípicos y mide cuánto cambia la relación entre tamaño y precio.
tests:
  - files:
      arriendos.csv: |
        comuna,m2,precio
        Viña del Mar,45,420
        Viña del Mar,60,520
        Viña del Mar,75,640
        Viña del Mar,90,760
        Valparaíso,40,330
        Valparaíso,55,430
        Valparaíso,70,520
        Valparaíso,18,610
        Concón,65,700
        Concón,80,820
        Concón,100,980
        Concón,250,900
        Quilpué,50,350
        Quilpué,70,460
    out: |
      Atípicos quitados: 2
      Correlación antes: 0.63
      Correlación después: 0.91
      comuna
      Concón          10.3
      Viña del Mar     8.7
      Valparaíso       7.8
      Quilpué          6.8
      Name: precio_m2, dtype: float64
  - files:
      arriendos.csv: |
        comuna,m2,precio
        A,40,400
        A,50,520
        A,60,590
        B,70,700
        B,80,810
        B,90,880
    hidden: true
    out: |
      Atípicos quitados: 0
      Correlación antes: 1.00
      Correlación después: 1.00
      comuna
      A    10.1
      B    10.0
      Name: precio_m2, dtype: float64
check: tokens
---

`arriendos.csv` tiene departamentos en arriendo: la comuna, los metros cuadrados y el precio mensual en miles de pesos. Calcula el precio por metro cuadrado de cada uno y quita los atípicos en esa columna con la regla del rango intercuartílico.

Muestra cuántos departamentos quitaste y la correlación de Pearson entre los metros cuadrados y el precio, con dos decimales, antes y después de quitarlos. Termina con el precio promedio por metro cuadrado de cada comuna, ya sin atípicos, con un decimal y de la más cara a la más barata.

```csv file=arriendos.csv
comuna,m2,precio
Viña del Mar,45,420
Viña del Mar,60,520
Viña del Mar,75,640
Viña del Mar,90,760
Valparaíso,40,330
Valparaíso,55,430
Valparaíso,70,520
Valparaíso,18,610
Concón,65,700
Concón,80,820
Concón,100,980
Concón,250,900
Quilpué,50,350
Quilpué,70,460
```

Con ese archivo:

```output
Atípicos quitados: 2
Correlación antes: 0.63
Correlación después: 0.91
comuna
Concón          10.3
Viña del Mar     8.7
Valparaíso       7.8
Quilpué          6.8
Name: precio_m2, dtype: float64
```

<!-- plantilla -->
```python
import pandas as pd

arriendos = pd.read_csv("arriendos.csv")

```

<!-- solucion -->
```python
import pandas as pd

arriendos = pd.read_csv("arriendos.csv")
arriendos["precio_m2"] = arriendos["precio"] / arriendos["m2"]
q1 = arriendos["precio_m2"].quantile(0.25)
q3 = arriendos["precio_m2"].quantile(0.75)
iqr = q3 - q1
normales = arriendos[arriendos["precio_m2"].between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)]

print("Atípicos quitados:", len(arriendos) - len(normales))
print(f"Correlación antes: {arriendos['m2'].corr(arriendos['precio']):.2f}")
print(f"Correlación después: {normales['m2'].corr(normales['precio']):.2f}")
por_comuna = normales.groupby("comuna")["precio_m2"].mean().round(1)
print(por_comuna.sort_values(ascending=False))
```

<!-- explicacion -->
El estudio de 18 m² y el departamento de 250 m² tienen precios por metro cuadrado muy lejos del resto, y cada uno tira la correlación hacia abajo porque se aleja de la recta que siguen los demás. Sin ellos, la relación entre tamaño y precio aparece casi perfecta. `between` incluye los dos límites, igual que la regla.
