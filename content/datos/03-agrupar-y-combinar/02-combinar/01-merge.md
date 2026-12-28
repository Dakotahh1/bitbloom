---
title: Unir tablas con merge
minutes: 16
---

Los datos casi nunca están en una sola tabla. Un sistema de ventas guarda en una tabla qué se vendió y en otra el catálogo, con el nombre, la categoría y el precio de cada producto. Para analizar, hay que juntarlas.

```csv file=productos.csv
codigo,nombre,categoria,precio
P01,pan,panadería,1200
P02,leche,lácteos,990
P03,queso,lácteos,4590
P04,café,bebidas,3990
```

```csv file=ventas.csv
fecha,codigo,unidades
2026-03-02,P01,12
2026-03-02,P02,5
2026-03-03,P03,2
2026-03-03,P01,8
2026-03-04,P05,3
2026-03-04,P04,4
```

`merge` une dos tablas usando una columna que tienen en común, la **clave**:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")
completa = ventas.merge(productos, on="codigo")
print(completa)
```

Para cada venta, `merge` busca en `productos` la fila con el mismo código y le agrega sus columnas. Mira lo que pasó con la venta de `P05`: no aparece, porque ese código no está en el catálogo.

```pip
idea: "Imagina que revisas tus filas con el catálogo al lado: buscas cada código y copias lo que encuentras. Eso hace merge."
question: Hay 100 ventas y un catálogo de 4 productos, y todas tienen su código ahí. ¿Cuántas filas quedan?
options:
  - "4"
  - "104"
  - "100"
answer: 2
explain: Cada venta encuentra su producto y sigue siendo una fila.
```

## Qué filas se quedan: how

| `how` | Conserva |
| --- | --- |
| `"inner"` | solo las filas que tienen pareja en las dos tablas; es lo normal |
| `"left"` | todas las filas de la tabla de la izquierda; las que no tienen pareja quedan con `NaN` |
| `"right"` | todas las filas de la tabla de la derecha |
| `"outer"` | todas las filas de las dos tablas |

Con `how="left"` ninguna venta se pierde, y los `NaN` delatan las que no tienen producto:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = pd.read_csv("productos.csv")
completa = ventas.merge(productos, on="codigo", how="left")
print(completa)
print(completa[completa["nombre"].isna()])
```

Este es un control de calidad que conviene hacer siempre: si un `merge` deja filas fuera, quieres saber cuáles y por qué.

```pip
idea: Cuenta las filas antes y después de unir. Si el número cambió, hay códigos sin pareja o códigos repetidos.
```

Con `indicator=True`, `merge` agrega una columna `_merge` que dice de dónde vino cada fila: `both`, `left_only` o `right_only`.

## Claves con nombres distintos

Si la clave se llama distinto en cada tabla, indica las dos con `left_on` y `right_on`:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv").rename(columns={"codigo": "cod_producto"})
productos = pd.read_csv("productos.csv")
completa = ventas.merge(productos, left_on="cod_producto", right_on="codigo")
print(completa[["fecha", "cod_producto", "nombre"]])
```

> [!WARNING]
> Si la clave se repite en la tabla de la derecha, cada fila de la izquierda se une con **todas** sus parejas y el resultado tiene más filas que el original. Antes de unir, revisa que la clave del catálogo no tenga duplicados, por ejemplo con `productos["codigo"].is_unique`.

```quiz
question: ventas tiene 6 filas y una de ellas tiene un código que no está en productos. ¿Cuántas filas tiene ventas.merge(productos, on="codigo", how="left")?
options:
  - "6"
  - "5"
  - "4"
answer: 0
explain: Con how="left" se conservan todas las filas de ventas. La que no tiene pareja queda con NaN en las columnas del catálogo.
```
