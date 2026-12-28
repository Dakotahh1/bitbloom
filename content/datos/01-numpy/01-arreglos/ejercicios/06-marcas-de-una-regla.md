---
title: Marcas de una regla
difficulty: facil
minutes: 8
tags:
  - linspace
  - cortes
summary: Reparte las marcas de una regla con linspace y mide la distancia entre ellas.
hints:
  - np.linspace(0, largo, marcas) reparte las marcas incluyendo las dos puntas.
  - text: La separación es la resta de dos marcas seguidas, y marcas[1:-1] deja fuera las puntas.
    after: 2
tests:
  - in: |
      30 7
    out: |
      Marcas: [0.0, 5.0, 10.0, 15.0, 20.0, 25.0, 30.0]
      Separación: 5.0 cm
      Sin las puntas: [5.0, 10.0, 15.0, 20.0, 25.0]
      En milímetros: [0.0, 50.0, 100.0, 150.0, 200.0, 250.0, 300.0]
  - in: |
      12 5
    hidden: true
    out: |
      Marcas: [0.0, 3.0, 6.0, 9.0, 12.0]
      Separación: 3.0 cm
      Sin las puntas: [3.0, 6.0, 9.0]
      En milímetros: [0.0, 30.0, 60.0, 90.0, 120.0]
  - in: |
      1 5
    hidden: true
    out: |
      Marcas: [0.0, 0.25, 0.5, 0.75, 1.0]
      Separación: 0.25 cm
      Sin las puntas: [0.25, 0.5, 0.75]
      En milímetros: [0.0, 2.5, 5.0, 7.5, 10.0]
---

La entrada trae el largo de una regla en centímetros y cuántas marcas tiene, contando las dos puntas. Las marcas están repartidas en partes iguales. Muestra la posición de todas las marcas, la separación entre dos marcas seguidas, las marcas que no son puntas y las posiciones en milímetros. Muestra las listas con `tolist()`.

Con la entrada `30 7`:

```output
Marcas: [0.0, 5.0, 10.0, 15.0, 20.0, 25.0, 30.0]
Separación: 5.0 cm
Sin las puntas: [5.0, 10.0, 15.0, 20.0, 25.0]
En milímetros: [0.0, 50.0, 100.0, 150.0, 200.0, 250.0, 300.0]
```

<!-- plantilla -->
```python
import numpy as np

datos = input().split()
largo = float(datos[0])
cantidad = int(datos[1])

```

<!-- solucion -->
```python
import numpy as np

datos = input().split()
largo = float(datos[0])
cantidad = int(datos[1])

marcas = np.linspace(0, largo, cantidad)
print("Marcas:", marcas.tolist())
print("Separación:", marcas[1] - marcas[0], "cm")
print("Sin las puntas:", marcas[1:-1].tolist())
print("En milímetros:", (marcas * 10).tolist())
```

<!-- explicacion -->
`linspace` es la herramienta para "n puntos parejos entre dos valores", con los dos extremos incluidos. Con `arange` tendrías que calcular el paso tú y cuidar que el último valor no quede fuera.

<!-- pasos -->
1. Crea tantos valores como marcas, repartidos en partes iguales entre 0 y el largo.
2. La separación es la diferencia entre las dos primeras.
3. Las que no son puntas son todas, menos la primera y la última.
4. Para los milímetros, multiplica todas por 10.

<!-- ojo -->
La cantidad de marcas cuenta las dos puntas.

<!-- pregunta -->
```quiz
question: Una regla de 10 cm tiene 3 marcas. ¿Cuánto hay entre dos seguidas?
options:
  - "3.3 cm"
  - "5.0 cm"
  - "10.0 cm"
answer: 1
explain: Están en 0, 5 y 10. Tres marcas dejan dos espacios.
```
