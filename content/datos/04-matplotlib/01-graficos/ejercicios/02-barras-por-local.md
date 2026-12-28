---
title: Barras por local
difficulty: media
minutes: 10
tags:
  - bar
  - groupby
summary: Suma las ventas por local, muestra la tabla y grafícala con barras.
hints:
  - Calcula el total de cada fila y agrupa por local. El resultado es una Series.
  - text: plt.bar(por_local.index, por_local.values) dibuja una barra por local.
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,local,categoria,producto,unidades,precio
        2026-03-02,Centro,panadería,pan,12,1200
        2026-03-02,Centro,lácteos,leche,5,990
        2026-03-02,Norte,panadería,pan,8,1200
        2026-03-03,Norte,lácteos,queso,2,4590
        2026-03-03,Centro,lácteos,queso,3,4590
        2026-03-03,Sur,panadería,hallulla,10,1500
        2026-03-04,Norte,lácteos,leche,7,990
        2026-03-04,Centro,panadería,pan,15,1200
        2026-03-04,Norte,bebidas,café,4,3990
        2026-03-05,Sur,bebidas,jugo,6,1490
        2026-03-05,Sur,lácteos,yogur,9,450
        2026-03-05,Centro,bebidas,café,2,3990
    figures: 1
    out: |
      local
      Centro    59100
      Norte     41670
      Sur       27990
      Name: total, dtype: int64
  - files:
      ventas.csv: |
        fecha,local,categoria,producto,unidades,precio
        2026-04-06,Plaza,bebidas,té,3,1990
        2026-04-06,Plaza,abarrotes,arroz,4,1390
        2026-04-07,Puerto,abarrotes,arroz,10,1390
        2026-04-07,Plaza,bebidas,té,2,1990
        2026-04-08,Puerto,bebidas,jugo,5,1490
    hidden: true
    figures: 1
    out: |
      local
      Puerto    21350
      Plaza     15510
      Name: total, dtype: int64
check: tokens
---

Con `ventas.csv`, calcula el total vendido por cada local (unidades por precio), ordenado de mayor a menor. Muestra esa Series y un gráfico de barras con un título.

```csv file=ventas.csv
fecha,local,categoria,producto,unidades,precio
2026-03-02,Centro,panadería,pan,12,1200
2026-03-02,Centro,lácteos,leche,5,990
2026-03-02,Norte,panadería,pan,8,1200
2026-03-03,Norte,lácteos,queso,2,4590
2026-03-03,Centro,lácteos,queso,3,4590
2026-03-03,Sur,panadería,hallulla,10,1500
2026-03-04,Norte,lácteos,leche,7,990
2026-03-04,Centro,panadería,pan,15,1200
2026-03-04,Norte,bebidas,café,4,3990
2026-03-05,Sur,bebidas,jugo,6,1490
2026-03-05,Sur,lácteos,yogur,9,450
2026-03-05,Centro,bebidas,café,2,3990
```

Con ese archivo, el texto que muestra el programa es:

```output
local
Centro    59100
Norte     41670
Sur       27990
Name: total, dtype: int64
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
ventas["total"] = ventas["unidades"] * ventas["precio"]
por_local = ventas.groupby("local")["total"].sum().sort_values(ascending=False)
print(por_local)

plt.bar(por_local.index, por_local.values, color="tab:green")
plt.title("Ventas por local")
plt.ylabel("Pesos")
plt.show()
```

<!-- explicacion -->
El índice de la Series son los locales y sus valores, los totales: justo lo que `plt.bar` necesita en cada eje. Como la Series ya está ordenada, las barras quedan de mayor a menor, que es lo más fácil de leer. También sirve `por_local.plot(kind="bar")`.

<!-- pasos -->
1. Crea la columna del total y súmala por local.
2. Ordena de mayor a menor y muestra el resultado.
3. Dibuja barras con los nombres de los locales y sus totales.
4. Agrega un título y muestra el gráfico.

<!-- ojo -->
Las barras van en el mismo orden que la lista: primero el local que más vendió.

<!-- pregunta -->
```quiz
question: ¿Qué va en el eje x de este gráfico?
options:
  - Los pesos
  - Los locales
  - Las fechas
answer: 1
explain: Hay una barra por local, y su alto son los pesos.
```
