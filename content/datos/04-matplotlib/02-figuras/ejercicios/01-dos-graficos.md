---
title: Un informe en una figura
difficulty: dificil
minutes: 15
tags:
  - subplots
  - groupby
summary: Arma una figura con dos gráficos, uno por categoría y otro por día.
hints:
  - fig, (izq, der) = plt.subplots(1, 2, figsize=(9, 3.5)) crea la figura con dos ejes.
  - text: En cada eje dibuja con sus métodos, por ejemplo izq.bar(...) y der.plot(...), y ponles título con set_title.
    after: 2
  - text: Una figura con dos ejes es un solo gráfico para la comprobación. Llama a plt.show() una vez, al final.
    after: 3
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
      categoria
      bebidas      32880
      lácteos      38880
      panadería    57000
      Name: total, dtype: int64
      fecha
      2026-03-02    28950
      2026-03-03    37950
      2026-03-04    40890
      2026-03-05    20970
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
      categoria
      abarrotes    19460
      bebidas      17400
      Name: total, dtype: int64
      fecha
      2026-04-06    11530
      2026-04-07    17880
      2026-04-08     7450
      Name: total, dtype: int64
check: tokens
---

Con `ventas.csv`, arma **una** figura con dos gráficos lado a lado: a la izquierda, barras con el total vendido por categoría; a la derecha, una línea con el total vendido por día. Ponle título a cada uno y muestra la figura. Antes de mostrarla, imprime las dos Series que graficaste.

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
categoria
bebidas      32880
lácteos      38880
panadería    57000
Name: total, dtype: int64
fecha
2026-03-02    28950
2026-03-03    37950
2026-03-04    40890
2026-03-05    20970
Name: total, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
por_categoria = ventas.groupby("categoria")["total"].sum()
por_dia = ventas.groupby("fecha")["total"].sum()
print(por_categoria)
print(por_dia)

fig, (izq, der) = plt.subplots(1, 2, figsize=(9, 3.5))
izq.bar(por_categoria.index, por_categoria.values)
izq.set_title("Por categoría")
der.plot(por_dia.index, por_dia.values, marker="o")
der.set_title("Por día")
der.tick_params(axis="x", rotation=30)
fig.tight_layout()
plt.show()
```

<!-- explicacion -->
Cada eje es un gráfico independiente dentro de la misma figura, y se dibuja con sus propios métodos. `tick_params` gira las fechas para que no se monten entre ellas.

<!-- pasos -->
1. Suma el total por categoría y, aparte, por día. Muestra las dos listas.
2. Crea una figura con una fila y dos columnas: te entrega los dos gráficos.
3. En el de la izquierda dibuja las barras por categoría, y en el de la derecha, la línea por día.
4. Ponle título a cada uno y muestra la figura.

<!-- ojo -->
Es una sola figura, así que se muestra una sola vez.

<!-- pregunta -->
```quiz
question: ¿Qué va en el eje x del gráfico de la derecha?
options:
  - Las categorías
  - Las fechas
  - Los totales
answer: 1
explain: Es una línea en el tiempo, con un punto por día.
```
