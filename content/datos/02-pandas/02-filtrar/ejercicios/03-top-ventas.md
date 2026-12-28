---
title: Las tres ventas más grandes
difficulty: facil
minutes: 8
tags:
  - nlargest
  - reset_index
summary: Encuentra las tres ventas de mayor total y muéstralas numeradas desde 0.
hints:
  - Calcula la columna total y usa nlargest(3, "total").
  - text: Para numerar desde 0, usa reset_index(drop=True) sobre el resultado.
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-03-02,Centro,pan,12,1200
        2026-03-02,Centro,leche,5,990
        2026-03-02,Norte,pan,8,1200
        2026-03-03,Norte,queso,2,4590
        2026-03-03,Centro,queso,3,4590
        2026-03-04,Norte,leche,7,990
        2026-03-04,Centro,pan,15,1200
        2026-03-04,Norte,café,4,3990
    out: |2
              fecha   local  total
      0  2026-03-04  Centro  18000
      1  2026-03-04   Norte  15960
      2  2026-03-02  Centro  14400
  - files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-05-10,Sur,té,3,1990
        2026-05-10,Sur,azúcar,1,1350
        2026-05-11,Sur,té,6,1990
        2026-05-11,Norte,café,2,3990
        2026-05-12,Sur,harina,10,1100
    hidden: true
    out: |2
              fecha  local  total
      0  2026-05-11    Sur  11940
      1  2026-05-12    Sur  11000
      2  2026-05-11  Norte   7980
check: tokens
---

Con `ventas.csv`, muestra la fecha, el local y el total de las tres ventas con mayor total (unidades por precio), de mayor a menor y numeradas desde 0.

```csv file=ventas.csv
fecha,local,producto,unidades,precio
2026-03-02,Centro,pan,12,1200
2026-03-02,Centro,leche,5,990
2026-03-02,Norte,pan,8,1200
2026-03-03,Norte,queso,2,4590
2026-03-03,Centro,queso,3,4590
2026-03-04,Norte,leche,7,990
2026-03-04,Centro,pan,15,1200
2026-03-04,Norte,café,4,3990
```

Con ese archivo, la salida es:

```output
        fecha   local  total
0  2026-03-04  Centro  18000
1  2026-03-04   Norte  15960
2  2026-03-02  Centro  14400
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
ventas["total"] = ventas["unidades"] * ventas["precio"]
top = ventas.nlargest(3, "total").reset_index(drop=True)
print(top[["fecha", "local", "total"]])
```

<!-- explicacion -->
`nlargest` ordena y corta en un paso; `sort_values("total", ascending=False).head(3)` da lo mismo. Sin `reset_index(drop=True)`, las filas mostrarían sus etiquetas originales.

<!-- pasos -->
1. Crea la columna del total.
2. Quédate con las tres filas de mayor total.
3. Vuelve a numerar las filas desde 0, sin guardar la numeración vieja.
4. Muestra solo las tres columnas que se piden.

<!-- ojo -->
En la tabla no se muestra el producto.

<!-- pregunta -->
```quiz
question: ¿Cuál de estas ventas es la mayor?
options:
  - "15 jugos de $500"
  - "9 panes de $1000"
  - "3 quesos de $4000"
answer: 2
explain: Son $7500, $9000 y $12000. Manda el total, y no las unidades.
```
