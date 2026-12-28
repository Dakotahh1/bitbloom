---
title: Peso del cachorro
difficulty: facil
minutes: 8
tags:
  - plot
  - cortes
summary: Grafica el peso semanal de un cachorro y calcula cuánto subió cada semana.
hints:
  - pesos[1:] - pesos[:-1] resta cada peso menos el anterior, sin ciclos.
  - text: Para el eje x, np.arange(1, n + 1) numera las semanas desde 1.
    after: 2
tests:
  - in: |
      2.1 2.6 3.2 3.7 4.5 5.0 5.4 6.1
    figures: 1
    out: |
      Aumento por semana: [0.5, 0.6, 0.5, 0.8, 0.5, 0.4, 0.7]
      Mayor aumento: semana 5
  - in: |
      1.0 1.5 1.7
    hidden: true
    figures: 1
    out: |
      Aumento por semana: [0.5, 0.2]
      Mayor aumento: semana 2
check: tokens
---

La entrada trae el peso de un cachorro en kilos, medido una vez por semana. Muestra cuánto subió cada semana respecto de la anterior, con un decimal y como lista, y la semana con el mayor aumento, contando desde 1. Después grafica el peso con una línea con puntos, con el título `Peso del cachorro`, `Semana` y `kg` como nombres de los ejes y una grilla suave.

Con la entrada `2.1 2.6 3.2 3.7 4.5 5.0 5.4 6.1`:

```output
Aumento por semana: [0.5, 0.6, 0.5, 0.8, 0.5, 0.4, 0.7]
Mayor aumento: semana 5
```

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

pesos = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

pesos = np.array(input().split(), dtype=float)
aumentos = np.round(pesos[1:] - pesos[:-1], 1)
print("Aumento por semana:", aumentos.tolist())
print("Mayor aumento: semana", aumentos.argmax() + 2)

semanas = np.arange(1, pesos.size + 1)
plt.plot(semanas, pesos, marker="o")
plt.title("Peso del cachorro")
plt.xlabel("Semana")
plt.ylabel("kg")
plt.grid(alpha=0.3)
plt.show()
```

<!-- explicacion -->
El primer aumento es el de la semana 2 respecto de la 1, así que la posición 0 de `aumentos` corresponde a la semana 2: por eso se suma 2 y no 1. Los cortes `pesos[1:]` y `pesos[:-1]` tienen el mismo largo y quedan desfasados en uno, que es justo lo que se necesita para restar cada peso menos el anterior.

<!-- pasos -->
1. Resta a cada peso el de la semana anterior: todos menos el primero, menos todos menos el último.
2. Redondea y muestra la lista.
3. Busca la posición del mayor aumento y conviértela en el número de la semana.
4. Dibuja el peso según la semana, con puntos, título, ejes y grilla.

<!-- ojo -->
Hay un aumento menos que pesos: la primera semana no tiene con qué compararse.

<!-- pregunta -->
```quiz
question: Los pesos son 2.0, 2.5 y 3.5. ¿Cuál es la semana con el mayor aumento?
options:
  - La 1
  - La 2
  - La 3
answer: 2
explain: De la semana 2 a la 3 subió 1.0 kg.
```
