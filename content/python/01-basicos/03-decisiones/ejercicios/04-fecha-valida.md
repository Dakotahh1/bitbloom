---
title: ¿Existe esa fecha?
difficulty: dificil
minutes: 15
tags:
  - if
  - años bisiestos
summary: Revisa si un día, mes y año forman una fecha real, considerando los bisiestos.
hints:
  - Primero calcula cuántos días tiene el mes. Abril, junio, septiembre y noviembre tienen 30; febrero depende del año; el resto, 31.
  - text: Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400.
    after: 2
  - text: Con los días del mes calculados, la fecha es válida si el mes está entre 1 y 12 y el día entre 1 y esa cantidad.
    after: 3
tests:
  - in: |-
      29
      2
      2024
    out: |
      Fecha válida
  - in: |-
      31
      4
      2025
    out: |
      Fecha inválida
  - in: |-
      15
      13
      2025
    out: |
      Fecha inválida
  - in: |-
      29
      2
      1900
    hidden: true
    out: |
      Fecha inválida
  - in: |-
      29
      2
      2000
    hidden: true
    out: |
      Fecha válida
  - in: |-
      31
      12
      2025
    hidden: true
    out: |
      Fecha válida
  - in: |-
      0
      5
      2025
    hidden: true
    out: |
      Fecha inválida
---

Lee tres enteros en líneas distintas: día, mes y año (el año es positivo). Muestra `Fecha válida` si la fecha existe en el calendario o `Fecha inválida` si no.

Febrero tiene 29 días en los años bisiestos. Un año es bisiesto si es divisible por 4 pero no por 100, salvo que también sea divisible por 400: 2024 y 2000 son bisiestos, 1900 no.

Con la entrada:

```
29
2
2024
```

La salida es:

```output
Fecha válida
```

<!-- plantilla -->
```python
dia = int(input())
mes = int(input())
anio = int(input())

```

<!-- solucion -->
```python
dia = int(input())
mes = int(input())
anio = int(input())

if mes in (4, 6, 9, 11):
    dias_mes = 30
elif mes == 2:
    if (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0:
        dias_mes = 29
    else:
        dias_mes = 28
else:
    dias_mes = 31

if 1 <= mes <= 12 and 1 <= dia <= dias_mes:
    print("Fecha válida")
else:
    print("Fecha inválida")
```

<!-- explicacion -->
El problema se separa en dos pasos: calcular cuántos días tiene el mes y después comparar. `mes in (4, 6, 9, 11)` reemplaza cuatro comparaciones con `or`, y las comparaciones encadenadas dejan la condición final muy legible.

<!-- pasos -->
1. Averigua cuántos días tiene el mes: 30, 31 o, si es febrero, 28 o 29.
2. Para febrero, revisa si el año es bisiesto.
3. La fecha existe si el mes está entre 1 y 12, y el día entre 1 y los que tiene ese mes.

<!-- ojo -->
También puede llegar un mes 13 o un día 0.
