---
title: De segundos a horas
difficulty: media
minutes: 8
tags:
  - división entera
  - módulo
summary: Convierte una cantidad de segundos en horas, minutos y segundos.
hints:
  - Una hora tiene 3600 segundos. Las horas completas son total // 3600.
  - text: Lo que sobra después de quitar las horas es total % 3600. Divide eso por 60 para los minutos.
    after: 2
tests:
  - in: '7509'
    out: |
      2 h 5 min 9 s
  - in: '59'
    out: |
      0 h 0 min 59 s
  - in: '3600'
    hidden: true
    out: |
      1 h 0 min 0 s
  - in: '86399'
    hidden: true
    out: |
      23 h 59 min 59 s
---

El cronómetro de una carrera entrega el tiempo total en segundos. Lee esa cantidad (un entero) y muéstrala en horas, minutos y segundos.

Con la entrada `7509`:

```output
2 h 5 min 9 s
```

<!-- plantilla -->
```python
total = int(input())

```

<!-- solucion -->
```python
total = int(input())

horas = total // 3600
minutos = total % 3600 // 60
segundos = total % 60

print(f"{horas} h {minutos} min {segundos} s")
```

<!-- explicacion -->
`//` cuenta cuántas horas completas caben y `%` deja lo que sobra. En `total % 3600 // 60`, Python calcula de izquierda a derecha porque `%` y `//` tienen la misma prioridad: primero el resto y después la división.

<!-- pasos -->
1. Averigua cuántas horas completas caben: cada hora tiene 3600 segundos.
2. Con lo que sobra, averigua cuántos minutos completos caben.
3. Los segundos son lo que queda al final.
4. Muestra los tres valores en una línea.

<!-- ojo -->
Si no alcanza para una hora o para un minuto, igual se muestra el 0.
