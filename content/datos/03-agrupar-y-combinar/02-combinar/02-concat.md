---
title: Apilar con concat
minutes: 12
---

A veces los datos vienen en varias tablas con las mismas columnas: un archivo por mes, uno por sucursal, uno por cada curso. `pd.concat` las apila una debajo de la otra.

```csv file=marzo.csv
fecha,local,total
2026-03-30,Centro,152000
2026-03-31,Centro,98000
```

```csv file=abril.csv
fecha,local,total
2026-04-01,Centro,130500
2026-04-02,Centro,171000
2026-04-02,Norte,88000
```

```python run
import pandas as pd

marzo = pd.read_csv("marzo.csv")
abril = pd.read_csv("abril.csv")
todo = pd.concat([marzo, abril])
print(todo)
```

Mira el índice: `0, 1, 0, 1, 2`. Cada tabla conserva sus etiquetas, y ahora hay etiquetas repetidas. Casi siempre conviene numerar de nuevo con `ignore_index=True`.

## Recordar de dónde viene cada fila

Al apilar se pierde de qué archivo venía cada fila. Si te importa, agrégala como columna antes de juntar:

```python run
import pandas as pd

marzo = pd.read_csv("marzo.csv")
abril = pd.read_csv("abril.csv")
marzo["mes"] = "marzo"
abril["mes"] = "abril"
todo = pd.concat([marzo, abril], ignore_index=True)
print(todo)
print(todo.groupby("mes")["total"].sum())
```

Si las tablas no tienen exactamente las mismas columnas, `concat` deja `NaN` en las que le faltan a cada una. Revisa que los nombres coincidan, incluidas mayúsculas y espacios.

## concat o merge

- `concat` **apila**: junta filas de tablas que describen lo mismo.
- `merge` **une**: agrega columnas de otra tabla a cada fila, buscando parejas por una clave.

```pip
idea: "Más filas de lo mismo: concat. Más datos para cada fila: merge."
question: Tienes las notas de la sección A y las de la sección B, con las mismas columnas. ¿Cómo las juntas?
options:
  - Con concat
  - Con merge
  - Sumando las tablas
answer: 0
explain: Son filas del mismo tipo, así que va una tabla debajo de la otra.
```

`concat` también puede poner tablas lado a lado con `axis=1`, alineando por el índice, pero para juntar información por una clave `merge` es más seguro.

```quiz
question: Apilas con pd.concat una tabla de 2 filas y otra de 3, sin ignore_index. ¿Qué etiquetas tiene el resultado?
options:
  - "0, 1, 0, 1, 2"
  - "0, 1, 2, 3, 4"
  - "1, 2, 3, 4, 5"
answer: 0
explain: Cada tabla conserva su índice. Con ignore_index=True el resultado se numera de 0 a 4.
```
