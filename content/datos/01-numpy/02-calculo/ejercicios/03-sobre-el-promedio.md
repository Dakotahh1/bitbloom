---
title: Días sobre el promedio
difficulty: media
minutes: 10
tags:
  - máscaras
  - mean
summary: Usa una máscara para contar y ubicar los días con ventas sobre el promedio.
hints:
  - La comparación ventas > ventas.mean() entrega una máscara. Su suma cuenta los True.
  - text: Para saber qué días son, crea los números de día con np.arange(1, n + 1) y fíltralos con la misma máscara.
    after: 2
tests:
  - in: 120 180 95 210 160 148
    out: |
      Promedio: 152.2
      Días sobre el promedio: 3
      Días: [2 4 5]
  - in: 50 50 50 51
    out: |
      Promedio: 50.2
      Días sobre el promedio: 1
      Días: [4]
  - in: 300 10 10 10 10 10 10
    hidden: true
    out: |
      Promedio: 51.4
      Días sobre el promedio: 1
      Días: [1]
---

La entrada trae las ventas diarias de un almacén, en miles de pesos. Muestra el promedio con un decimal, cuántos días vendieron más que el promedio y qué días fueron, contando desde 1.

Con la entrada `120 180 95 210 160 148`:

```output
Promedio: 152.2
Días sobre el promedio: 3
Días: [2 4 5]
```

<!-- plantilla -->
```python
import numpy as np

ventas = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

ventas = np.array(input().split(), dtype=float)
promedio = ventas.mean()
sobre = ventas > promedio
dias = np.arange(1, ventas.size + 1)

print(f"Promedio: {promedio:.1f}")
print("Días sobre el promedio:", sobre.sum())
print("Días:", dias[sobre])
```

<!-- explicacion -->
La misma máscara sirve dos veces: su suma cuenta los días, y usada como índice sobre `dias` entrega cuáles son. Las dos cosas salen sin recorrer el arreglo.

<!-- pasos -->
1. Calcula el promedio de las ventas.
2. Compara todas con el promedio: eso entrega un verdadero o falso por día.
3. Suma esos valores para saber cuántos son.
4. Crea un arreglo con los números de los días, desde 1, y quédate con los que cumplen.

<!-- ojo -->
Se piden los días, y no lo que se vendió en ellos.

<!-- pregunta -->
```quiz
question: Las ventas son 10, 20 y 30. ¿Qué días están sobre el promedio?
options:
  - El 2 y el 3
  - Solo el 3
  - Ninguno
answer: 1
explain: El promedio es 20, y el día 2 lo iguala, pero no lo pasa.
```
