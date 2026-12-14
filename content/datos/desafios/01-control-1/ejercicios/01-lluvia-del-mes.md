---
title: Lluvia del mes
difficulty: facil
minutes: 10
tags:
  - máscaras
  - argmax
summary: Resume los milímetros de lluvia de un período.
tests:
  - in: |
      0 0 12.5 3 0 0 22 0 8 0
    out: |
      Total: 45.5 mm
      Días con lluvia: 4
      Día más lluvioso: 7 (22.0 mm)
      Promedio de los días con lluvia: 11.4 mm
  - in: |
      0 0 0
    out: |
      Total: 0.0 mm
      Días con lluvia: 0
      Sin lluvia
  - in: |
      5 5 1
    hidden: true
    out: |
      Total: 11.0 mm
      Días con lluvia: 3
      Día más lluvioso: 1 (5.0 mm)
      Promedio de los días con lluvia: 3.7 mm
  - in: |
      0 40.2 0 0 0.5
    hidden: true
    out: |
      Total: 40.7 mm
      Días con lluvia: 2
      Día más lluvioso: 2 (40.2 mm)
      Promedio de los días con lluvia: 20.4 mm
---

La entrada trae, en una línea, los milímetros de lluvia que cayeron cada día de un período. Muestra el total con un decimal y cuántos días llovió. Después muestra el día más lluvioso, contando desde 1, con sus milímetros, y el promedio de los días en que llovió, los dos con un decimal. Si hay empate, vale el primer día.

Si no llovió ningún día, en vez de esas dos últimas líneas muestra `Sin lluvia`.

Con la entrada `0 0 12.5 3 0 0 22 0 8 0`:

```output
Total: 45.5 mm
Días con lluvia: 4
Día más lluvioso: 7 (22.0 mm)
Promedio de los días con lluvia: 11.4 mm
```

<!-- plantilla -->
```python
import numpy as np

lluvia = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

lluvia = np.array(input().split(), dtype=float)
print(f"Total: {lluvia.sum():.1f} mm")
con_lluvia = lluvia[lluvia > 0]
print("Días con lluvia:", len(con_lluvia))

if len(con_lluvia) == 0:
    print("Sin lluvia")
else:
    dia = lluvia.argmax()
    print(f"Día más lluvioso: {dia + 1} ({lluvia[dia]:.1f} mm)")
    print(f"Promedio de los días con lluvia: {con_lluvia.mean():.1f} mm")
```

<!-- explicacion -->
La máscara `lluvia > 0` deja solo los días con lluvia, y su largo dice cuántos son. El promedio se saca de esos días, no de todo el período. Sin días de lluvia ese arreglo queda vacío, y su promedio no existiría: por eso el caso se revisa antes.
