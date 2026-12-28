---
title: Antes y después
difficulty: facil
minutes: 8
tags:
  - subplots
  - hist
summary: Compara los tiempos de una tarea antes y después de un cambio con dos histogramas.
hints:
  - fig, (izq, der) = plt.subplots(1, 2) deja los dos ejes con nombre.
  - text: izq.hist(antes, bins=5) dibuja el histograma en el eje de la izquierda, e izq.set_title le pone título.
    after: 2
tests:
  - in: |
      12 15 11 18 14 16 13 17 15 14
      9 11 8 12 10 13 9 11 10 12
    figures: 1
    out: |
      Antes: 14.5 min
      Después: 10.5 min
      Mejora: 27.6 %
  - in: |
      10 10 10 10
      8 8 8 8
    hidden: true
    figures: 1
    out: |
      Antes: 10.0 min
      Después: 8.0 min
      Mejora: 20.0 %
check: tokens
---

La entrada trae dos líneas con los minutos que demoró una tarea, primero antes de cambiar el procedimiento y después con el procedimiento nuevo. Muestra el promedio de cada línea y la mejora en porcentaje, todo con un decimal.

Después dibuja una figura con dos histogramas lado a lado, de 5 intervalos cada uno: a la izquierda los tiempos de antes, con el título `Antes`, y a la derecha los de después, con el título `Después`.

Con la entrada:

```
12 15 11 18 14 16 13 17 15 14
9 11 8 12 10 13 9 11 10 12
```

```output
Antes: 14.5 min
Después: 10.5 min
Mejora: 27.6 %
```

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

antes = np.array(input().split(), dtype=float)
despues = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

antes = np.array(input().split(), dtype=float)
despues = np.array(input().split(), dtype=float)
print(f"Antes: {antes.mean():.1f} min")
print(f"Después: {despues.mean():.1f} min")
mejora = (antes.mean() - despues.mean()) / antes.mean() * 100
print(f"Mejora: {mejora:.1f} %")

fig, (izq, der) = plt.subplots(1, 2)
izq.hist(antes, bins=5)
izq.set_title("Antes")
der.hist(despues, bins=5)
der.set_title("Después")
plt.show()
```

<!-- explicacion -->
Con `plt.subplots(1, 2)` cada histograma queda en su propio eje, y los dos se ven a la vez. Ojo: cada eje elige su propia escala, así que conviene mirar los números del eje x antes de comparar las formas.

<!-- pasos -->
1. Calcula el promedio de cada línea y muéstralos.
2. La mejora es cuánto bajó el promedio, comparado con el de antes.
3. Crea una figura con dos gráficos, uno al lado del otro.
4. Dibuja un histograma en cada uno, con 5 intervalos y su título.

<!-- ojo -->
El porcentaje es sobre el promedio de antes, y no sobre el de después.

<!-- pregunta -->
```quiz
question: Antes demoraba 20 minutos, y ahora, 15. ¿Cuál es la mejora?
options:
  - "5.0 %"
  - "25.0 %"
  - "33.3 %"
answer: 1
explain: Bajó 5 minutos de los 20 que eran.
```
