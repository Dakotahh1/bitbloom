---
title: Meta de kilómetros
difficulty: facil
minutes: 8
tags:
  - cumsum
  - máscaras
summary: Acumula los kilómetros de cada día y encuentra el día en que se cumple la meta.
hints:
  - km.cumsum() entrega lo acumulado hasta cada día.
  - text: Contar los días en que lo acumulado sigue bajo la meta dice cuántos días pasaron antes de cumplirla.
    after: 2
tests:
  - in: |
      40
      5 8.5 0 10 12 6 3
    out: |
      Total: 44.5 km
      Acumulado: [5.0, 13.5, 13.5, 23.5, 35.5, 41.5, 44.5]
      Meta alcanzada el día 6
  - in: |
      100
      10 20 30
    hidden: true
    out: |
      Total: 60.0 km
      Acumulado: [10.0, 30.0, 60.0]
      Faltaron 40.0 km
  - in: |
      10
      12 1
    hidden: true
    out: |
      Total: 13.0 km
      Acumulado: [12.0, 13.0]
      Meta alcanzada el día 1
---

La primera línea de la entrada trae una meta de kilómetros, y la segunda los kilómetros que una persona corrió cada día. Muestra el total y lo acumulado día a día, con un decimal. Después muestra el día en que alcanzó la meta, contando desde 1. Si no la alcanzó, muestra cuántos kilómetros le faltaron, como en `Faltaron 12.5 km`.

Con la entrada:

```
40
5 8.5 0 10 12 6 3
```

```output
Total: 44.5 km
Acumulado: [5.0, 13.5, 13.5, 23.5, 35.5, 41.5, 44.5]
Meta alcanzada el día 6
```

<!-- plantilla -->
```python
import numpy as np

meta = float(input())
km = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

meta = float(input())
km = np.array(input().split(), dtype=float)

acumulado = km.cumsum()
print(f"Total: {km.sum():.1f} km")
print("Acumulado:", acumulado.round(1).tolist())

antes = (acumulado < meta).sum()
if antes == km.size:
    print(f"Faltaron {meta - acumulado[-1]:.1f} km")
else:
    print("Meta alcanzada el día", antes + 1)
```

<!-- explicacion -->
Lo acumulado nunca baja, así que los días bajo la meta son todos los primeros. Si son 5, la meta se cumplió el día 6. Si todos los días quedaron bajo la meta, no se alcanzó.

<!-- pasos -->
1. Muestra la suma de todos los kilómetros.
2. Calcula lo acumulado día a día, y muéstralo con un decimal.
3. Cuenta cuántos días terminaron con menos que la meta.
4. Si son todos, no la alcanzó: le faltó la meta menos lo último acumulado.
5. Si no, la alcanzó en el día siguiente a esos.

<!-- ojo -->
Un día puede tener 0 kilómetros, y también cuenta como día.

<!-- pregunta -->
```quiz
question: La meta es 10 y los kilómetros son 4, 6 y 3. ¿Qué día la alcanza?
options:
  - El 1
  - El 2
  - El 3
answer: 1
explain: Al terminar el día 2 lleva justo 10, y con eso ya llegó.
```
