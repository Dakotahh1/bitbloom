---
title: Adivina y verifica
difficulty: media
minutes: 20
tags:
  - sustitución
  - recurrencias
summary: Prueba una cota adivinada para una recurrencia y busca la menor constante que la hace cumplirse.
hints:
  - 'Calcula T(n) para todos los n de 1 a N con una lista, de menor a mayor: T(n) solo necesita T(n // b), que ya está calculado.'
  - text: 'Para comparar razones T(n)/g(n) sin decimales, compara productos cruzados: T(n) · g(m) contra T(m) · g(n).'
    after: 2
  - text: 'La menor constante entera es el techo de la mayor razón: -(-T // g) con los valores de ese n.'
    after: 3
tests:
  - in: |-
      2 2 1
      1 1
      1000
    out: |
      Peor razón en n = 2: T(n) = 4, g(n) = 2
      c = 2
  - in: |-
      2 2 1
      1 0
      1000
    out: |
      Peor razón en n = 512: T(n) = 5120, g(n) = 512
      c = 10
  - in: |-
      2 2 1
      1 0
      100000
    hidden: true
    out: |
      Peor razón en n = 65536: T(n) = 1114112, g(n) = 65536
      c = 17
  - in: |-
      3 2 1
      2 0
      100000
    hidden: true
    out: |
      Peor razón en n = 2: T(n) = 5, g(n) = 4
      c = 2
  - in: |-
      4 2 2
      2 1
      50000
    hidden: true
    out: |
      Peor razón en n = 2: T(n) = 8, g(n) = 4
      c = 2
---

La recurrencia es T(n) = a · T(⌊n/b⌋) + nᵈ si n ≥ b, y T(n) = 1 si n < b. Alguien adivinó que T(n) = O(g(n)) con g(n) = nᵖ · ⌊log₂ n⌋^q, donde ⌊log₂ n⌋ es `n.bit_length() - 1`.

La primera línea trae `a`, `b` y `d`; la segunda, `p` y `q`; la tercera, `N`, hasta 100 000. Para n entre 2 y N, busca el n donde la razón T(n)/g(n) es mayor (el primero, si hay empate) y muestra la menor constante entera c que cumple T(n) ≤ c · g(n) en todo ese rango.

Con T(n) = 2T(⌊n/2⌋) + n y la cota g(n) = n log n:

```
2 2 1
1 1
1000
```

La salida es:

```output
Peor razón en n = 2: T(n) = 4, g(n) = 2
c = 2
```

Si la cota adivinada es demasiado chica, como g(n) = n para esta misma recurrencia, la peor razón aparece al final del rango y la constante crece cuando N crece:

```output
Peor razón en n = 512: T(n) = 5120, g(n) = 512
c = 10
```

<!-- plantilla -->
```python
a, b, d = map(int, input().split())
p, q = map(int, input().split())
N = int(input())
```

<!-- solucion -->
```python
a, b, d = map(int, input().split())
p, q = map(int, input().split())
N = int(input())

T = [1] * (N + 1)
for n in range(b, N + 1):
    T[n] = a * T[n // b] + n ** d


def g(n):
    return n ** p * (n.bit_length() - 1) ** q


mejor = 2
for n in range(3, N + 1):
    if T[n] * g(mejor) > T[mejor] * g(n):
        mejor = n

print(f"Peor razón en n = {mejor}: T(n) = {T[mejor]}, g(n) = {g(mejor)}")
print("c =", -(-T[mejor] // g(mejor)))
```

<!-- explicacion -->
El método de sustitución pide una constante c que funcione para todo n desde algún n₀. Calcular las razones T(n)/g(n) en un rango no demuestra nada, pero muestra si la cota tiene sentido: con g(n) = n log n la peor razón está al principio y la constante no cambia aunque N crezca; con g(n) = n la peor razón está siempre al final y c sigue creciendo. Esa es la señal de una cota falsa.

Es lo que pasa en la demostración: con la cota correcta la inducción se cierra con la misma c, y con una cota demasiado chica cada paso obliga a una constante un poco mayor.

<!-- pasos -->
1. Calcula T para todos los n hasta N, de menor a mayor. Cada uno usa otro que ya calculaste.
2. Recorre n desde 2, y compara su razón con la mayor que llevas.
3. Para no perder precisión, compara las razones multiplicando en cruz, sin dividir.
4. Cambia solo si la nueva es estrictamente mayor. Así queda la primera.
5. La constante es la peor razón, redondeada hacia arriba.

<!-- ojo -->
En la cota, el logaritmo se redondea hacia abajo antes de elevarlo.

<!-- pregunta -->
```quiz
question: La peor razón es T(n) = 7 y g(n) = 2. ¿Cuál es la menor c entera?
options:
  - "3"
  - "4"
  - "5"
answer: 1
explain: "7 / 2 es 3,5, y con c = 3 la cota no alcanza."
```
