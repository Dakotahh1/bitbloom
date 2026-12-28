---
title: Índices y cortes
minutes: 14
---

En un arreglo de una dimensión, los índices y cortes funcionan como en las listas: se cuenta desde 0 y los negativos cuentan desde el final.

```python run
import numpy as np

pasos = np.array([8200, 10450, 6300, 12010, 9800, 4100, 15020])
print(pasos[0], pasos[-1])
print(pasos[1:4])
print(pasos[::2])
print(pasos[::-1])
```

## Tablas: fila y columna

En un arreglo de dos dimensiones se indica la fila y la columna separadas por una coma: `m[fila, columna]`. Un `:` solo significa "todas".

```python run
import numpy as np

# filas: semanas; columnas: lunes a domingo
pasos = np.array([
    [8200, 10450, 6300, 12010, 9800, 4100, 15020],
    [7600, 9900, 11200, 8300, 10100, 13400, 5200],
])
print(pasos[1, 2])      # segunda semana, miércoles
print(pasos[0])         # toda la primera semana
print(pasos[:, 6])      # los domingos
print(pasos[:, :5])     # solo los días hábiles
```

Puedes leer `pasos[:, 6]` como "todas las filas, columna 6".

```pip
idea: Antes de la coma van las filas, y después, las columnas. Los dos puntos solos dicen «todas».
question: ¿Qué entrega pasos[0, :3]?
options:
  - Los lunes de las tres primeras semanas
  - El lunes, martes y miércoles de la primera semana
  - Las tres primeras semanas completas
answer: 1
explain: Es la fila 0 y, de las columnas, las tres primeras.
```

> [!TIP]
> `m[1][2]` también funciona, pero `m[1, 2]` es la forma de NumPy y es la única que permite cortar las dos dimensiones a la vez, como en `m[:, :5]`.

## Elegir varias posiciones

Con una lista de índices sacas elementos sueltos, en el orden que pidas:

```python run
import numpy as np

precios = np.array([1200, 990, 4590, 2500, 760])
print(precios[[0, 2, 4]])
print(precios[[4, 0]])
```

## Cambiar valores

Asignar a un índice o a un corte cambia el arreglo. A un corte le puedes asignar un solo valor, y NumPy lo copia en todas sus posiciones:

```python run
import numpy as np

notas = np.array([5.0, 3.5, 6.1, 2.8, 4.4])
notas[1] = 4.0
notas[3:] = 7.0
print(notas)
```

## Cortes que no son copias

Esta es la gran diferencia con las listas. Un corte de lista es una lista nueva; un corte de arreglo es una **vista**: mira los mismos datos que el original. Si cambias la vista, cambias el original.

```python run
import numpy as np

precios = np.array([1200, 990, 4590, 2500])
primeros = precios[:2]
primeros[0] = 0
print(precios)
```

NumPy lo hace así para no duplicar datos que pueden ser millones de números. Cuando necesites un arreglo independiente, pídelo con `.copy()`:

```python run
import numpy as np

precios = np.array([1200, 990, 4590, 2500])
oferta = precios[:2].copy()
oferta[0] = 0
print(precios)
print(oferta)
```

```pip
idea: Si solo vas a leer un corte, úsalo tal cual. Si lo vas a cambiar, pide una copia.
```

Elegir con una lista de índices, como `precios[[0, 2]]`, sí entrega una copia.

```quiz
question: Si a = np.array([1, 2, 3, 4]), luego b = a[1:3] y b[0] = 9, ¿qué muestra print(a)?
options:
  - "[1 2 3 4]"
  - "[1 9 3 4]"
  - "[9 2 3 4]"
answer: 1
explain: b es una vista de las posiciones 1 y 2 de a. Cambiar b[0] cambia a[1].
```
