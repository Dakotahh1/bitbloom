---
title: Reponer stock
difficulty: media
minutes: 20
tags:
  - limpieza
  - drop_duplicates
  - filtrar
summary: Limpia un inventario y arma la lista de productos por reponer.
tests:
  - files:
      inventario.csv: |
        producto,stock,minimo
         arroz ,12,20
        Fideos,40,25
        aceite,,10
        Azúcar,8,15
        ARROZ,12,20
        sal,30,10
        Harina ,5,11
        té,14,10
    out: |
      Productos: 7
      Por reponer: 4
        producto  stock  faltan
      2   Aceite      0      10
      0    Arroz     12       8
      3   Azúcar      8       7
      6   Harina      5       6
  - files:
      inventario.csv: |
        producto,stock,minimo
        leche,30,10
         Leche,30,10
        queso,,4
    hidden: true
    out: |
      Productos: 2
      Por reponer: 1
        producto  stock  faltan
      2    Queso      0       4
  - files:
      inventario.csv: |
        producto,stock,minimo
        pan,50,20
        huevos,40,30
    hidden: true
    out: |
      Productos: 2
      Por reponer: 0
check: tokens
---

`inventario.csv` tiene el stock de un almacén y el mínimo que debe haber de cada producto. Los nombres se escribieron con espacios de más y con mayúsculas al azar, algunos productos se anotaron dos veces y a uno le falta el stock.

Normaliza los nombres con `strip` y `title`, quédate con la primera fila de cada producto y cuenta como 0 el stock que falta. Muestra cuántos productos distintos hay y cuántos hay que reponer, los que tienen menos stock que su mínimo. Si hay alguno, muestra una tabla con su nombre, su stock y cuántas unidades faltan para llegar al mínimo, de la que más falta a la que menos.

```csv file=inventario.csv
producto,stock,minimo
 arroz ,12,20
Fideos,40,25
aceite,,10
Azúcar,8,15
ARROZ,12,20
sal,30,10
Harina ,5,11
té,14,10
```

Con ese archivo:

```output
Productos: 7
Por reponer: 4
  producto  stock  faltan
2   Aceite      0      10
0    Arroz     12       8
3   Azúcar      8       7
6   Harina      5       6
```

<!-- plantilla -->
```python
import pandas as pd

inventario = pd.read_csv("inventario.csv")

```

<!-- solucion -->
```python
import pandas as pd

inventario = pd.read_csv("inventario.csv")
inventario["producto"] = inventario["producto"].str.strip().str.title()
inventario = inventario.drop_duplicates(subset="producto")
inventario["stock"] = inventario["stock"].fillna(0).astype(int)
print("Productos:", len(inventario))

reponer = inventario[inventario["stock"] < inventario["minimo"]].copy()
reponer["faltan"] = reponer["minimo"] - reponer["stock"]
print("Por reponer:", len(reponer))
if len(reponer) > 0:
    print(reponer.sort_values("faltan", ascending=False)[["producto", "stock", "faltan"]])
```

<!-- explicacion -->
Los repetidos solo se notan después de normalizar: ` arroz ` y `ARROZ` son textos distintos hasta que los dos quedan como `Arroz`. El stock que falta se rellena con 0 y vuelve a entero, porque el `NaN` había dejado la columna con decimales.
