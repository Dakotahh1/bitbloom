---
title: El día del año
difficulty: media
minutes: 15
tags:
  - def
  - diseño modular
summary: Combina tres funciones para calcular qué número de día del año es una fecha.
hints:
  - es_bisiesto ya la conoces de decisiones. Úsala dentro de dias_del_mes para el caso de febrero.
  - text: dia_del_anio suma los días de todos los meses anteriores y después el día de la fecha.
    after: 2
  - text: Para los meses de 30 días puedes usar in con los cuatro meses, (4, 6, 9, 11).
    after: 3
tests:
  - in: |-
      1
      3
      2024
    out: |
      Es el día 61 del año
      Faltan 305 días para que termine
  - in: |-
      31
      12
      2023
    out: |
      Es el día 365 del año
      Faltan 0 días para que termine
  - in: |-
      1
      1
      2000
    hidden: true
    out: |
      Es el día 1 del año
      Faltan 365 días para que termine
  - in: |-
      15
      8
      2025
    hidden: true
    out: |
      Es el día 227 del año
      Faltan 138 días para que termine
  - in: |-
      1
      3
      1900
    hidden: true
    out: |
      Es el día 60 del año
      Faltan 305 días para que termine
---

Escribe tres funciones, cada una apoyándose en la anterior:

- `es_bisiesto(anio)`, que devuelve `True` o `False`. Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400.
- `dias_del_mes(mes, anio)`, que devuelve cuántos días tiene ese mes.
- `dia_del_anio(dia, mes, anio)`, que devuelve qué número de día del año es la fecha, contando el 1 de enero como el día 1.

Lee una fecha válida (día, mes y año en líneas separadas) y muestra qué día del año es y cuántos días faltan para que termine.

Con la entrada:

```
1
3
2024
```

La salida es:

```output
Es el día 61 del año
Faltan 305 días para que termine
```

<!-- plantilla -->
```python
def es_bisiesto(anio):
    pass


def dias_del_mes(mes, anio):
    pass


def dia_del_anio(dia, mes, anio):
    pass


dia = int(input())
mes = int(input())
anio = int(input())
```

<!-- solucion -->
```python
def es_bisiesto(anio):
    return (anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0


def dias_del_mes(mes, anio):
    if mes == 2:
        if es_bisiesto(anio):
            return 29
        return 28
    if mes in (4, 6, 9, 11):
        return 30
    return 31


def dia_del_anio(dia, mes, anio):
    total = 0
    for m in range(1, mes):
        total += dias_del_mes(m, anio)
    return total + dia


dia = int(input())
mes = int(input())
anio = int(input())
numero = dia_del_anio(dia, mes, anio)
if es_bisiesto(anio):
    largo = 366
else:
    largo = 365
print(f"Es el día {numero} del año")
print(f"Faltan {largo - numero} días para que termine")
```

<!-- explicacion -->
Cada función resuelve una parte pequeña y se puede probar sola. `dia_del_anio` no necesita saber nada de bisiestos: le pregunta a `dias_del_mes` cuántos días tiene cada mes anterior, y esa función le pregunta a `es_bisiesto` solo cuando es febrero. 2024 es bisiesto, por eso el 1 de marzo es el día 61; 1900 no lo es, porque es divisible por 100 y no por 400.

<!-- pasos -->
1. Escribe la función del año bisiesto y úsala en la que da los días de un mes.
2. En la tercera, suma los días de los meses anteriores al de la fecha.
3. Súmale el día.
4. Para los que faltan, réstale ese número al largo del año, que es 365 o 366.

<!-- ojo -->
El mes de la fecha no se suma completo: de él solo cuenta el día.
