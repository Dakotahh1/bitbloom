---
title: "¿Qué día cae?"
difficulty: dificil
minutes: 30
tags:
  - decisiones
  - operadores
  - fechas
summary: Calcula el día de la semana de una fecha con la congruencia de Zeller y dice si es feriado.
tests:
  - in: |-
      18
      9
      2026
    out: |
      Viernes
      Feriado
  - in: |-
      1
      3
      2027
    out: |
      Lunes
      Día hábil
  - in: |-
      1
      1
      2028
    out: |
      Sábado
      Feriado
  - in: |-
      29
      2
      2024
    hidden: true
    out: |
      Jueves
      Día hábil
  - in: |-
      21
      5
      2033
    hidden: true
    out: |
      Sábado
      Feriado
  - in: |-
      7
      12
      2025
    hidden: true
    out: |
      Domingo
      Fin de semana
  - in: |-
      25
      12
      1999
    hidden: true
    out: |
      Sábado
      Feriado
  - in: |-
      19
      9
      2030
    hidden: true
    out: |
      Jueves
      Feriado
  - in: |-
      14
      2
      2000
    hidden: true
    out: |
      Lunes
      Día hábil
  - in: |-
      31
      12
      2099
    hidden: true
    out: |
      Jueves
      Día hábil
---

La congruencia de Zeller calcula el día de la semana de cualquier fecha del calendario actual. Para el día `q`, el mes `m` y el año `a`:

1. Si el mes es enero o febrero, se cuenta como el mes 13 o 14 del año anterior: se suma 12 a `m` y se resta 1 a `a`.
2. Con `k = a % 100` y `j = a // 100` se calcula `h = (q + 13 * (m + 1) // 5 + k + k // 4 + j // 4 + 5 * j) % 7`.
3. `h` vale 0 para el sábado, 1 para el domingo, 2 para el lunes y así hasta 6 para el viernes.

Lee el día, el mes y el año, cada uno en una línea, y muestra el día de la semana. En la línea siguiente indica si es `Feriado`, `Fin de semana` o `Día hábil`. Para este ejercicio, los feriados son el 1 de enero, el 1 de mayo, el 21 de mayo, el 18 y el 19 de septiembre y el 25 de diciembre. Un feriado que cae sábado o domingo se informa como `Feriado`.

La fecha siempre es válida.

Con la entrada:

```
18
9
2026
```

La salida es:

```output
Viernes
Feriado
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

m = mes
a = anio
if m < 3:
    m += 12
    a -= 1
k = a % 100
j = a // 100
h = (dia + 13 * (m + 1) // 5 + k + k // 4 + j // 4 + 5 * j) % 7

if h == 0:
    print("Sábado")
elif h == 1:
    print("Domingo")
elif h == 2:
    print("Lunes")
elif h == 3:
    print("Martes")
elif h == 4:
    print("Miércoles")
elif h == 5:
    print("Jueves")
else:
    print("Viernes")

feriado = (
    (dia == 1 and mes == 1)
    or (dia == 1 and mes == 5)
    or (dia == 21 and mes == 5)
    or ((dia == 18 or dia == 19) and mes == 9)
    or (dia == 25 and mes == 12)
)
if feriado:
    print("Feriado")
elif h <= 1:
    print("Fin de semana")
else:
    print("Día hábil")
```

<!-- explicacion -->
El ajuste de enero y febrero cambia el mes y el año, así que conviene hacerlo sobre copias (`m` y `a`): los feriados se revisan con el mes original. Con `h` en 0 o 1 la fecha cae en fin de semana, y el feriado se revisa antes para que gane cuando coinciden.
