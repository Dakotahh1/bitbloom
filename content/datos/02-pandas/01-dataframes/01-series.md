---
title: Series
minutes: 14
---

NumPy es bueno para calcular, pero sus arreglos no tienen nombres: el elemento 3 es el elemento 3 y nada más. Con datos reales quieres decir "las ventas de marzo" o "la nota de Cata". **pandas** agrega esas etiquetas. Es la librería más usada para analizar datos en Python y está construida sobre NumPy.

Su estructura más simple es la **Series**: una columna de datos con una etiqueta para cada uno. Las etiquetas forman el **índice**.

```python run
import pandas as pd

ventas = pd.Series([120, 95, 140, 160], index=["ene", "feb", "mar", "abr"])
print(ventas)
```

pandas se importa como `pd`, otra convención que vas a ver en todas partes. Al mostrar una Series, aparece el índice a la izquierda, los valores a la derecha y, abajo, el tipo de los datos.

```pip
idea: Una Series es una columna donde cada dato tiene su nombre. Esos nombres son el índice, y pandas los usa para casi todo.
question: ventas tiene las etiquetas ene, feb y mar. ¿Cómo pides el dato de feb?
options:
  - ventas[1]
  - ventas["feb"]
  - ventas("feb")
answer: 1
explain: Entre corchetes va la etiqueta, tal como está escrita.
```

Si no das un índice, pandas numera desde 0. Y si partes de un diccionario, las claves pasan a ser el índice:

```python run
import pandas as pd

edades = pd.Series([20, 19, 23])
print(edades)

stock = pd.Series({"pan": 40, "leche": 12, "queso": 7})
print(stock)
```

## Por etiqueta o por posición

Con corchetes pides por **etiqueta**. Con `.iloc` pides por **posición**, contando desde 0 como siempre:

```python run
import pandas as pd

ventas = pd.Series([120, 95, 140, 160], index=["ene", "feb", "mar", "abr"])
print(ventas["mar"])
print(ventas.iloc[0])
print(ventas[["ene", "abr"]])
print(ventas.iloc[1:3])
```

> [!WARNING]
> `ventas[0]` no entrega el primer valor: pandas busca una etiqueta llamada `0`, no la encuentra y falla con `KeyError`. Para posiciones, usa siempre `.iloc`.

## Calcular

Una Series se opera como un arreglo de NumPy, elemento a elemento y sin ciclos, y trae métodos para resumirla:

```python run
import pandas as pd

ventas = pd.Series([120, 95, 140, 160], index=["ene", "feb", "mar", "abr"])
print(ventas * 1000)
print("Total:", ventas.sum())
print("Promedio:", ventas.mean())
print("Mejor mes:", ventas.idxmax())
```

`idxmax()` es como `argmax()`, pero entrega la etiqueta del mayor en vez de su posición. Para el menor está `idxmin()`.

`describe()` junta varios resúmenes: cuántos datos hay, el promedio, la desviación estándar, el mínimo, los cuartiles y el máximo.

```python run
import pandas as pd

notas = pd.Series([5.5, 6.1, 4.8, 3.9, 6.6, 5.0])
print(notas.describe())
```

`25%`, `50%` y `75%` son los cuartiles: bajo el `25%` queda un cuarto de los datos, y el `50%` es la mediana.

## Solo los valores o solo las etiquetas

`tolist()` entrega los valores de una Series como una lista de Python, sin las etiquetas. Las etiquetas están en `index`, que también se puede pasar a lista:

```python run
import pandas as pd

ventas = pd.Series([120, 95, 140, 160], index=["ene", "feb", "mar", "abr"])
print(ventas.tolist())
print(ventas.index.tolist())
```

## Dos Series se alinean por etiqueta

Al sumar dos Series, pandas junta los valores que tienen la **misma etiqueta**, no los que están en la misma posición:

```python run
import pandas as pd

local_a = pd.Series({"pan": 40, "leche": 12, "queso": 7})
local_b = pd.Series({"leche": 30, "pan": 25, "café": 9})
print(local_a + local_b)
print(local_a.add(local_b, fill_value=0))
```

`café` y `queso` están en una sola de las dos, así que su suma queda como `NaN`, un dato que falta. Con `add(..., fill_value=0)`, lo que falta cuenta como cero.

```pip
idea: Juntar por etiqueta es cómodo, pero exige que estén escritas igual. Si una dice pan y la otra Pan, aparecen datos que faltan.
```

```quiz
question: Si s = pd.Series([10, 20, 30], index=["a", "b", "c"]), ¿qué entrega s.iloc[-1]?
options:
  - "30"
  - "c"
  - Un KeyError
  - "10"
answer: 0
explain: iloc trabaja con posiciones, y -1 es la última. Entrega el valor, no la etiqueta.
```
