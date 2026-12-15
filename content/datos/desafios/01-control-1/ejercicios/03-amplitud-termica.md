---
title: Amplitud térmica
difficulty: media
minutes: 15
tags:
  - operaciones
  - argmax
  - tolist
summary: Compara las máximas y mínimas de una semana.
tests:
  - in: |
      24.1 22.5 27.3 25.0 19.8 26.4 28.0
      11.6 13.5 13.1 14.9 11.1 13.4 16.6
    out: |
      Amplitudes: [12.5, 9.0, 14.2, 10.1, 8.7, 13.0, 11.4]
      Mayor amplitud: día 3 (14.2 °C)
      Días sobre el promedio: 4
  - in: |
      15 15 15 15 15 15 15
      10 10 10 10 10 10 10
    hidden: true
    out: |
      Amplitudes: [5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0]
      Mayor amplitud: día 1 (5.0 °C)
      Días sobre el promedio: 0
  - in: |
      30.2 31.5 29.9 33.0 32.1 30.0 28.4
      12.0 14.2 18.5 13.1 15.0 16.6 17.9
    hidden: true
    out: |
      Amplitudes: [18.2, 17.3, 11.4, 19.9, 17.1, 13.4, 10.5]
      Mayor amplitud: día 4 (19.9 °C)
      Días sobre el promedio: 4
---

La entrada trae dos líneas con siete números cada una: las temperaturas máximas y las mínimas de una semana, de lunes a domingo. La **amplitud térmica** de un día es su máxima menos su mínima.

Muestra las siete amplitudes redondeadas a un decimal, como lista. Después muestra el día de mayor amplitud, contando desde 1, con su amplitud, y cuántos días tuvieron una amplitud mayor que el promedio de la semana. Si hay empate, vale el primer día.

Con la entrada:

```
24.1 22.5 27.3 25.0 19.8 26.4 28.0
11.6 13.5 13.1 14.9 11.1 13.4 16.6
```

```output
Amplitudes: [12.5, 9.0, 14.2, 10.1, 8.7, 13.0, 11.4]
Mayor amplitud: día 3 (14.2 °C)
Días sobre el promedio: 4
```

<!-- plantilla -->
```python
import numpy as np

maximas = np.array(input().split(), dtype=float)
minimas = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

maximas = np.array(input().split(), dtype=float)
minimas = np.array(input().split(), dtype=float)

amplitud = np.round(maximas - minimas, 1)
print("Amplitudes:", amplitud.tolist())
dia = amplitud.argmax()
print(f"Mayor amplitud: día {dia + 1} ({amplitud[dia]} °C)")
print("Días sobre el promedio:", (amplitud > amplitud.mean()).sum())
```

<!-- explicacion -->
La resta de dos arreglos va posición por posición, así que las siete amplitudes salen en una sola línea. Se redondean antes de compararlas: 24.1 - 11.6 da 12.500000000000002 en decimal binario, y redondeado es 12.5.
