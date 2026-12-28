---
title: Salas para una prueba
difficulty: dificil
minutes: 10
tags:
  - división entera
  - resto
summary: Calcula cuántas salas se necesitan para un curso y cuántos alumnos quedan en la última, sin usar if.
hints:
  - alumnos // capacidad cuenta solo las salas que se llenan. Si sobra alguien, hace falta una más.
  - text: Sumar capacidad - 1 a los alumnos antes de dividir hace que cualquier resto agregue una sala, y que una división exacta no agregue nada.
    after: 2
  - text: Todas las salas menos la última van llenas. Los alumnos de la última son el total menos los que caben en las otras.
    after: 3
tests:
  - in: |-
      100
      30
    out: |
      Salas necesarias: 4
      Alumnos en la última sala: 10
  - in: |-
      90
      30
    out: |
      Salas necesarias: 3
      Alumnos en la última sala: 30
  - in: |-
      1
      40
    hidden: true
    out: |
      Salas necesarias: 1
      Alumnos en la última sala: 1
  - in: |-
      41
      40
    hidden: true
    out: |
      Salas necesarias: 2
      Alumnos en la última sala: 1
  - in: |-
      35
      7
    hidden: true
    out: |
      Salas necesarias: 5
      Alumnos en la última sala: 7
---

Para una prueba hay que repartir a los alumnos de un curso en salas con la misma capacidad, llenando una sala antes de pasar a la siguiente. Lee la cantidad de alumnos (al menos 1) y la capacidad de cada sala, y muestra cuántas salas se necesitan y cuántos alumnos quedan en la última.

Todavía no has visto `if`: resuélvelo solo con operaciones.

Con la entrada:

```
100
30
```

La salida es:

```output
Salas necesarias: 4
Alumnos en la última sala: 10
```

<!-- plantilla -->
```python
alumnos = int(input())
capacidad = int(input())
```

<!-- solucion -->
```python
alumnos = int(input())
capacidad = int(input())
salas = (alumnos + capacidad - 1) // capacidad
ultima = alumnos - (salas - 1) * capacidad
print(f"Salas necesarias: {salas}")
print(f"Alumnos en la última sala: {ultima}")
```

<!-- explicacion -->
La división entera redondea hacia abajo, y aquí hace falta redondear hacia arriba: con 100 alumnos y salas de 30, 100 // 30 da 3, pero se necesitan 4. Sumar `capacidad - 1` antes de dividir resuelve los dos casos a la vez: con resto, el numerador alcanza a pasar al múltiplo siguiente; con 90 alumnos, 119 // 30 sigue dando 3. La última sala recibe a los que no caben en las otras, que van llenas.

<!-- pasos -->
1. Piensa cuántas salas se llenan y si queda gente sin lugar.
2. Para redondear hacia arriba, súmale a los alumnos la capacidad menos uno antes de dividir.
3. En la última sala quedan los alumnos que no cupieron en las anteriores.

<!-- ojo -->
Si el reparto es exacto, la última sala queda llena, no vacía.
