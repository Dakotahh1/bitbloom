---
title: Dos semanas de visitas
difficulty: facil
minutes: 12
tags:
  - plot
  - legend
summary: Compara las visitas diarias de dos semanas con un gráfico de líneas.
tests:
  - in: |
      120 135 128 150 170 90 80
      110 140 160 155 190 120 95
    figures: 1
    out: |
      Semana pasada: 873 visitas
      Esta semana: 970 visitas
      Cambio: 11.1 %
  - in: |
      200 210 190 205 220 180 170
      180 190 170 175 200 150 160
    hidden: true
    figures: 1
    out: |
      Semana pasada: 1375 visitas
      Esta semana: 1225 visitas
      Cambio: -10.9 %
  - in: |
      50 50 50 50 50 50 50
      50 50 50 50 50 50 50
    hidden: true
    figures: 1
    out: |
      Semana pasada: 350 visitas
      Esta semana: 350 visitas
      Cambio: 0.0 %
---

La entrada trae dos líneas con las visitas diarias a un sitio web, de lunes a domingo: primero las de la semana pasada y después las de esta semana. Muestra el total de cada semana y el cambio porcentual de una a otra, con un decimal.

Después dibuja las dos semanas en un mismo gráfico de líneas, con los días en el eje x, una leyenda que diga `Semana pasada` y `Esta semana`, y el título `Visitas por día`.

Con la entrada:

```
120 135 128 150 170 90 80
110 140 160 155 190 120 95
```

```output
Semana pasada: 873 visitas
Esta semana: 970 visitas
Cambio: 11.1 %
```

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

dias = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]
pasada = np.array(input().split(), dtype=int)
actual = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

dias = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"]
pasada = np.array(input().split(), dtype=int)
actual = np.array(input().split(), dtype=int)

print("Semana pasada:", pasada.sum(), "visitas")
print("Esta semana:", actual.sum(), "visitas")
cambio = (actual.sum() - pasada.sum()) / pasada.sum() * 100
print(f"Cambio: {cambio:.1f} %")

plt.plot(dias, pasada, label="Semana pasada")
plt.plot(dias, actual, label="Esta semana")
plt.title("Visitas por día")
plt.legend()
plt.show()
```

<!-- explicacion -->
Cada `plt.plot` agrega una línea al mismo gráfico, y `label` es el texto que `plt.legend()` muestra para ella. El cambio porcentual se mide contra la semana pasada, que es la referencia.
