---
title: Metas por categoría
difficulty: dificil
minutes: 18
tags:
  - merge
  - groupby
  - reset_index
summary: Junta tres tablas para comparar las ventas de cada categoría con su meta.
hints:
  - Primero une las ventas con los productos para tener el precio y la categoría de cada venta, y calcula el total.
  - text: Agrupa por categoría, vuelve la categoría a columna con reset_index() y une ese resumen con las metas.
    after: 2
tests:
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-03-02,P1,12
        2026-03-02,P3,4
        2026-03-03,P2,20
        2026-03-03,P4,6
        2026-03-04,P1,8
        2026-03-04,P5,15
        2026-03-05,P3,3
        2026-03-05,P6,10
        2026-03-06,P2,14
        2026-03-06,P4,5
      productos.csv: |
        codigo,nombre,categoria,precio
        P1,Arroz,abarrotes,1290
        P2,Leche,lácteos,990
        P3,Queso,lácteos,4590
        P4,Detergente,limpieza,3480
        P5,Fideos,abarrotes,890
        P6,Cloro,limpieza,1180
      metas.csv: |
        categoria,meta
        abarrotes,40000
        lácteos,60000
        limpieza,50000
    out: |2
         categoria  total   meta  cumplimiento
      2    lácteos  65790  60000         109.6
      1   limpieza  50080  50000         100.2
      0  abarrotes  39150  40000          97.9
      Cumplieron: ['lácteos', 'limpieza']
  - files:
      ventas.csv: |
        fecha,codigo,unidades
        2026-04-01,P2,100
        2026-04-02,P5,10
      productos.csv: |
        codigo,nombre,categoria,precio
        P1,Arroz,abarrotes,1290
        P2,Leche,lácteos,990
        P3,Queso,lácteos,4590
        P4,Detergente,limpieza,3480
        P5,Fideos,abarrotes,890
        P6,Cloro,limpieza,1180
      metas.csv: |
        categoria,meta
        abarrotes,40000
        lácteos,60000
        limpieza,50000
    hidden: true
    out: |2
         categoria  total   meta  cumplimiento
      1    lácteos  99000  60000         165.0
      0  abarrotes   8900  40000          22.2
      Cumplieron: ['lácteos']
check: tokens
---

Con los productos del ejercicio anterior, `ventas.csv` tiene las unidades vendidas de cada producto en una semana y `metas.csv` la meta de ventas, en pesos, de cada categoría.

Calcula cuánto se vendió en pesos en cada categoría y compáralo con su meta. Muestra una tabla con la categoría, lo vendido, la meta y el porcentaje de cumplimiento con un decimal, del mayor cumplimiento al menor. Termina con la lista de categorías que alcanzaron su meta, en el mismo orden de la tabla.

```csv file=ventas.csv
fecha,codigo,unidades
2026-03-02,P1,12
2026-03-02,P3,4
2026-03-03,P2,20
2026-03-03,P4,6
2026-03-04,P1,8
2026-03-04,P5,15
2026-03-05,P3,3
2026-03-05,P6,10
2026-03-06,P2,14
2026-03-06,P4,5
```

```csv file=productos.csv
codigo,nombre,categoria,precio
P1,Arroz,abarrotes,1290
P2,Leche,lácteos,990
P3,Queso,lácteos,4590
P4,Detergente,limpieza,3480
P5,Fideos,abarrotes,890
P6,Cloro,limpieza,1180
```

```csv file=metas.csv
categoria,meta
abarrotes,40000
lácteos,60000
limpieza,50000
```

Con esos archivos:

```output
   categoria  total   meta  cumplimiento
2    lácteos  65790  60000         109.6
1   limpieza  50080  50000         100.2
0  abarrotes  39150  40000          97.9
Cumplieron: ['lácteos', 'limpieza']
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")
metas = pd.read_csv("metas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")
metas = pd.read_csv("metas.csv")

completa = ventas.merge(productos, on="codigo")
completa["total"] = completa["unidades"] * completa["precio"]
por_categoria = completa.groupby("categoria")["total"].sum().reset_index()

tabla = por_categoria.merge(metas, on="categoria")
tabla["cumplimiento"] = (tabla["total"] / tabla["meta"] * 100).round(1)
tabla = tabla.sort_values("cumplimiento", ascending=False)
print(tabla)
print("Cumplieron:", tabla[tabla["cumplimiento"] >= 100]["categoria"].tolist())
```

<!-- explicacion -->
Hay dos uniones y cada una va en su momento. La primera es de muchas filas con una, porque cada venta busca su producto. La segunda es de una fila con una, porque el resumen ya tiene una sola fila por categoría. Si las metas se unieran antes de agrupar, la meta se repetiría en cada venta y sumarla daría un número sin sentido.

<!-- pasos -->
1. Une las ventas con los productos por el código, y calcula el total de cada venta.
2. Agrupa por categoría, suma los totales y devuelve la categoría a una columna.
3. Une ese resumen con las metas, por la categoría.
4. Calcula el cumplimiento en porcentaje, con un decimal.
5. Ordena de mayor a menor y muestra la tabla.
6. Quédate con las que llegaron a la meta y muestra sus nombres.

<!-- ojo -->
Las ventas traen unidades, y las metas están en pesos.

<!-- pregunta -->
```quiz
question: Una categoría vendió $45000, y su meta era $50000. ¿Cuál es su cumplimiento?
options:
  - "90.0"
  - "111.1"
  - "10.0"
answer: 0
explain: Lo vendido se divide por la meta.
```
