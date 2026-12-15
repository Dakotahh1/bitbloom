---
title: Pedidos y clientes
difficulty: media
minutes: 15
tags:
  - merge
  - groupby
  - isna
summary: Une los pedidos con sus clientes y resume las ventas por comuna.
tests:
  - files:
      clientes.csv: |
        id,nombre,comuna
        1,Ana,Viña del Mar
        2,Bruno,Valparaíso
        3,Carla,Viña del Mar
        4,Diego,Quilpué
        5,Elena,Valparaíso
      pedidos.csv: |
        pedido,cliente_id,monto
        101,1,15990
        102,3,8990
        103,1,23490
        104,2,12990
        105,3,5990
    out: |
      Sin pedidos: ['Diego', 'Elena']
               comuna  monto
      2  Viña del Mar  54460
      1    Valparaíso  12990
      0       Quilpué      0
  - files:
      clientes.csv: |
        id,nombre,comuna
        7,Fabián,Limache
        8,Gloria,Olmué
      pedidos.csv: |
        pedido,cliente_id,monto
        201,7,9990
        202,7,4990
    hidden: true
    out: |
      Sin pedidos: ['Gloria']
          comuna  monto
      0  Limache  14980
      1    Olmué      0
check: tokens
---

`clientes.csv` tiene los clientes de una tienda y `pedidos.csv` sus pedidos. Muestra los nombres de los clientes que no tienen ningún pedido, como lista. Después muestra una tabla con el monto total vendido en cada comuna, como número entero, de la comuna que más compró a la que menos. Las comunas cuyos clientes no compraron también aparecen, con 0.

```csv file=clientes.csv
id,nombre,comuna
1,Ana,Viña del Mar
2,Bruno,Valparaíso
3,Carla,Viña del Mar
4,Diego,Quilpué
5,Elena,Valparaíso
```

```csv file=pedidos.csv
pedido,cliente_id,monto
101,1,15990
102,3,8990
103,1,23490
104,2,12990
105,3,5990
```

Con esos archivos:

```output
Sin pedidos: ['Diego', 'Elena']
         comuna  monto
2  Viña del Mar  54460
1    Valparaíso  12990
0       Quilpué      0
```

<!-- plantilla -->
```python
import pandas as pd

clientes = pd.read_csv("clientes.csv")
pedidos = pd.read_csv("pedidos.csv")

```

<!-- solucion -->
```python
import pandas as pd

clientes = pd.read_csv("clientes.csv")
pedidos = pd.read_csv("pedidos.csv")
todo = clientes.merge(pedidos, left_on="id", right_on="cliente_id", how="left")

sin_pedidos = todo[todo["pedido"].isna()]
print("Sin pedidos:", sin_pedidos["nombre"].tolist())

todo["monto"] = todo["monto"].fillna(0).astype(int)
por_comuna = todo.groupby("comuna")["monto"].sum().reset_index()
print(por_comuna.sort_values("monto", ascending=False))
```

<!-- explicacion -->
Con `how="left"` quedan todos los clientes, y los que no compraron traen `NaN` en las columnas del pedido. Rellenar el monto con 0 antes de agrupar hace que su comuna aparezca con 0 en vez de desaparecer. `reset_index()` devuelve las comunas a una columna, y así la tabla se ordena por `monto`.
