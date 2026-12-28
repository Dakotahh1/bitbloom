---
title: Repara las tarifas del cine
difficulty: media
minutes: 8
tags:
  - errores
  - lógica
summary: El programa se ejecuta, pero hay clientes que nunca reciben su tarifa. Encuentra los errores de lógica.
hints:
  - Prueba con una persona de 70 años. ¿Qué elif la atrapa primero?
  - text: Prueba con alguien de 30 años que responde no. La condición estudiante == "si" or "SI" no hace lo que parece.
    after: 2
  - text: '"SI" por sí solo, sin comparar con nada, cuenta como verdadero porque es un texto que no está vacío.'
    after: 3
tests:
  - in: |-
      30
      no
    out: |
      Tarifa general: $6000
  - in: |-
      70
      no
    out: |
      Tarifa adulto mayor: $3500
  - in: |-
      8
      no
    hidden: true
    out: |
      Tarifa infantil: $3000
  - in: |-
      20
      SI
    hidden: true
    out: |
      Tarifa estudiante: $4500
  - in: |-
      20
      si
    hidden: true
    out: |
      Tarifa estudiante: $4500
  - in: |-
      12
      no
    hidden: true
    out: |
      Tarifa general: $6000
  - in: |-
      65
      si
    hidden: true
    out: |
      Tarifa adulto mayor: $3500
---

Un cine cobra según estas reglas, revisadas en este orden:

| Cliente | Tarifa |
| --- | --- |
| menor de 12 años | `Tarifa infantil: $3000` |
| de 65 años o más | `Tarifa adulto mayor: $3500` |
| estudiante (responde `si` o `SI`) | `Tarifa estudiante: $4500` |
| cualquier otro | `Tarifa general: $6000` |

El programa lee la edad y si la persona es estudiante. Se ejecuta sin errores, pero cobra mal: hay tarifas que nunca se muestran. Corrígelo.

Con la entrada:

```
70
no
```

La salida es:

```output
Tarifa adulto mayor: $3500
```

<!-- plantilla -->
```python
edad = int(input())
estudiante = input()
if edad < 12:
    print("Tarifa infantil: $3000")
elif edad >= 12:
    if estudiante == "si" or "SI":
        print("Tarifa estudiante: $4500")
    else:
        print("Tarifa general: $6000")
elif edad >= 65:
    print("Tarifa adulto mayor: $3500")
```

<!-- solucion -->
```python
edad = int(input())
estudiante = input()
if edad < 12:
    print("Tarifa infantil: $3000")
elif edad >= 65:
    print("Tarifa adulto mayor: $3500")
elif estudiante == "si" or estudiante == "SI":
    print("Tarifa estudiante: $4500")
else:
    print("Tarifa general: $6000")
```

<!-- explicacion -->
`elif edad >= 12` atrapaba a todos los que no eran niños, así que el `elif edad >= 65` que venía después nunca se alcanzaba. Y `estudiante == "si" or "SI"` se lee como `(estudiante == "si") or "SI"`: el segundo lado es un texto no vacío, que siempre cuenta como verdadero, así que todos pagaban como estudiantes. Con el orden de la tabla y la comparación completa en los dos lados del `or`, cada cliente cae en su tarifa.

<!-- pasos -->
1. Sigue el programa a mano con una persona de 70 años.
2. Revisa el orden de las condiciones: una muy amplia deja sin uso a las que vienen después.
3. Mira si la pregunta por el estudiante de verdad compara con las dos respuestas.

<!-- ojo -->
La tabla está en el orden en que se revisan las reglas.
