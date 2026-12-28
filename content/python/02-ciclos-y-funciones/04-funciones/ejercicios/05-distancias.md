---
title: Kilómetros y millas
difficulty: facil
minutes: 7
tags:
  - def
  - return
summary: Escribe dos funciones de conversión y usa la que corresponde según la unidad.
hints:
  - Una milla son 1.609344 kilómetros. Para pasar de millas a kilómetros se multiplica, y al revés se divide.
  - text: Las funciones solo calculan y devuelven el resultado con return. Los print van en el programa principal.
    after: 2
tests:
  - in: |-
      10
      km
    out: |
      10.00 km = 6.21 mi
  - in: |-
      26.2
      mi
    out: |
      26.20 mi = 42.16 km
  - in: |-
      0
      km
    hidden: true
    out: |
      0.00 km = 0.00 mi
  - in: |-
      100
      metros
    hidden: true
    out: |
      Unidad desconocida
---

Escribe las funciones `km_a_millas(km)` y `millas_a_km(millas)`, sabiendo que una milla son 1.609344 kilómetros.

Lee una distancia y su unidad, `km` o `mi`, en líneas separadas, y muéstrala convertida a la otra unidad con dos decimales. Si la unidad no es ninguna de las dos, muestra `Unidad desconocida`.

Con la entrada:

```
10
km
```

La salida es:

```output
10.00 km = 6.21 mi
```

<!-- plantilla -->
```python
def km_a_millas(km):
    pass


def millas_a_km(millas):
    pass


distancia = float(input())
unidad = input()
```

<!-- solucion -->
```python
def km_a_millas(km):
    return km / 1.609344


def millas_a_km(millas):
    return millas * 1.609344


distancia = float(input())
unidad = input()
if unidad == "km":
    print(f"{distancia:.2f} km = {km_a_millas(distancia):.2f} mi")
elif unidad == "mi":
    print(f"{distancia:.2f} mi = {millas_a_km(distancia):.2f} km")
else:
    print("Unidad desconocida")
```

<!-- explicacion -->
Cada función hace un solo cálculo y lo devuelve, sin leer ni mostrar nada. Así se pueden usar en cualquier parte, incluso dentro de una f-string: `{km_a_millas(distancia):.2f}` llama a la función y da formato al valor que devuelve. El programa principal se encarga de lo demás, que es decidir cuál de las dos funciones corresponde.

<!-- pasos -->
1. Para pasar de millas a kilómetros se multiplica. Al revés, se divide.
2. Cada función recibe un número y devuelve el otro, sin mostrar nada.
3. En el programa principal, elige cuál usar según la unidad.
4. Si la unidad no es ninguna de las dos, avisa.

<!-- ojo -->
Las dos distancias llevan dos decimales, también la que se leyó.
