---
title: Aplicar el teorema maestro
difficulty: media
minutes: 15
tags:
  - teorema maestro
  - recurrencias
summary: Resuelve recurrencias con el teorema maestro y escribe su orden en la forma más simple.
hints:
  - Compara a con b ** d usando enteros. Los tres casos dan nᵈ, nᵈ log n o n^(log_b a).
  - text: 'Para log_b a, revisa primero si es un entero e con b ** e == a: en ese caso escríbelo sin decimales. Si no, usa math.log(a, b) con tres decimales.'
    after: 2
  - text: 'Cuida las formas simples: n^0 es 1, n^1 es n, y n^0 log n es solo log n.'
    after: 3
tests:
  - in: |-
      5
      2 2 1
      1 2 0
      3 2 1
      4 2 1
      3 4 2
    out: |
      a = 2, b = 2, d = 1: Θ(n log n), todos los niveles pesan igual
      a = 1, b = 2, d = 0: Θ(log n), todos los niveles pesan igual
      a = 3, b = 2, d = 1: Θ(n^1.585), dominan las hojas
      a = 4, b = 2, d = 1: Θ(n^2), dominan las hojas
      a = 3, b = 4, d = 2: Θ(n^2), domina la raíz
  - in: |-
      3
      7 2 2
      8 2 3
      9 3 1
    out: |
      a = 7, b = 2, d = 2: Θ(n^2.807), dominan las hojas
      a = 8, b = 2, d = 3: Θ(n^3 log n), todos los niveles pesan igual
      a = 9, b = 3, d = 1: Θ(n^2), dominan las hojas
  - in: |-
      6
      1 2 1
      2 4 0
      16 4 2
      5 5 0
      27 3 2
      6 2 2
    hidden: true
    out: |
      a = 1, b = 2, d = 1: Θ(n), domina la raíz
      a = 2, b = 4, d = 0: Θ(n^0.500), dominan las hojas
      a = 16, b = 4, d = 2: Θ(n^2 log n), todos los niveles pesan igual
      a = 5, b = 5, d = 0: Θ(n), dominan las hojas
      a = 27, b = 3, d = 2: Θ(n^3), dominan las hojas
      a = 6, b = 2, d = 2: Θ(n^2.585), dominan las hojas
  - in: |-
      2
      1 3 0
      10 2 3
    hidden: true
    out: |
      a = 1, b = 3, d = 0: Θ(log n), todos los niveles pesan igual
      a = 10, b = 2, d = 3: Θ(n^3.322), dominan las hojas
---

Cada línea trae `a`, `b` y `d` de una recurrencia T(n) = a · T(n/b) + Θ(nᵈ), con a ≥ 1, b ≥ 2 y d ≥ 0 enteros. Para cada una, muestra el orden de T(n) según el teorema maestro y qué domina en su árbol:

- si a < bᵈ: Θ(nᵈ), y `domina la raíz`;
- si a = bᵈ: Θ(nᵈ log n), y `todos los niveles pesan igual`;
- si a > bᵈ: Θ(n^e) con e = log_b a, y `dominan las hojas`.

Escribe el orden en su forma más simple: `1` en vez de `n^0`, `n` en vez de `n^1`, `log n` en vez de `n^0 log n`. El exponente e va sin decimales si es entero, y con tres decimales si no. Con la entrada:

```
5
2 2 1
1 2 0
3 2 1
4 2 1
3 4 2
```

La salida es:

```output
a = 2, b = 2, d = 1: Θ(n log n), todos los niveles pesan igual
a = 1, b = 2, d = 0: Θ(log n), todos los niveles pesan igual
a = 3, b = 2, d = 1: Θ(n^1.585), dominan las hojas
a = 4, b = 2, d = 1: Θ(n^2), dominan las hojas
a = 3, b = 4, d = 2: Θ(n^2), domina la raíz
```

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    a, b, d = map(int, input().split())
```

<!-- solucion -->
```python
import math


def potencia_de_n(e):
    if e == 0:
        return ""
    if e == 1:
        return "n"
    return f"n^{e}"


def exponente(a, b):
    e = 0
    while b ** e < a:
        e += 1
    if b ** e == a:
        return e
    return f"{math.log(a, b):.3f}"


q = int(input())
for _ in range(q):
    a, b, d = map(int, input().split())
    if a < b ** d:
        orden = potencia_de_n(d) or "1"
        domina = "domina la raíz"
    elif a == b ** d:
        orden = (potencia_de_n(d) + " log n").strip()
        domina = "todos los niveles pesan igual"
    else:
        orden = potencia_de_n(exponente(a, b))
        domina = "dominan las hojas"
    print(f"a = {a}, b = {b}, d = {d}: Θ({orden}), {domina}")
```

<!-- explicacion -->
El teorema compara cuánto crece el número de subproblemas (a) con cuánto baja el trabajo de cada uno (bᵈ). Si los subproblemas se multiplican más lento de lo que se achica su trabajo, la raíz manda; si se multiplican más rápido, mandan las hojas.

La comparación conviene hacerla con enteros: a < b ** d es exacta, mientras que comparar d con math.log(a, b) puede fallar por redondeo justo en el caso de igualdad, como con a = 8, b = 2, d = 3.

<!-- pasos -->
1. Compara a con b elevado a d.
2. Si a es menor o igual, el exponente es d. Si son iguales, además va el logaritmo.
3. Si a es mayor, busca un entero e tal que b elevado a e sea a. Si no existe, usa el logaritmo con tres decimales.
4. Escribe el orden en su forma más simple.
5. Muestra también qué parte del árbol domina.

<!-- ojo -->
Un logaritmo puede dar 2.9999999 en vez de 3. Revisa con enteros si el exponente es exacto.
