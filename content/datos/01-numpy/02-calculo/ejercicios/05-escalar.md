---
title: Escalar entre 0 y 1
difficulty: media
minutes: 10
tags:
  - broadcasting
  - min
  - max
summary: Lleva unos puntajes al rango de 0 a 1 restando el mínimo y dividiendo por el rango.
hints:
  - La fórmula es (x - mínimo) / (máximo - mínimo). Se aplica a todo el arreglo de una vez.
tests:
  - in: 20 30 60 40
    out: |
      [0.   0.25 1.   0.5 ]
  - in: 5 10
    out: |
      [0. 1.]
  - in: 3.5 9.1 7.4 3.5 6.0
    hidden: true
    out: |
      [0.   1.   0.7  0.   0.45]
check: tokens
---

Antes de comparar variables con escalas distintas, se acostumbra llevarlas a un rango común. Una forma es el **escalamiento mín-máx**: a cada valor se le resta el mínimo y se divide por la diferencia entre el máximo y el mínimo. Así, el menor queda en 0 y el mayor en 1.

Escala los puntajes de la entrada y muestra el resultado redondeado a 2 decimales.

Con la entrada `20 30 60 40`:

```output
[0.   0.25 1.   0.5 ]
```

<!-- plantilla -->
```python
import numpy as np

x = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

x = np.array(input().split(), dtype=float)
escalado = (x - x.min()) / (x.max() - x.min())
print(escalado.round(2))
```

<!-- explicacion -->
`x.min()` y `x.max()` son números, y NumPy los aplica a cada elemento: es el caso más simple de broadcasting. Vas a volver a ver esta fórmula cuando prepares datos para comparar variables.
