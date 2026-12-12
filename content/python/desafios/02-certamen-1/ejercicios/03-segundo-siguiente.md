---
title: Un segundo después
difficulty: media
minutes: 30
tags:
  - if
  - f-strings
summary: Muestra la hora que marca un reloj un segundo después de la hora dada.
tests:
  - in: |-
      14
      59
      59
    out: |
      15:00:00
  - in: |-
      23
      59
      59
    out: |
      00:00:00
  - in: |-
      8
      5
      9
    hidden: true
    out: |
      08:05:10
  - in: |-
      9
      59
      30
    hidden: true
    out: |
      09:59:31
---

Lee una hora del día en tres líneas: horas (0 a 23), minutos y segundos (0 a 59). Muestra la hora que marca el reloj un segundo después, en formato `HH:MM:SS` con dos dígitos en cada parte. Después de las 23:59:59 viene las 00:00:00.

Con la entrada:

```
14
59
59
```

La salida es:

```output
15:00:00
```

<!-- plantilla -->
```python
h = int(input())
m = int(input())
s = int(input())

```

<!-- solucion -->
```python
h = int(input())
m = int(input())
s = int(input())

s += 1
if s == 60:
    s = 0
    m += 1
    if m == 60:
        m = 0
        h += 1
        if h == 24:
            h = 0

print(f"{h:02d}:{m:02d}:{s:02d}")
```

<!-- explicacion -->
Cada unidad que llega a su límite vuelve a 0 y le suma uno a la siguiente, como un cuentakilómetros. Las decisiones anidadas aseguran que solo se revise el minuto si el segundo se desbordó, y así. El formato `:02d` completa con un cero a la izquierda.
