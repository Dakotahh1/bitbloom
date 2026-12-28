---
title: Operar sin ciclos
minutes: 15
---

Las operaciones entre dos arreglos del mismo largo se hacen **elemento a elemento**: el primero con el primero, el segundo con el segundo, y así.

```python run
import numpy as np

ventas = np.array([150000, 98000, 210000])
costos = np.array([90000, 71000, 120000])
ganancia = ventas - costos
print(ganancia)
print(np.round(ganancia / ventas, 2))
```

A esto se le llama operar de forma **vectorizada**. Además de ahorrarte el ciclo, es mucho más rápido: NumPy hace el trabajo en código compilado y no instrucción por instrucción en Python.

```pip
idea: "Piensa en la operación completa, y no en cada elemento: ventas menos costos, y listo."
question: Si a es [2 3] y b es [10 20], ¿qué entrega a * b?
options:
  - "80"
  - "[20 60]"
  - "[2 3 10 20]"
answer: 1
explain: El primero con el primero y el segundo con el segundo.
```

Operar con un solo número también vale: el número se aplica a cada elemento, como en `precios * 1.19` o `notas + 0.5`.

## Funciones elemento a elemento

NumPy trae versiones vectorizadas de las funciones matemáticas:

| Función | Calcula |
| --- | --- |
| `np.sqrt(a)` | la raíz cuadrada |
| `np.abs(a)` | el valor absoluto |
| `np.round(a, d)` | redondea a `d` decimales |
| `np.log(a)`, `np.exp(a)` | el logaritmo natural y la exponencial |

```python run
import numpy as np

diferencias = np.array([-2.456, 1.2, -0.5])
print(np.abs(diferencias))
print(np.round(diferencias, 1))
```

## Resumir un arreglo

| Método | Entrega |
| --- | --- |
| `a.sum()` | la suma |
| `a.mean()` | el promedio |
| `a.min()`, `a.max()` | el menor y el mayor |
| `a.argmin()`, `a.argmax()` | la **posición** del menor y del mayor |
| `a.std()` | la desviación estándar |
| `a.cumsum()` | la suma acumulada, en un arreglo del mismo largo |

La mediana es una función y no un método: `np.median(a)`. Lo mismo pasa con `np.sort(a)`, que entrega una copia ordenada de menor a mayor y deja `a` como estaba.

```python run
import numpy as np

lluvia = np.array([0.0, 12.5, 3.2, 0.0, 25.1, 8.4, 0.6])
dias = np.array(["lun", "mar", "mié", "jue", "vie", "sáb", "dom"])
print("Total:", lluvia.sum().round(1))
print("Promedio:", lluvia.mean().round(2))
print("Mediana:", np.median(lluvia))
print("Día más lluvioso:", dias[lluvia.argmax()])
print(lluvia.cumsum().round(1))
print(np.sort(lluvia))
```

> [!WARNING]
> `a.std()` divide por `n`: es la desviación de una población. pandas, en cambio, divide por `n - 1`, que es la desviación muestral. Para que NumPy calcule la muestral, usa `a.std(ddof=1)`.

```pip
idea: max dice cuánto, y argmax, dónde. Con esa posición puedes buscar el nombre en otro arreglo.
question: lluvia.argmax() entrega 4. ¿Qué significa?
options:
  - Que llovió 4 milímetros
  - Que el día más lluvioso está en la posición 4
  - Que llovió 4 días
answer: 1
explain: argmax entrega la posición del mayor, no su valor.
```

## Por filas o por columnas: axis

En una tabla, `sum`, `mean` y compañía resumen todo el arreglo, a menos que les indiques un eje con `axis`:

- `axis=0` recorre hacia abajo y entrega un resultado **por columna**.
- `axis=1` recorre hacia el lado y entrega un resultado **por fila**.

```python run
import numpy as np

# filas: estudiantes; columnas: evaluaciones
notas = np.array([
    [5.5, 6.0, 4.8, 6.5],
    [3.9, 4.2, 5.1, 4.4],
    [6.8, 7.0, 6.1, 6.6],
])
print("Promedio general:", notas.mean().round(2))
print("Por evaluación:", notas.mean(axis=0).round(2))
print("Por estudiante:", notas.mean(axis=1).round(2))
```

Una forma de recordarlo: el eje que pasas es el que desaparece. `notas` tiene forma `(3, 4)`; con `axis=0` desaparecen las 3 filas y quedan 4 resultados.

```quiz
question: Si m tiene forma (5, 3), ¿qué forma tiene m.max(axis=1)?
options:
  - "(5,)"
  - "(3,)"
  - "(5, 3)"
  - un solo número
answer: 0
explain: axis=1 hace desaparecer las 3 columnas, así que queda un máximo por cada una de las 5 filas.
```
