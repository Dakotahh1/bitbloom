---
title: El mayor de tres
difficulty: facil
minutes: 6
tags:
  - if
  - elif
summary: Encuentra el mayor de tres números usando decisiones.
tests:
  - in: |
      4
      9
      2
    out: |
      9
  - in: |
      7
      7
      3
    out: |
      7
  - in: |
      -5
      -2
      -8
    out: |
      -2
    hidden: true
---

Lee tres números enteros, uno por línea, y muestra el mayor. Resuélvelo con `if` y `elif`, sin usar `max`: en el control es justo lo que te van a pedir.

```output
9
```

<!-- plantilla -->
```python
a = int(input())
b = int(input())
c = int(input())

```

<!-- solucion -->
```python
a = int(input())
b = int(input())
c = int(input())
if a >= b and a >= c:
    print(a)
elif b >= c:
    print(b)
else:
    print(c)
```

<!-- explicacion -->
Si `a` es mayor o igual que los otros dos, es el mayor. Si no lo es, el mayor está entre `b` y `c`, y basta una comparación más. Usar `>=` en vez de `>` evita problemas cuando hay números repetidos.
