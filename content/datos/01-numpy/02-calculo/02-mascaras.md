---
title: Condiciones y máscaras
minutes: 16
---

Comparar un arreglo con un valor entrega otro arreglo, de `True` y `False`, con el resultado para cada elemento:

```python run
import numpy as np

notas = np.array([5.5, 3.9, 6.8, 4.0, 2.7])
print(notas >= 4.0)
```

Ese arreglo de booleanos se llama **máscara**. Si lo usas como índice, te quedas solo con las posiciones donde dice `True`:

```python run
import numpy as np

notas = np.array([5.5, 3.9, 6.8, 4.0, 2.7])
aprobadas = notas[notas >= 4.0]
print(aprobadas)
```

## Contar y medir proporciones

`True` cuenta como 1 y `False` como 0, así que `sum` cuenta y `mean` entrega la proporción:

```python run
import numpy as np

notas = np.array([5.5, 3.9, 6.8, 4.0, 2.7])
print("Aprobados:", (notas >= 4.0).sum())
print("Tasa de aprobación:", (notas >= 4.0).mean())
```

```pip
idea: Una máscara sirve para elegir, para contar y para cambiar. Escribe primero la condición sola y mira qué entrega.
question: ¿Qué entrega (notas < 4.0).sum()?
options:
  - La suma de las notas bajo 4.0
  - Cuántas notas están bajo 4.0
  - Un arreglo de True y False
answer: 1
explain: Suma los True, y cada uno vale 1.
```

## Combinar condiciones

Para juntar condiciones se usan `&` (y), `|` (o) y `~` (no), y **cada condición va entre paréntesis**:

```python run
import numpy as np

temperaturas = np.array([31.2, 18.5, 24.0, 12.3, 27.8, 33.1])
agradables = temperaturas[(temperaturas >= 18) & (temperaturas <= 28)]
extremas = temperaturas[(temperaturas < 15) | (temperaturas > 30)]
print(agradables)
print(extremas)
```

> [!WARNING]
> `and` y `or` no sirven con arreglos: Python intenta reducir el arreglo completo a un solo `True` o `False` y falla con `ValueError: The truth value of an array with more than one element is ambiguous`. Y sin paréntesis, `t >= 18 & t <= 28` se evalúa en otro orden, porque `&` se calcula antes que las comparaciones.

## Cambiar datos con una máscara

Una máscara también sirve para asignar. Por ejemplo, para marcar las lecturas imposibles de un sensor de humedad:

```python run
import numpy as np

humedad = np.array([45.0, 52.3, -1.0, 61.8, 140.0, 58.2])
humedad[(humedad < 0) | (humedad > 100)] = np.nan
print(humedad)
print("Promedio válido:", np.nanmean(humedad).round(1))
```

`np.nan` ("not a number") marca un dato que falta. Cualquier cuenta con `nan` da `nan`, así que NumPy trae versiones que lo ignoran, como `np.nanmean` y `np.nansum`. En pandas vas a trabajar mucho con datos que faltan.

```pip
idea: "Un dato imposible no se borra ni se deja en cero: se marca como que falta, para que no ensucie el promedio."
```

## Elegir entre dos valores: np.where

`np.where(condición, si_se_cumple, si_no)` arma un arreglo nuevo eligiendo, posición por posición, entre dos opciones:

```python run
import numpy as np

notas = np.array([5.5, 3.9, 6.8, 4.0, 2.7])
estado = np.where(notas >= 4.0, "aprobado", "reprobado")
print(estado)

# medio punto extra solo para quienes reprobaron
ajustadas = np.where(notas < 4.0, notas + 0.5, notas)
print(ajustadas)
```

## Operar con formas distintas: broadcasting

Ya viste que `notas + 0.5` suma el número a todos. NumPy generaliza esa idea: si las formas son compatibles, "estira" el arreglo más chico para que calce con el grande. A esto se le llama **broadcasting**.

El caso más útil es restarle a cada columna de una tabla su propio promedio:

```python run
import numpy as np

# filas: días; columnas: tres sensores
lecturas = np.array([
    [20.0, 31.0, 12.0],
    [22.0, 29.0, 14.0],
    [24.0, 30.0, 10.0],
])
promedios = lecturas.mean(axis=0)
print(promedios)
print(lecturas - promedios)
```

`promedios` tiene forma `(3,)` y `lecturas` tiene `(3, 3)`: NumPy repite la fila de promedios para cada día. La regla es comparar las formas desde la derecha: cada par de dimensiones debe ser igual, o una de las dos debe valer 1 (o no existir).

```quiz
question: ¿Cuál de estas líneas se queda con los valores entre 10 y 20 de un arreglo a?
options:
  - "a[(a >= 10) & (a <= 20)]"
  - "a[a >= 10 and a <= 20]"
  - "a[a >= 10 & a <= 20]"
  - "a[10 <= a <= 20]"
answer: 0
explain: Con arreglos, las condiciones se combinan con & y cada una va entre paréntesis. and y la comparación encadenada intentan reducir el arreglo a un solo booleano y fallan.
```
