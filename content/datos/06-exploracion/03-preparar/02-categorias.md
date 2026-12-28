---
title: Tramos y categorías
minutes: 15
---

Los métodos de análisis trabajan con números, pero los datos traen categorías y a veces conviene lo contrario: convertir números en categorías. Esta lección muestra las dos direcciones.

```csv file=personas.csv
id,edad,comuna,satisfaccion
1,17,Valparaíso,alta
2,23,Viña del Mar,media
3,35,Valparaíso,baja
4,47,Quilpué,alta
5,62,Viña del Mar,media
6,71,Quilpué,alta
7,29,Valparaíso,media
```

## De números a tramos: pd.cut

`pd.cut` reparte una variable numérica en tramos. `bins` son los bordes y `labels`, el nombre de cada tramo:

```python run
import pandas as pd

personas = pd.read_csv("personas.csv")
personas["tramo"] = pd.cut(
    personas["edad"],
    bins=[0, 17, 29, 44, 64, 120],
    labels=["menor", "18 a 29", "30 a 44", "45 a 64", "65 o más"],
)
print(personas[["edad", "tramo"]])
print(personas["tramo"].value_counts(sort=False))
```

Cada tramo incluye su borde derecho y no el izquierdo: `(17, 29]` va de 18 a 29. Con `value_counts(sort=False)` los tramos salen en su orden y no por cantidad.

```pip
idea: Revisa siempre los bordes con un caso justo. Ahí se esconden casi todos los errores de los tramos.
question: Con bins=[0, 10, 20], ¿en qué tramo queda un 10?
options:
  - En el primero
  - En el segundo
  - En ninguno
answer: 0
explain: El borde de la derecha es parte del tramo.
```

`pd.qcut(columna, 4)` hace lo contrario: elige los bordes para que cada tramo tenga la misma cantidad de datos. Son los cuartiles.

## Categorías con orden: map

Algunas categorías tienen un orden natural, como `baja`, `media` y `alta`. Se pueden reemplazar por números que respeten ese orden con `map` y un diccionario:

```python run
import pandas as pd

personas = pd.read_csv("personas.csv")
niveles = {"baja": 1, "media": 2, "alta": 3}
personas["nivel"] = personas["satisfaccion"].map(niveles)
print(personas[["satisfaccion", "nivel"]])
print("Satisfacción promedio:", round(personas["nivel"].mean(), 2))
```

Si un valor no está en el diccionario, `map` lo deja como `NaN`. Revisa con `isna()` después de mapear.

## Categorías sin orden: variables indicadoras

Con las comunas no hay orden: si le pones 1 a Valparaíso, 2 a Viña y 3 a Quilpué, un modelo creería que Quilpué es "más" que Valparaíso. La solución es crear una **variable indicadora** por categoría, que vale 1 si la fila es de esa categoría y 0 si no. En inglés se le llama *one-hot encoding*, y `pd.get_dummies` lo hace:

```python run
import pandas as pd

personas = pd.read_csv("personas.csv")
print(pd.get_dummies(personas["comuna"], dtype=int))
```

Sin `dtype=int`, las columnas salen con `True` y `False`. Con un DataFrame y `columns=`, `get_dummies` reemplaza esas columnas por sus indicadoras y deja el resto igual. Cada indicadora lleva el nombre de la columna original como prefijo:

```python run
import pandas as pd

personas = pd.read_csv("personas.csv")
tabla = pd.get_dummies(personas[["id", "comuna"]], columns=["comuna"], dtype=int)
print(tabla)
```

```pip
idea: ¿La categoría tiene un orden de verdad? Números, con map. ¿No lo tiene? Una columna de 0 y 1 por cada una.
question: ¿Cuál de estas se puede cambiar por 1, 2 y 3?
options:
  - El color de un auto
  - "La talla: S, M y L"
  - La región donde vive alguien
answer: 1
explain: Es la única que va de menos a más.
```

```quiz
question: ¿Por qué no conviene reemplazar las comunas por 1, 2 y 3 para un modelo?
options:
  - Porque el modelo interpretaría un orden y unas distancias que no existen
  - Porque los números ocupan más memoria
  - Porque pandas no permite números en esa columna
answer: 0
explain: Con 1, 2 y 3, Quilpué quedaría "el triple" de Valparaíso. Las variables indicadoras representan cada comuna sin inventar un orden.
```
