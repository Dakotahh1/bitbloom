---
title: Notas por tramo
difficulty: dificil
minutes: 15
tags:
  - máscaras
  - bar
summary: Cuenta cuántas notas caen en cada tramo y grafica las cuentas con barras.
hints:
  - 'Un tramo es una máscara con dos condiciones: (notas >= desde) & (notas < hasta). Su suma cuenta las notas.'
  - text: Recorre los tramos con un ciclo y guarda cada cuenta en una lista. plt.bar(nombres, cuentas) las dibuja.
    after: 2
tests:
  - in: |
      3.2 4.5 5.1 6.3 4.0 2.8 5.9 6.8 4.4 5.5 3.9 6.1 5.0 5.7
    figures: 1
    out: |
      1.0 a 3.9: 3 (21.4 %)
      4.0 a 4.9: 3 (21.4 %)
      5.0 a 5.9: 5 (35.7 %)
      6.0 a 7.0: 3 (21.4 %)
  - in: |
      7.0 1.0 4.0
    hidden: true
    figures: 1
    out: |
      1.0 a 3.9: 1 (33.3 %)
      4.0 a 4.9: 1 (33.3 %)
      5.0 a 5.9: 0 (0.0 %)
      6.0 a 7.0: 1 (33.3 %)
check: tokens
---

La entrada trae las notas de un curso, de 1.0 a 7.0. Cuenta cuántas caen en cada uno de estos tramos: de 1.0 a 3.9, de 4.0 a 4.9, de 5.0 a 5.9 y de 6.0 a 7.0. Muestra cada tramo con su cuenta y el porcentaje del curso que representa, con un decimal.

Después dibuja un gráfico de barras con una barra por tramo, el título `Notas por tramo` y `Estudiantes` como nombre del eje y.

Con la entrada `3.2 4.5 5.1 6.3 4.0 2.8 5.9 6.8 4.4 5.5 3.9 6.1 5.0 5.7`:

```output
1.0 a 3.9: 3 (21.4 %)
4.0 a 4.9: 3 (21.4 %)
5.0 a 5.9: 5 (35.7 %)
6.0 a 7.0: 3 (21.4 %)
```

<!-- plantilla -->
```python
import numpy as np
import matplotlib.pyplot as plt

notas = np.array(input().split(), dtype=float)
nombres = ["1.0 a 3.9", "4.0 a 4.9", "5.0 a 5.9", "6.0 a 7.0"]

```

<!-- solucion -->
```python
import numpy as np
import matplotlib.pyplot as plt

notas = np.array(input().split(), dtype=float)
nombres = ["1.0 a 3.9", "4.0 a 4.9", "5.0 a 5.9", "6.0 a 7.0"]
limites = [1.0, 4.0, 5.0, 6.0, 7.1]

cuentas = []
for i in range(4):
    en_tramo = (notas >= limites[i]) & (notas < limites[i + 1])
    cuentas.append(en_tramo.sum())
for i in range(4):
    print(f"{nombres[i]}: {cuentas[i]} ({cuentas[i] / notas.size * 100:.1f} %)")

plt.bar(nombres, cuentas)
plt.title("Notas por tramo")
plt.ylabel("Estudiantes")
plt.show()
```

<!-- explicacion -->
Cada tramo incluye su límite inferior y excluye el superior, así que un 4.0 cae en el segundo tramo y no en el primero. El último límite es 7.1 para que el 7.0 quede incluido. Un histograma haría parecido, pero con tramos propios y nombres claros el gráfico de barras se entiende mejor.

<!-- pasos -->
1. Anota dónde parte cada tramo. Cada uno llega hasta justo antes del siguiente.
2. Por cada tramo, cuenta las notas que cumplen las dos condiciones.
3. Muestra el nombre, la cuenta y el porcentaje sobre todas las notas.
4. Dibuja una barra por tramo, con el título y el nombre del eje y.

<!-- ojo -->
El último tramo incluye el 7.0.

<!-- pregunta -->
```quiz
question: ¿En qué tramo cae un 4.0?
options:
  - De 1.0 a 3.9
  - De 4.0 a 4.9
  - En los dos
answer: 1
explain: Cada nota cae en un solo tramo, y el 4.0 abre el segundo.
```
