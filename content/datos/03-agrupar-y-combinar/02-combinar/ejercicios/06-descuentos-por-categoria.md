---
title: Descuentos por categoría
difficulty: media
minutes: 10
tags:
  - merge
  - how
  - fillna
summary: Aplica a cada producto el descuento de su categoría, si tiene.
hints:
  - Une los productos con los descuentos por la columna categoria, con how="left" para no perder los productos sin descuento.
  - text: Los productos sin descuento quedan con NaN. Rellénalos con 0 antes de calcular el precio final.
    after: 2
tests:
  - files:
      productos.csv: |
        codigo,nombre,categoria,precio
        P1,Arroz,abarrotes,1290
        P2,Leche,lácteos,990
        P3,Queso,lácteos,4590
        P4,Detergente,limpieza,3480
        P5,Fideos,abarrotes,890
        P6,Cloro,limpieza,1180
      descuentos.csv: |
        categoria,descuento
        lácteos,10
        limpieza,25
    out: |2
             nombre  precio  descuento  final
      0       Arroz    1290          0   1290
      1       Leche     990         10    891
      2       Queso    4590         10   4131
      3  Detergente    3480         25   2610
      4      Fideos     890          0    890
      5       Cloro    1180         25    885
      Total: 10697
  - files:
      productos.csv: |
        codigo,nombre,categoria,precio
        X1,Té,bebidas,2000
        X2,Jugo,bebidas,1000
      descuentos.csv: |
        categoria,descuento
        lácteos,10
    hidden: true
    out: |2
        nombre  precio  descuento  final
      0     Té    2000          0   2000
      1   Jugo    1000          0   1000
      Total: 3000
check: tokens
---

`productos.csv` tiene los productos de un almacén y `descuentos.csv` el descuento, en porcentaje, de algunas categorías. Muestra cada producto con su descuento y su precio final, redondeado a entero. Los productos de categorías sin descuento mantienen su precio. Termina con el total de lo que suman los precios finales.

```csv file=productos.csv
codigo,nombre,categoria,precio
P1,Arroz,abarrotes,1290
P2,Leche,lácteos,990
P3,Queso,lácteos,4590
P4,Detergente,limpieza,3480
P5,Fideos,abarrotes,890
P6,Cloro,limpieza,1180
```

```csv file=descuentos.csv
categoria,descuento
lácteos,10
limpieza,25
```

Con esos archivos:

```output
       nombre  precio  descuento  final
0       Arroz    1290          0   1290
1       Leche     990         10    891
2       Queso    4590         10   4131
3  Detergente    3480         25   2610
4      Fideos     890          0    890
5       Cloro    1180         25    885
Total: 10697
```

<!-- plantilla -->
```python
import pandas as pd

productos = pd.read_csv("productos.csv")
descuentos = pd.read_csv("descuentos.csv")

```

<!-- solucion -->
```python
import pandas as pd

productos = pd.read_csv("productos.csv")
descuentos = pd.read_csv("descuentos.csv")
lista = productos.merge(descuentos, on="categoria", how="left")
lista["descuento"] = lista["descuento"].fillna(0).astype(int)
lista["final"] = (lista["precio"] * (100 - lista["descuento"]) / 100).round().astype(int)

print(lista[["nombre", "precio", "descuento", "final"]])
print("Total:", lista["final"].sum())
```

<!-- explicacion -->
Varias filas de productos comparten categoría, y `merge` copia el mismo descuento en cada una. Con el `merge` de siempre, el interno, los abarrotes desaparecerían de la lista porque su categoría no está en `descuentos.csv`.

<!-- pasos -->
1. Une los productos con los descuentos por la categoría, sin perder ningún producto.
2. Donde no hay descuento queda un dato vacío. Cámbialo por un cero.
3. El precio final es lo que queda después de quitar el descuento.
4. Redondea y pasa a entero.
5. Muestra las cuatro columnas y la suma de los precios finales.

<!-- ojo -->
El descuento también se muestra como entero.

<!-- pregunta -->
```quiz
question: Un producto de $2000 tiene un 15 % de descuento. ¿Cuál es su precio final?
options:
  - "300"
  - "1985"
  - "1700"
answer: 2
explain: Se paga el 85 % de 2000.
```
