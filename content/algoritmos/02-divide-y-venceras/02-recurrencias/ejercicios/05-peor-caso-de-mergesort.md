---
title: El peor caso de MergeSort
difficulty: media
minutes: 18
tags:
  - recurrencias
  - memoización
  - mergesort
summary: Calcula cuántas comparaciones hace MergeSort en el peor caso para listas de hasta 10^18 elementos.
hints:
  - Escribe la recurrencia tal cual con recursión. Funciona para n pequeños, pero para n = 10^18 harías del orden de n llamadas.
  - text: 'En cada nivel del árbol solo aparecen dos tamaños distintos: ⌊n/2ᵏ⌋ y ⌈n/2ᵏ⌉. Guarda en un diccionario los valores ya calculados y la recursión hace muy pocas llamadas.'
    after: 2
tests:
  - in: |-
      5
      1
      2
      3
      8
      10
    out: |
      W(1) = 0
      W(2) = 1
      W(3) = 3
      W(8) = 17
      W(10) = 25
  - in: |-
      2
      1000
      1024
    out: |
      W(1000) = 8977
      W(1024) = 9217
  - in: |-
      3
      1000000000000000000
      999999999999999999
      576460752303423488
    hidden: true
    out: |
      W(1000000000000000000) = 58847078495393153025
      W(999999999999999999) = 58847078495393152965
      W(576460752303423488) = 33434723633598562305
  - in: |-
      2
      123456789
      5
    hidden: true
    out: |
      W(123456789) = 3199115576
      W(5) = 8
---

Al mezclar dos listas que suman `n` elementos, MergeSort hace en el peor caso n − 1 comparaciones. Si divide la lista en una parte de ⌈n/2⌉ y otra de ⌊n/2⌋, sus comparaciones en el peor caso son:

W(n) = W(⌈n/2⌉) + W(⌊n/2⌋) + n − 1, con W(1) = 0.

Lee cuántos valores vienen y después cada `n`, con `n` hasta 10¹⁸. Muestra W(n) para cada uno. Con la entrada:

```
5
1
2
3
8
10
```

La salida es:

```output
W(1) = 0
W(2) = 1
W(3) = 3
W(8) = 17
W(10) = 25
```

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    n = int(input())
```

<!-- solucion -->
```python
memo = {1: 0}


def W(n):
    if n not in memo:
        memo[n] = W((n + 1) // 2) + W(n // 2) + n - 1
    return memo[n]


q = int(input())
for _ in range(q):
    n = int(input())
    print(f"W({n}) = {W(n)}")
```

<!-- explicacion -->
La recursión directa tiene un árbol con unas 2n llamadas, pero casi todas repiten tamaños: en el nivel k solo aparecen ⌊n/2ᵏ⌋ y ⌈n/2ᵏ⌉. Guardar los resultados reduce el trabajo a unas dos llamadas nuevas por nivel, O(log n) en total. Es una primera muestra de la memoización, que vuelve en programación dinámica.

Los valores coinciden con una fórmula cerrada conocida: W(n) = n⌈log₂ n⌉ − 2^⌈log₂ n⌉ + 1. Para n = 1024 da 1024 · 10 − 1024 + 1 = 9217. Es Θ(n log n), como dice el teorema maestro.

<!-- pasos -->
1. Escribe la función tal como la recurrencia, con 0 para un solo elemento.
2. Las dos partes son casi iguales: en cada nivel aparecen a lo más dos tamaños distintos.
3. Guarda cada resultado la primera vez que lo calculas, y úsalo cuando ese tamaño vuelva a aparecer.
4. Así, hasta el n más grande necesita solo unos cien cálculos.

<!-- ojo -->
Si no guardas los resultados, las llamadas se duplican en cada nivel y el programa no termina.

<!-- pregunta -->
```quiz
question: W(2) es 1 y W(3) es 3. ¿Cuánto vale W(5)?
options:
  - "4"
  - "7"
  - "8"
answer: 2
explain: "Se parte en 3 y 2, y mezclarlos cuesta 4 en el peor caso: 3 + 1 + 4."
```
