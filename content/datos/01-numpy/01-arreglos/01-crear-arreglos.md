---
title: Tu primer arreglo
minutes: 14
---

En Python ya sabes guardar varios datos en una lista. Para analizar datos, las listas se quedan cortas: si quieres sumarle el IVA a cien precios, necesitas un ciclo. NumPy agrega un tipo nuevo, el **arreglo** (`ndarray`), que hace la operación con todos los elementos a la vez.

```python run
import numpy as np

precios = np.array([1200, 990, 4590, 2500])
print(precios * 1.19)
```

La primera línea importa NumPy con el nombre corto `np`. Es una convención: la vas a ver en la documentación, en los tutoriales y en el código de cualquier equipo de datos.

## Lista contra arreglo

Con una lista, `*` repite la lista en vez de multiplicar sus elementos:

```python run
import numpy as np

lista = [1, 2, 3]
arreglo = np.array([1, 2, 3])
print(lista * 2)
print(arreglo * 2)
```

Hay otras dos diferencias: todos los elementos de un arreglo son del mismo tipo y su tamaño queda fijo al crearlo. A cambio, los arreglos son mucho más rápidos y traen cientos de funciones para calcular.

```pip
idea: Con un arreglo, la operación se escribe una vez y se aplica a todos los elementos. No hace falta un ciclo.
question: ¿Qué muestra print(np.array([1, 2]) + 10)?
options:
  - "[1 2 10]"
  - "[11 12]"
  - Un error
answer: 1
explain: El 10 se suma a cada elemento.
```

## Forma, tamaño y tipo

| Atributo | Qué dice |
| --- | --- |
| `a.ndim` | cuántas dimensiones tiene: 1 para una fila de datos, 2 para una tabla |
| `a.shape` | la forma: una tupla con el largo de cada dimensión |
| `a.size` | cuántos elementos tiene en total |
| `a.dtype` | el tipo de sus elementos |

```python run
import numpy as np

notas = np.array([5.5, 6.2, 4.8, 7.0])
print(notas.ndim, notas.shape, notas.size, notas.dtype)
```

La forma `(4,)` es una tupla de un solo elemento: el arreglo tiene una dimensión de largo 4.

El tipo se elige según los datos. Si mezclas enteros y decimales, todo queda con decimales (`float64`), y una comparación entrega booleanos (`bool`). También puedes pedirlo con `dtype`, como en `np.array([1, 2], dtype=float)`.

> [!NOTE]
> En la app, NumPy corre sobre WebAssembly de 32 bits y sus enteros son `int32`, que llegan hasta unos 2.100 millones. En tu computador lo normal es `int64`. Si vas a sumar cifras más grandes, crea el arreglo con `dtype="int64"` o con decimales.

## Arreglos que se crean solos

| Función | Crea |
| --- | --- |
| `np.arange(inicio, fin, paso)` | como `range`, pero entrega un arreglo; `fin` no se incluye |
| `np.linspace(inicio, fin, n)` | `n` valores parejos entre `inicio` y `fin`, ambos incluidos |
| `np.zeros(n)` y `np.ones(n)` | `n` ceros o `n` unos, con decimales |
| `np.full(n, valor)` | `n` copias de `valor` |

```python run
import numpy as np

print(np.arange(0, 20, 5))
print(np.linspace(0, 1, 5))
print(np.zeros(3))
print(np.full(4, 7))
```

`np.arange` acepta pasos con decimales, pero por cómo se guardan los decimales a veces entrega un elemento de más o de menos. Cuando necesites una cantidad exacta de puntos, usa `linspace`.

## Tablas: arreglos de dos dimensiones

Una lista de listas se convierte en una tabla con filas y columnas:

```python run
import numpy as np

# 3 estudiantes, 4 evaluaciones cada uno
notas = np.array([
    [5.5, 6.0, 4.8, 6.5],
    [3.9, 4.2, 5.1, 4.4],
    [6.8, 7.0, 6.1, 6.6],
])
print(notas)
print("Forma:", notas.shape)
```

La forma `(3, 4)` se lee "3 filas y 4 columnas". Todas las filas deben tener el mismo largo.

```pip
idea: En NumPy van siempre primero las filas y después las columnas, también al pedir un dato.
question: Una tabla tiene las notas de 30 personas en 4 pruebas, con una persona por fila. ¿Cuál es su forma?
options:
  - (4, 30)
  - (30, 4)
  - (120,)
answer: 1
explain: Son 30 filas y 4 columnas.
```

`reshape` acomoda los mismos datos en otra forma, siempre que el total calce. Si en una dimensión pones `-1`, NumPy la calcula:

```python run
import numpy as np

dias = np.arange(1, 15)
print(dias.reshape(2, 7))
print(dias.reshape(-1, 2).shape)
```

## Leer números con input

En los ejercicios vas a leer una línea con varios números. `split()` la corta en textos y `np.array` los convierte al tipo que le pidas con `dtype`:

```python run
import numpy as np

linea = "12.5 14 9.8"
temperaturas = np.array(linea.split(), dtype=float)
print(temperaturas + 1)
```

En un ejercicio, `linea` viene de `input()`.

## Volver a una lista

`tolist()` hace el camino contrario: convierte un arreglo en una lista de Python. Sirve para mostrar un resultado con el formato de siempre, con comas:

```python run
import numpy as np

temperaturas = np.array([12.5, 14.0, 9.8])
print(temperaturas)
print(temperaturas.tolist())
```

```quiz
question: ¿Qué forma tiene np.arange(12).reshape(3, -1)?
options:
  - "(3, 4)"
  - "(4, 3)"
  - "(3, 12)"
  - "(12,)"
answer: 0
explain: Son 12 elementos en 3 filas, así que el -1 se convierte en 4 columnas.
```
