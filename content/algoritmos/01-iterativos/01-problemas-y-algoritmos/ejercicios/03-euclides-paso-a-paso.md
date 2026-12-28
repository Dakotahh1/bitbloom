---
title: Euclides paso a paso
difficulty: facil
minutes: 10
tags:
  - máximo común divisor
  - euclides
summary: Muestra cada división del algoritmo de Euclides hasta llegar al máximo común divisor.
forbid:
  - mcd
hints:
  - 'En cada paso, divide a por b: el cociente es a // b y el resto a % b. Después el par (a, b) pasa a ser (b, resto).'
  - text: El ciclo termina cuando b llega a 0, y en ese momento a es el máximo común divisor. Si b parte en 0, no hay pasos.
    after: 2
tests:
  - in: 1071 462
    out: |
      1071 = 2 * 462 + 147
      462 = 3 * 147 + 21
      147 = 7 * 21 + 0
      MCD: 21
      Pasos: 3
  - in: 462 1071
    out: |
      462 = 0 * 1071 + 462
      1071 = 2 * 462 + 147
      462 = 3 * 147 + 21
      147 = 7 * 21 + 0
      MCD: 21
      Pasos: 4
  - in: 17 5
    hidden: true
    out: |
      17 = 3 * 5 + 2
      5 = 2 * 2 + 1
      2 = 2 * 1 + 0
      MCD: 1
      Pasos: 3
  - in: 100 0
    hidden: true
    out: |
      MCD: 100
      Pasos: 0
  - in: 0 9
    hidden: true
    out: |
      0 = 0 * 9 + 0
      MCD: 9
      Pasos: 1
  - in: 832040 514229
    hidden: true
    out: |
      832040 = 1 * 514229 + 317811
      514229 = 1 * 317811 + 196418
      317811 = 1 * 196418 + 121393
      196418 = 1 * 121393 + 75025
      121393 = 1 * 75025 + 46368
      75025 = 1 * 46368 + 28657
      46368 = 1 * 28657 + 17711
      28657 = 1 * 17711 + 10946
      17711 = 1 * 10946 + 6765
      10946 = 1 * 6765 + 4181
      6765 = 1 * 4181 + 2584
      4181 = 1 * 2584 + 1597
      2584 = 1 * 1597 + 987
      1597 = 1 * 987 + 610
      987 = 1 * 610 + 377
      610 = 1 * 377 + 233
      377 = 1 * 233 + 144
      233 = 1 * 144 + 89
      144 = 1 * 89 + 55
      89 = 1 * 55 + 34
      55 = 1 * 34 + 21
      34 = 1 * 21 + 13
      21 = 1 * 13 + 8
      13 = 1 * 8 + 5
      8 = 1 * 5 + 3
      5 = 1 * 3 + 2
      3 = 1 * 2 + 1
      2 = 2 * 1 + 0
      MCD: 1
      Pasos: 28
  - in: 1000000000000 999999999989
    hidden: true
    out: |
      1000000000000 = 1 * 999999999989 + 11
      999999999989 = 90909090908 * 11 + 1
      11 = 11 * 1 + 0
      MCD: 1
      Pasos: 3
---

Lee dos enteros `a` y `b`, mayores o iguales que 0 y no ambos 0. Aplica el algoritmo de Euclides y muestra cada división con la forma `a = cociente * b + resto`. Al final muestra el máximo común divisor y cuántos pasos hubo.

Con la entrada `1071 462`, la salida es:

```output
1071 = 2 * 462 + 147
462 = 3 * 147 + 21
147 = 7 * 21 + 0
MCD: 21
Pasos: 3
```

Si `a` es menor que `b`, el primer paso tiene cociente 0 y solo intercambia los números. Con la entrada `462 1071`:

```output
462 = 0 * 1071 + 462
1071 = 2 * 462 + 147
462 = 3 * 147 + 21
147 = 7 * 21 + 0
MCD: 21
Pasos: 4
```

Calcula el máximo común divisor con tus propias divisiones, sin `math.gcd`.

<!-- plantilla -->
```python
a, b = map(int, input().split())
```

<!-- solucion -->
```python
a, b = map(int, input().split())

pasos = 0
while b != 0:
    cociente = a // b
    resto = a % b
    print(f"{a} = {cociente} * {b} + {resto}")
    a, b = b, resto
    pasos += 1

print("MCD:", a)
print("Pasos:", pasos)
```

<!-- explicacion -->
Euclides funciona porque cualquier número que divide a `a` y a `b` también divide al resto `a − cociente·b`, y al revés. Por eso mcd(a, b) = mcd(b, a mod b): el par cambia, pero su máximo común divisor no.

El resto siempre es menor que `b`, así que el algoritmo termina. Y termina rápido: en dos pasos el número mayor queda, como mucho, en la mitad. El peor caso son dos números de Fibonacci consecutivos, como 832040 y 514229, que necesitan 28 pasos. Por eso Euclides es O(log b).

<!-- pasos -->
1. Repite mientras el segundo número no sea cero.
2. Calcula el cociente y el resto de dividir el primero por el segundo.
3. Muestra la división y suma un paso.
4. El segundo pasa a ser el primero, y el resto pasa a ser el segundo.
5. Cuando el segundo llega a cero, el primero es el máximo común divisor.

<!-- ojo -->
Si el segundo número es 0 desde el comienzo, no hay ninguna división que mostrar.

<!-- pregunta -->
```quiz
question: La entrada es 20 8. ¿Cuántos pasos hay?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Son 20 = 2 * 8 + 4 y después 8 = 2 * 4 + 0. El MCD es 4.
```
