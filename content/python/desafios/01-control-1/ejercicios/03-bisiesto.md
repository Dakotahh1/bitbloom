---
title: Año bisiesto
difficulty: media
minutes: 8
tags:
  - if
  - operadores lógicos
summary: Decide si un año es bisiesto con la regla del calendario gregoriano.
tests:
  - in: "2024"
    out: |
      bisiesto
  - in: "2023"
    out: |
      no bisiesto
  - in: "1900"
    out: |
      no bisiesto
    hidden: true
  - in: "2000"
    out: |
      bisiesto
    hidden: true
---

Un año es bisiesto si es divisible por 4, salvo los divisibles por 100, que solo son bisiestos si también son divisibles por 400. Lee un año y muestra `bisiesto` o `no bisiesto`.

```output
bisiesto
```

<!-- plantilla -->
```python
anio = int(input())

```

<!-- solucion -->
```python
anio = int(input())
if anio % 4 == 0 and (anio % 100 != 0 or anio % 400 == 0):
    print("bisiesto")
else:
    print("no bisiesto")
```

<!-- explicacion -->
La condición se lee igual que la regla: divisible por 4 **y** (no divisible por 100 **o** divisible por 400). Los paréntesis importan, porque `and` se evalúa antes que `or`.
