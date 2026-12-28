---
title: De Celsius a Fahrenheit
difficulty: facil
minutes: 6
tags:
  - arreglos
  - dtype
summary: Convierte una línea de temperaturas a Fahrenheit, sin ciclos.
hints:
  - Con np.array(input().split(), dtype=float) tienes las temperaturas en un arreglo.
  - text: La fórmula se aplica al arreglo completo de una vez. Para redondear usa np.round(arreglo, 1), y para contar, el atributo size.
    after: 2
tests:
  - in: 12.5 14 9.8 21.3
    out: |
      [54.5 57.2 49.6 70.3]
      Mediciones: 4
  - in: 0 37 100
    out: |
      [ 32.   98.6 212. ]
      Mediciones: 3
  - in: -40 -10.5 8
    hidden: true
    out: |
      [-40.   13.1  46.4]
      Mediciones: 3
  - in: '25'
    hidden: true
    out: |
      [77.]
      Mediciones: 1
check: tokens
---

Una estación meteorológica entrega sus temperaturas en grados Celsius, en una sola línea y separadas por espacios. Conviértelas a Fahrenheit con la fórmula `F = C × 9 / 5 + 32` y muestra el arreglo redondeado a un decimal con `np.round`. Después muestra cuántas mediciones hay.

Con la entrada `12.5 14 9.8 21.3`:

```output
[54.5 57.2 49.6 70.3]
Mediciones: 4
```

<!-- plantilla -->
```python
import numpy as np

celsius = np.array(input().split(), dtype=float)

```

<!-- solucion -->
```python
import numpy as np

celsius = np.array(input().split(), dtype=float)
fahrenheit = celsius * 9 / 5 + 32
print(np.round(fahrenheit, 1))
print("Mediciones:", celsius.size)
```

<!-- explicacion -->
La fórmula se escribe igual que para un solo número, pero se aplica a todo el arreglo. En Python puro habrías necesitado un ciclo que recorriera la lista y fuera llenando otra.

<!-- pasos -->
1. La plantilla ya convierte la línea en un arreglo de decimales.
2. Aplica la fórmula al arreglo completo, sin un ciclo.
3. Muestra el resultado redondeado a un decimal.
4. La cantidad de mediciones es cuántos elementos tiene el arreglo.

<!-- ojo -->
El redondeo es para mostrar: va al final, después de toda la cuenta.

<!-- pregunta -->
```quiz
question: ¿Cuánto son 10 grados Celsius en Fahrenheit?
options:
  - "18"
  - "42"
  - "50"
answer: 2
explain: "10 × 9 / 5 son 18, y 18 + 32 son 50."
```
