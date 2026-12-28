---
title: Sensor con fallas
difficulty: media
minutes: 10
tags:
  - máscaras
  - nan
summary: Marca las lecturas fallidas de un sensor y las reemplaza por el promedio de las buenas.
hints:
  - La máscara lecturas == -1 marca las fallas. Guárdala antes de cambiar el arreglo.
  - text: Con lecturas[fallas] = np.nan, np.nanmean calcula el promedio sin las fallas.
    after: 2
tests:
  - in: |
      21.5 22.0 -1 23.4 -1 22.8 21.9 -1
    out: |
      Fallas: 3
      Promedio: 22.3
      Completas: [21.5, 22.0, 22.3, 23.4, 22.3, 22.8, 21.9, 22.3]
  - in: |
      10 -1 20
    hidden: true
    out: |
      Fallas: 1
      Promedio: 15.0
      Completas: [10.0, 15.0, 20.0]
  - in: |
      15.5 16.5
    hidden: true
    out: |
      Fallas: 0
      Promedio: 16.0
      Completas: [15.5, 16.5]
---

La entrada trae las lecturas de temperatura de un sensor. Cuando el sensor falla, anota `-1`. Muestra cuántas fallas hubo y el promedio de las lecturas buenas, con un decimal. Después reemplaza cada falla por ese promedio redondeado a un decimal y muestra las lecturas completas, con `tolist()`.

Con la entrada `21.5 22.0 -1 23.4 -1 22.8 21.9 -1`:

```output
Fallas: 3
Promedio: 22.3
Completas: [21.5, 22.0, 22.3, 23.4, 22.3, 22.8, 21.9, 22.3]
```

<!-- plantilla -->
```python
import numpy as np

lecturas = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

lecturas = np.array(input().split(), dtype=float)
fallas = lecturas == -1
print("Fallas:", fallas.sum())

lecturas[fallas] = np.nan
promedio = np.round(np.nanmean(lecturas), 1)
print("Promedio:", promedio)

lecturas[fallas] = promedio
print("Completas:", lecturas.tolist())
```

<!-- explicacion -->
Si las fallas se dejaran como `-1`, el promedio bajaría. Marcarlas como `NaN` las saca de la cuenta de `np.nanmean`. La máscara se guarda antes de cambiar los datos, porque después de poner `NaN` ya no hay ningún `-1` que buscar.

<!-- pasos -->
1. Arma una máscara con las lecturas que son -1, y guárdala.
2. Suma la máscara para contar las fallas.
3. Marca esas lecturas como datos que faltan.
4. Calcula el promedio que ignora lo que falta, y redondéalo.
5. Con la misma máscara, pon ese promedio donde había fallas.

<!-- ojo -->
El reemplazo usa el promedio ya redondeado.

<!-- pregunta -->
```quiz
question: Las lecturas son 20, -1 y 22. ¿Cuál es el promedio?
options:
  - "13.7"
  - "21.0"
  - "20.5"
answer: 1
explain: "La falla no cuenta: es el promedio de 20 y 22."
```
