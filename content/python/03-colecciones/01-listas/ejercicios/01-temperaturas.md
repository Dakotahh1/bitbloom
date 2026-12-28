---
title: Semana de temperaturas
difficulty: facil
minutes: 8
tags:
  - listas
  - promedio
summary: Lee las temperaturas de una semana, calcula el promedio y cuenta los días sobre él.
hints:
  - Lee las siete temperaturas con un for y agrégalas a una lista con append.
  - text: Recorre la lista dos veces. La primera para el promedio y la segunda para contar los días que lo superan.
    after: 2
tests:
  - in: |-
      14
      18
      21
      17
      12
      25
      19
    out: |
      Promedio: 18.0
      Días sobre el promedio: 3
  - in: |-
      10
      10
      10
      10
      10
      10
      10
    out: |
      Promedio: 10.0
      Días sobre el promedio: 0
  - in: |-
      -2
      0
      3
      1
      -4
      5
      2
    hidden: true
    out: |
      Promedio: 0.7
      Días sobre el promedio: 4
  - in: |-
      30
      31
      29
      33
      35
      28
      30
    hidden: true
    out: |
      Promedio: 30.9
      Días sobre el promedio: 3
---

Lee las temperaturas máximas de los 7 días de una semana (enteros, una por línea) y guárdalas en una lista. Muestra el promedio con un decimal y cuántos días tuvieron una temperatura mayor que el promedio.

Con la entrada:

```
14
18
21
17
12
25
19
```

La salida es:

```output
Promedio: 18.0
Días sobre el promedio: 3
```

<!-- plantilla -->
```python
temperaturas = []

```

<!-- solucion -->
```python
temperaturas = []
for i in range(7):
    temperaturas.append(int(input()))

promedio = sum(temperaturas) / len(temperaturas)
sobre = 0
for t in temperaturas:
    if t > promedio:
        sobre += 1

print(f"Promedio: {promedio:.1f}")
print(f"Días sobre el promedio: {sobre}")
```

<!-- explicacion -->
El promedio solo se conoce después de leer todos los datos, y recién entonces se puede comparar cada día con él. Por eso hay que guardarlos en una lista: sin ella, habría que pedirle los datos dos veces al usuario.

<!-- pasos -->
1. Lee los 7 datos y agrégalos a la lista.
2. Calcula el promedio: la suma dividida por la cantidad.
3. Recorre la lista otra vez y cuenta los que superan el promedio.
4. Muestra el promedio con un decimal y la cuenta.

<!-- ojo -->
Un día que quedó justo en el promedio no cuenta.
