---
title: Gráficos desde pandas
minutes: 14
---

Las Series y los DataFrames tienen un método `plot` que llama a matplotlib por ti: toma el índice como eje x, pone nombres a los ejes y agrega la leyenda.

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

El caso más común es graficar el resultado de un `groupby`:

```python run
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
por_local = ventas.groupby("local")["total"].sum().sort_values()
por_local.plot(kind="barh", title="Ventas por local")
plt.xlabel("Pesos")
plt.show()
```

`kind` elige el gráfico: `"line"` (el normal), `"bar"`, `"barh"`, `"hist"`, `"box"`, `"scatter"` y otros.

```pip
idea: Si el gráfico sale raro, muestra primero la tabla. Casi siempre el problema está en los datos, y no en el dibujo.
question: por_local tiene los locales en el índice. ¿Qué dibuja por_local.plot(), sin nada más?
options:
  - Barras
  - Una línea
  - Un histograma
answer: 1
explain: Sin kind siempre es una línea. Para barras hay que pedirlo.
```

## Un DataFrame con varias columnas

Si el DataFrame tiene varias columnas numéricas, `plot` dibuja una serie por columna. Una tabla dinámica queda lista para un gráfico de barras agrupadas:

```python run
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
tabla = pd.pivot_table(ventas, values="unidades", index="local", columns="categoria",
                       aggfunc="sum", fill_value=0)
tabla.plot(kind="bar", rot=0, title="Unidades por local y categoría")
plt.ylabel("Unidades")
plt.show()
```

`rot=0` deja horizontales los nombres del eje x. Con `stacked=True`, las barras de cada local se apilan en una sola.

```pip
idea: Cada fila de la tabla es un grupo de barras, y cada columna, un color. Si lo quieres al revés, cambia lo que va en index y en columns.
```

Para la dispersión, indica qué columna va en cada eje:

```python run
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas.plot(kind="scatter", x="precio", y="unidades", title="Precio y unidades")
plt.show()
```

## Dibujar en un eje que ya existe

`plot` acepta `ax=`, así que puedes combinar gráficos de pandas en una figura con varios ejes:

```python run
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]

fig, (izq, der) = plt.subplots(1, 2, figsize=(9, 3.5))
ventas.groupby("categoria")["total"].sum().plot(kind="bar", ax=izq, rot=0, title="Por categoría")
ventas.groupby("fecha")["total"].sum().plot(ax=der, marker="o", rot=30, title="Por día")
fig.tight_layout()
plt.show()
```

```quiz
question: ¿Qué toma pandas como eje x cuando llamas a una_serie.plot()?
options:
  - El índice de la Series
  - Los valores de la Series
  - Las posiciones 0, 1, 2...
answer: 0
explain: El índice es el eje x y los valores son el eje y. Por eso el resultado de un groupby, que tiene los grupos como índice, se grafica directo.
```
