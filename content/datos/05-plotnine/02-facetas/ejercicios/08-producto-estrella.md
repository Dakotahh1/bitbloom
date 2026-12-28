---
title: Producto estrella por región
difficulty: dificil
minutes: 15
tags:
  - groupby
  - drop_duplicates
  - coord_flip
  - facet_wrap
summary: Encuentra el producto más vendido de cada región y grafica todas las regiones con barras horizontales.
hints:
  - 'Agrupa por región y producto, suma las unidades y usa reset_index(). Ordenada de mayor a menor, la primera fila de cada región es su estrella: drop_duplicates(subset="region") se queda con ella.'
  - text: Para el gráfico, geom_col con x="producto" e y="unidades", más coord_flip() y facet_wrap("region").
    after: 2
tests:
  - files:
      ventas.csv: |
        region,producto,unidades
        Norte,Té,30
        Norte,Café,55
        Norte,Jugo,20
        Sur,Té,45
        Sur,Café,25
        Sur,Jugo,35
        Norte,Café,15
        Sur,Té,10
        Centro,Té,22
        Centro,Café,38
        Centro,Jugo,41
        Centro,Jugo,9
    figures: 1
    out: |2
         region producto  unidades
      1  Centro     Jugo        50
      3   Norte     Café        70
      8     Sur       Té        55
  - files:
      ventas.csv: |
        region,producto,unidades
        Este,Pan,5
        Este,Leche,9
        Oeste,Pan,7
        Oeste,Leche,2
    hidden: true
    figures: 1
    out: |2
        region producto  unidades
      0   Este    Leche         9
      3  Oeste      Pan         7
check: tokens
---

`ventas.csv` tiene ventas de tres productos en tres regiones; un mismo producto puede aparecer más de una vez en una región. Suma las unidades de cada producto en cada región y muestra el producto más vendido de cada región, con sus unidades, con las regiones en orden alfabético.

Después dibuja con plotnine las unidades de cada producto con barras horizontales, un panel por región, el tema `theme_minimal` y el título `Unidades por región`.

```csv file=ventas.csv
region,producto,unidades
Norte,Té,30
Norte,Café,55
Norte,Jugo,20
Sur,Té,45
Sur,Café,25
Sur,Jugo,35
Norte,Café,15
Sur,Té,10
Centro,Té,22
Centro,Café,38
Centro,Jugo,41
Centro,Jugo,9
```

Con ese archivo:

```output
   region producto  unidades
1  Centro     Jugo        50
3   Norte     Café        70
8     Sur       Té        55
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, coord_flip, facet_wrap, theme_minimal, labs

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, coord_flip, facet_wrap, theme_minimal, labs

ventas = pd.read_csv("ventas.csv")
tabla = ventas.groupby(["region", "producto"])["unidades"].sum().reset_index()

estrellas = tabla.sort_values("unidades", ascending=False).drop_duplicates(subset="region")
print(estrellas.sort_values("region"))

p = (
    ggplot(tabla, aes(x="producto", y="unidades"))
    + geom_col()
    + coord_flip()
    + facet_wrap("region")
    + theme_minimal()
    + labs(title="Unidades por región")
)
p.show()
```

<!-- explicacion -->
Primero se suma, porque algunos productos aparecen dos veces en la misma región, como Café en el Norte. Ordenar de mayor a menor deja primera, en cada región, la fila con más unidades, y `drop_duplicates` conserva justamente la primera aparición de cada región.

<!-- pasos -->
1. Agrupa por región y por producto, suma las unidades y devuelve los grupos a columnas.
2. Ordena de más a menos unidades y quédate con la primera fila de cada región.
3. Muestra esas filas, con las regiones en orden alfabético.
4. Dibuja las barras con la tabla completa y da vuelta los ejes.
5. Suma los paneles por región, el tema y el título.

<!-- ojo -->
El gráfico lleva todos los productos, y no solo los más vendidos.

<!-- pregunta -->
```quiz
question: En una región se venden 30 tés, 25 cafés y después 20 cafés más. ¿Cuál es el producto más vendido?
options:
  - El té
  - El café
  - Empatan
answer: 1
explain: El café suma 45 entre sus dos ventas.
```
