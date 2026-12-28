---
title: La temperatura de la semana
difficulty: facil
minutes: 8
tags:
  - plot
  - show
summary: Grafica las temperaturas de una semana y muestra el día más caluroso.
hints:
  - Lee las temperaturas en una lista o arreglo y grafícalas con plt.plot(dias, temperaturas, marker="o").
  - text: El día más caluroso es la posición del máximo más 1. Con NumPy, argmax() te la entrega.
    after: 2
tests:
  - in: 24.1 26.3 22.8 21.0 25.5 28.2 27.4
    figures: 1
    out: |
      Día más caluroso: 6 (28.2 °C)
  - in: 15 14 16 13 12 17 11
    figures: 1
    out: |
      Día más caluroso: 6 (17.0 °C)
  - in: 30 30 29 31 31 28 27
    hidden: true
    figures: 1
    out: |
      Día más caluroso: 4 (31.0 °C)
---

La entrada trae las temperaturas máximas de una semana, de lunes a domingo. Dibuja un gráfico de líneas con un punto en cada día, el título `Temperatura máxima` y los ejes `Día` y `°C`, y muéstralo. Después muestra qué día, contando desde 1, fue el más caluroso y su temperatura. Si hay empate, vale el primero.

Con la entrada `24.1 26.3 22.8 21.0 25.5 28.2 27.4`:

```output
Día más caluroso: 6 (28.2 °C)
```

Además de ese texto, debe aparecer el gráfico.

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

temperaturas = np.array(input().split(), dtype=float)
dias = np.arange(1, 8)

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

temperaturas = np.array(input().split(), dtype=float)
dias = np.arange(1, 8)

plt.plot(dias, temperaturas, marker="o")
plt.title("Temperatura máxima")
plt.xlabel("Día")
plt.ylabel("°C")
plt.show()

mayor = temperaturas.argmax()
print(f"Día más caluroso: {mayor + 1} ({temperaturas[mayor]} °C)")
```

<!-- explicacion -->
La comprobación revisa el texto y que el programa muestre un gráfico. `argmax` entrega la primera posición del máximo, así que el empate del caso oculto se resuelve solo.

<!-- pasos -->
1. Dibuja una línea con los días en el eje x y las temperaturas en el eje y, con una marca en cada punto.
2. Ponle el título y los nombres de los ejes, y recién ahí muéstralo.
3. Busca la posición de la temperatura más alta y súmale uno.
4. Muestra ese día y su temperatura.

<!-- ojo -->
El título y los ejes llevan justo los textos que pide el enunciado.

<!-- pregunta -->
```quiz
question: La temperatura más alta está en la posición 2 del arreglo. ¿Qué día se muestra?
options:
  - El 2
  - El 3
  - El 1
answer: 1
explain: Las posiciones parten en 0, y los días, en 1.
```
