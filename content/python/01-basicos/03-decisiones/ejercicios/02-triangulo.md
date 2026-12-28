---
title: ¿Qué triángulo es?
difficulty: media
minutes: 10
tags:
  - if
  - and
  - or
summary: Revisa si tres lados forman un triángulo y clasifícalo.
hints:
  - Tres lados forman un triángulo solo si cada uno es menor que la suma de los otros dos.
  - text: Pregunta primero por el equilátero, porque también tiene dos lados iguales.
    after: 2
tests:
  - in: |-
      3
      4
      5
    out: |
      Escaleno
  - in: |-
      2
      2
      2
    out: |
      Equilátero
  - in: |-
      1
      2
      8
    out: |
      No es triángulo
  - in: |-
      5
      5
      8
    hidden: true
    out: |
      Isósceles
  - in: |-
      7
      3
      7
    hidden: true
    out: |
      Isósceles
  - in: |-
      1
      2
      3
    hidden: true
    out: |
      No es triángulo
---

Lee tres enteros positivos, cada uno en una línea, que son los lados de un triángulo.

- Si no pueden formar un triángulo, muestra `No es triángulo`.
- Si los tres son iguales, muestra `Equilátero`.
- Si exactamente dos son iguales, muestra `Isósceles`.
- Si los tres son distintos, muestra `Escaleno`.

Tres lados forman un triángulo cuando cada uno es menor que la suma de los otros dos.

Con la entrada:

```
3
4
5
```

La salida es:

```output
Escaleno
```

<!-- plantilla -->
```python
a = int(input())
b = int(input())
c = int(input())

```

<!-- solucion -->
```python
a = int(input())
b = int(input())
c = int(input())

if a >= b + c or b >= a + c or c >= a + b:
    print("No es triángulo")
elif a == b == c:
    print("Equilátero")
elif a == b or b == c or a == c:
    print("Isósceles")
else:
    print("Escaleno")
```

<!-- explicacion -->
Primero se descartan los casos imposibles. Después importa el orden: un triángulo equilátero también cumple la condición del isósceles, así que se pregunta antes por él. `a == b == c` es una comparación encadenada que equivale a `a == b and b == c`.

<!-- pasos -->
1. Revisa primero si los lados pueden formar un triángulo.
2. Si pueden, mira si los tres son iguales.
3. Si no lo son, mira si hay dos iguales: son tres parejas posibles.
4. Si tampoco, los tres son distintos.

<!-- ojo -->
Los dos lados iguales pueden ser cualquier pareja, no solo los dos primeros.

<!-- pregunta -->
```quiz
question: Los lados son 1, 2 y 3. ¿Qué se muestra?
options:
  - Escaleno
  - No es triángulo
  - Isósceles
answer: 1
explain: Cada lado tiene que ser menor que la suma de los otros dos, y 3 no es menor que 1 + 2.
```
