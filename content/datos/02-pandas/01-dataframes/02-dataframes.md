---
title: DataFrames
minutes: 18
---

Un **DataFrame** es una tabla: filas y columnas con nombre. Cada columna es una Series y todas comparten el mismo índice. Es la estructura con la que vas a trabajar casi siempre.

Puedes crearlo desde un diccionario, con una lista por columna:

```python run
import pandas as pd

curso = pd.DataFrame({
    "nombre": ["Ana", "Benja", "Cata", "Diego"],
    "nota": [5.5, 4.1, 6.3, 3.8],
    "asistencia": [0.92, 0.75, 0.98, 0.60],
})
print(curso)
```

## Leer un archivo CSV

En la práctica, los datos vienen de un archivo. El formato más común es **CSV**: texto plano, una fila por línea y las columnas separadas por comas. La primera línea trae los nombres de las columnas.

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

Los ejemplos de esta lección tienen ese archivo en su carpeta, así que `pd.read_csv` lo encuentra por su nombre:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas.head())
```

`head()` muestra las primeras 5 filas (`head(3)`, las primeras 3) y `tail()`, las últimas. Con una tabla larga, conviene mirar el comienzo antes de hacer cualquier otra cosa.

```pip
idea: Mira siempre las primeras filas antes de calcular. Ahí se nota si una columna no trae lo que creías.
question: La tabla tiene 800 filas. ¿Cuántas muestra ventas.head()?
options:
  - Todas
  - "1"
  - "5"
answer: 2
explain: "Para ver más, pon el número adentro: head(20)."
```

## Conocer la tabla

| Atributo o método | Qué dice |
| --- | --- |
| `df.shape` | cuántas filas y columnas tiene |
| `df.columns` | los nombres de las columnas |
| `df.dtypes` | el tipo de cada columna |
| `df.info()` | todo lo anterior, más cuántos datos hay en cada columna |
| `df.describe()` | el resumen de cada columna numérica |

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas.shape)
print(ventas.dtypes)
ventas.info()
```

`info()` muestra su informe por su cuenta, así que se llama sin `print`. En los tipos, `int64` y `float64` son números y `str` es texto. pandas deduce el tipo de cada columna al leer el archivo: si una columna de números aparece como `str`, hay algún dato raro escondido. Lo vas a limpiar más adelante.

## Elegir columnas

Una columna se pide con su nombre entre corchetes y entrega una Series. Varias columnas se piden con una lista y entregan un DataFrame:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas["producto"])
print(ventas[["producto", "unidades"]])
```

Fíjate en los corchetes dobles: los de afuera eligen y los de adentro son la lista de nombres.

## Crear columnas

Una columna nueva se crea asignando, como en un diccionario. Como cada columna es una Series, la cuenta se hace en todas las filas a la vez:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
print(ventas)
print("Venta total:", ventas["total"].sum())
```

```pip
idea: "Piensa en columnas completas: el total es unidades por precio, y pandas hace la cuenta fila por fila."
question: ¿Qué cambia en la tabla con ventas["doble"] = ventas["unidades"] * 2?
options:
  - Las unidades quedan al doble
  - Aparece una columna más
  - Se duplican las filas
answer: 1
explain: Las columnas que ya estaban siguen igual.
```

## Contar categorías

En columnas con categorías, como `local` o `producto`, el resumen más útil es contar cuántas veces aparece cada valor:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas["producto"].value_counts())
print(ventas["local"].value_counts(normalize=True))
print("Productos distintos:", ventas["producto"].nunique())
print(sorted(ventas["local"].unique()))
```

Con `normalize=True`, `value_counts` entrega proporciones en vez de conteos. `nunique()` cuenta cuántos valores distintos hay, y `unique()` los entrega, en el orden en que aparecen por primera vez. Con `sorted` quedan en orden alfabético.

```quiz
question: ¿Qué entrega ventas[["precio"]]?
options:
  - Un DataFrame con una sola columna
  - Una Series
  - El primer precio
  - Un error, porque sobran corchetes
answer: 0
explain: Con una lista de nombres, aunque tenga uno solo, pandas entrega un DataFrame. ventas["precio"] entregaría una Series.
```
