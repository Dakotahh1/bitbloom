---
title: Notas válidas
difficulty: media
minutes: 12
tags:
  - while
  - validación
summary: Pide tres notas, insistiendo con cada una hasta que esté entre 1.0 y 7.0, y cuenta los intentos inválidos.
hints:
  - Necesitas repetir lo mismo para tres notas. Un while externo puede contar cuántas notas válidas llevas.
  - text: Dentro, lee una nota y, mientras no sea válida, súmale 1 a los inválidos y lee otra.
    after: 2
tests:
  - in: |-
      5.5
      8
      6.0
      0
      -2
      4.5
    out: |
      Datos inválidos: 3
      Promedio: 5.3
  - in: |-
      1.0
      7.0
      4.0
    out: |
      Datos inválidos: 0
      Promedio: 4.0
  - in: |-
      10
      9
      7.1
      6.9
      0.9
      1
      3.3
    hidden: true
    out: |
      Datos inválidos: 4
      Promedio: 3.7
---

Un sistema pide tres notas. Cada nota debe estar entre 1.0 y 7.0; si no lo está, se descarta y se vuelve a pedir esa misma nota. Lee los datos (uno por línea) hasta tener las tres notas válidas.

Muestra cuántos datos inválidos se ingresaron y el promedio de las tres notas válidas con un decimal.

Con la entrada:

```
5.5
8
6.0
0
-2
4.5
```

La salida es:

```output
Datos inválidos: 3
Promedio: 5.3
```

<!-- plantilla -->
```python
validas = 0
invalidos = 0
suma = 0

```

<!-- solucion -->
```python
validas = 0
invalidos = 0
suma = 0

while validas < 3:
    nota = float(input())
    while nota < 1.0 or nota > 7.0:
        invalidos += 1
        nota = float(input())
    suma += nota
    validas += 1

print(f"Datos inválidos: {invalidos}")
print(f"Promedio: {suma / 3:.1f}")
```

<!-- explicacion -->
Hay un ciclo dentro de otro: el externo cuenta las notas válidas y el interno insiste con cada una hasta que sirva. Los datos inválidos no se suman, solo se cuentan.

<!-- pasos -->
1. Repite hasta tener tres notas válidas.
2. Lee un dato. Mientras esté fuera del rango, cuéntalo como inválido y lee otro.
3. Cuando sea válido, súmalo y cuéntalo.
4. Muestra los inválidos y el promedio de las tres notas.

<!-- ojo -->
Puede haber varios datos inválidos seguidos, y ninguno entra en el promedio.
