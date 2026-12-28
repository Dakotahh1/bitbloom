---
title: Satisfacibilidad por fuerza bruta
difficulty: media
minutes: 22
tags:
  - NP
  - SAT
  - fuerza bruta
summary: Prueba todas las asignaciones de una fórmula lógica para encontrar la primera que la cumple y contar cuántas hay.
hints:
  - '`itertools.product([0, 1], repeat=n)` recorre las 2ⁿ asignaciones justo en el orden pedido, con x₁ como la primera.'
  - text: Una cláusula se cumple si alguno de sus literales es verdadero; la fórmula, si se cumplen todas. `any` y `all` lo escriben en una línea.
    after: 2
tests:
  - in: |-
      3 4
      2 1 -2
      2 -1 3
      2 2 3
      3 -3 -2 1
    out: |
      Primera: x1=0 x2=0 x3=1
      La cumplen 3 de 8 asignaciones
  - in: |-
      2 4
      2 1 2
      2 1 -2
      2 -1 2
      2 -1 -2
    out: |
      Insatisfacible
  - in: |-
      14 40
      2 -14 9
      2 14 -9
      4 -8 12 -13 9
      3 -7 12 1
      3 -11 3 -6
      4 -4 13 1 8
      2 -14 -13
      4 -2 -3 -9 -8
      3 -2 -8 -9
      3 -2 -9 -8
      2 -8 -9
      4 -13 5 9 8
      4 -14 10 -7 9
      3 4 13 -9
      4 -8 4 9 6
      4 7 -13 -3 -2
      2 -11 -7
      4 -13 -5 10 12
      4 5 -3 11 7
      4 11 -14 -6 9
      2 1 -3
      3 -5 1 7
      3 1 6 -14
      4 9 -13 14 3
      4 -10 1 -4 -11
      4 -11 -12 -1 -10
      4 -8 -11 3 12
      2 14 8
      2 -2 -5
      2 -11 -2
      3 6 -4 8
      4 -4 3 -7 -14
      3 -12 13 8
      3 -5 -2 3
      2 1 -3
      3 -2 -14 11
      4 -9 7 6 11
      3 1 -12 -9
      4 -6 8 2 10
      2 11 4
    hidden: true
    out: |
      Primera: x1=0 x2=0 x3=0 x4=1 x5=0 x6=0 x7=0 x8=1 x9=0 x10=0 x11=0 x12=0 x13=0 x14=0
      La cumplen 158 de 16384 asignaciones
  - in: |-
      12 60
      3 -1 9 8
      2 -3 -7
      3 -11 1 12
      2 3 8
      3 -7 -2 -1
      3 11 6 -9
      2 5 -2
      3 -10 11 7
      3 -8 -3 11
      2 -5 4
      2 12 -4
      2 -10 8
      2 -9 -11
      3 9 -11 4
      2 6 5
      2 2 -10
      2 3 5
      2 3 -12
      2 6 11
      2 2 5
      2 4 9
      3 -5 1 3
      2 -6 3
      3 7 11 -9
      3 -5 -11 2
      3 -4 -2 5
      3 9 3 1
      3 -8 -2 4
      2 9 -4
      3 -9 -5 7
      2 -6 10
      3 4 -12 1
      2 3 7
      3 -9 -7 8
      3 -8 7 -4
      3 -10 5 -9
      3 7 -11 -12
      3 12 -1 8
      3 3 -6 -4
      3 9 12 -5
      3 7 1 -10
      2 -10 3
      3 1 8 2
      2 -6 -4
      2 -2 -10
      2 3 -7
      2 3 -11
      2 -6 11
      3 11 -1 -10
      2 1 -10
      3 -5 7 -6
      2 4 11
      3 7 9 1
      3 9 2 8
      3 -8 5 4
      3 11 8 -12
      2 1 -9
      2 -5 1
      3 8 4 1
      3 6 -9 -2
    hidden: true
    out: |
      Insatisfacible
  - in: |-
      1 1
      1 1
    hidden: true
    out: |
      Primera: x1=1
      La cumplen 1 de 2 asignaciones
---

La primera línea trae la cantidad de variables `n`, hasta 14, y de cláusulas. Cada cláusula viene en una línea con su cantidad de literales y los literales: `3` es x₃ y `-3` es ¬x₃.

Revisa las 2ⁿ asignaciones en orden, como números binarios en que x₁ es el dígito más significativo: primero todas falsas, la última todas verdaderas. Muestra la primera asignación que cumple la fórmula y cuántas la cumplen, o `Insatisfacible`. Con la entrada:

```
3 4
2 1 -2
2 -1 3
2 2 3
3 -3 -2 1
```

La salida es:

```output
Primera: x1=0 x2=0 x3=1
La cumplen 3 de 8 asignaciones
```

Con 14 variables son 16 384 asignaciones; con 60 serían más de un trillón.

<!-- plantilla -->
```python
from itertools import product

n, m = map(int, input().split())
clausulas = []
for _ in range(m):
    datos = list(map(int, input().split()))
    clausulas.append(datos[1:])
```

<!-- solucion -->
```python
from itertools import product

n, m = map(int, input().split())
clausulas = []
for _ in range(m):
    datos = list(map(int, input().split()))
    clausulas.append(datos[1:])


def cumple(asignacion):
    return all(any((asignacion[abs(k) - 1] == 1) == (k > 0) for k in c) for c in clausulas)


primera, cuenta = None, 0
for asignacion in product([0, 1], repeat=n):
    if cumple(asignacion):
        cuenta += 1
        if primera is None:
            primera = asignacion

if primera is None:
    print("Insatisfacible")
else:
    print("Primera:", " ".join(f"x{i + 1}={v}" for i, v in enumerate(primera)))
    print(f"La cumplen {cuenta} de {2 ** n} asignaciones")
```

<!-- explicacion -->
Verificar una asignación cuesta O(L), con L la cantidad total de literales, pero hay 2ⁿ asignaciones: la fuerza bruta cuesta O(2ⁿ · L). Con 14 variables es instantáneo; con 60 no terminaría en toda una vida. Cada variable más duplica el trabajo.

Los programas que resuelven SAT en la práctica, con miles de variables, no prueban todas las asignaciones: propagan las consecuencias de cada decisión y aprenden de los conflictos. Aun así, existen fórmulas en que su tiempo crece exponencialmente, como se espera de un problema NP-completo.

<!-- pasos -->
1. Lee cada cláusula y separa la cantidad de los literales.
2. Una cláusula se cumple si al menos uno de sus literales es verdadero. La fórmula, si se cumplen todas.
3. Cada asignación es un número binario con un dígito por variable. Recórrelas todas en orden.
4. Guarda la primera que cumple y cuenta cuántas hay.
5. Si no hay ninguna, es insatisfacible.

<!-- ojo -->
x₁ es el dígito de la izquierda, el que cambia más lento.

<!-- pregunta -->
```quiz
question: "Hay dos variables y una sola cláusula, que viene así: 2 1 -2. ¿Cuál es la primera asignación que la cumple?"
options:
  - x1=0 x2=0
  - x1=0 x2=1
  - x1=1 x2=0
answer: 0
explain: El primer 2 dice cuántos literales vienen. La cláusula pide x₁ verdadera o x₂ falsa.
```
