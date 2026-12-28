---
title: Evaluar una recurrencia
difficulty: facil
minutes: 12
tags:
  - recurrencias
summary: Calcula el valor exacto de una recurrencia para tamaños de hasta 10^18 sin repetir trabajo.
hints:
  - 'Las a llamadas reciben el mismo tamaño n // b, así que valen lo mismo: calcula T(n // b) una sola vez y multiplícalo por a.'
  - text: Si escribes la suma de a llamadas iguales, con a = 3 y n = 10^18 harías 3^60 llamadas. Con una sola por nivel son unas 60.
    after: 2
tests:
  - in: |-
      2 2 1
      4
      1
      2
      8
      1024
    out: |
      T(1) = 1
      T(2) = 4
      T(8) = 32
      T(1024) = 11264
  - in: |-
      1 2 0
      3
      1
      1000
      1000000000000000000
    out: |
      T(1) = 1
      T(1000) = 10
      T(1000000000000000000) = 60
  - in: |-
      3 2 1
      3
      1000000000000000000
      7
      1
    hidden: true
    out: |
      T(1000000000000000000) = 58847625880429507386215455294
      T(7) = 25
      T(1) = 1
  - in: |-
      4 3 2
      2
      59049
      100
    hidden: true
    out: |
      T(59049) = 6275373061
      T(100) = 17124
  - in: |-
      8 2 2
      2
      1000000
      3
    hidden: true
    out: |
      T(1000000) = 544311096931184640
      T(3) = 17
---

La recurrencia es T(n) = a · T(⌊n/b⌋) + nᵈ si n ≥ b, y T(n) = 1 si n < b. Lee `a`, `b` y `d` en la primera línea, después cuántos valores vienen y cada `n`, con `n` hasta 10¹⁸. Muestra T(n) para cada uno.

Con la entrada:

```
2 2 1
4
1
2
8
1024
```

La salida es:

```output
T(1) = 1
T(2) = 4
T(8) = 32
T(1024) = 11264
```

Con a = 2, b = 2 y d = 1 es la recurrencia de MergeSort, y T(1024) = 1024 · 11.

<!-- plantilla -->
```python
a, b, d = map(int, input().split())
q = int(input())
for _ in range(q):
    n = int(input())
```

<!-- solucion -->
```python
def T(n, a, b, d):
    if n < b:
        return 1
    return a * T(n // b, a, b, d) + n ** d


a, b, d = map(int, input().split())
q = int(input())
for _ in range(q):
    n = int(input())
    print(f"T({n}) = {T(n, a, b, d)}")
```

<!-- explicacion -->
Todas las llamadas de un mismo nivel reciben el mismo tamaño, así que basta calcular una. La función queda con una sola llamada recursiva por nivel y unos log_b n niveles: aunque T(n) sea un número enorme, se calcula al instante.

Los resultados confirman lo que dice el teorema maestro. Con a = 2, b = 2, d = 1, T(2ᵏ) = (k + 1) · 2ᵏ, es decir, n(log₂ n + 1): Θ(n log n). Con a = 1, b = 2, d = 0, T(n) es el número de bits de n: Θ(log n).

<!-- pasos -->
1. Escribe una función que haga exactamente lo que dice la recurrencia.
2. Si n es menor que b, devuelve 1.
3. Si no, llama a la función con n dividido por b.
4. Multiplica ese resultado por a y suma n elevado a d. Con una sola llamada basta.
5. Aplícala a cada valor de la entrada.

<!-- ojo -->
La división se redondea hacia abajo. Con números tan grandes, usa la división entera.

<!-- pregunta -->
```quiz
question: Con a = 2, b = 3 y d = 1, ¿cuánto vale T(10)?
options:
  - "15"
  - "20"
  - "23"
answer: 1
explain: T(3) es 2 · 1 + 3 = 5, y T(10) es 2 · 5 + 10.
```
