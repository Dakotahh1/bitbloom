---
title: Cuando el pivote cae mal
difficulty: media
minutes: 18
tags:
  - recurrencias
  - quicksort
  - memoización
summary: Calcula el costo de Quicksort cuando el pivote siempre deja una parte chica y otra grande.
hints:
  - Escribe T con recursión y un diccionario para no recalcular tamaños repetidos. Las dos partes son ⌊(n − 1) · x / y⌋ y el resto de los n − 1 elementos.
  - text: Para la razón, calcula T(n) / (n · math.log2(n)) y muéstrala con tres decimales.
    after: 2
tests:
  - in: |-
      3
      1000000 1 2
      1000000 1 5
      1000000 1 10
    out: |
      n = 1000000, 1/2: T(n) = 17951445, razón 0.901
      n = 1000000, 1/5: T(n) = 25003797, razón 1.254
      n = 1000000, 1/10: T(n) = 38259233, razón 1.920
  - in: |-
      2
      10 1 2
      2 1 3
    out: |
      n = 10, 1/2: T(n) = 19, razón 0.572
      n = 2, 1/3: T(n) = 1, razón 0.500
  - in: |-
      3
      1000000000 1 2
      1000000000 1 5
      1000000000 3 10
    hidden: true
    out: |
      n = 1000000000, 1/2: T(n) = 27926258207, razón 0.934
      n = 1000000000, 1/5: T(n) = 38848864959, razón 1.299
      n = 1000000000, 3/10: T(n) = 31921118676, razón 1.068
  - in: |-
      2
      1000 1 10
      100000 2 5
    hidden: true
    out: |
      n = 1000, 1/10: T(n) = 16967, razón 1.703
      n = 100000, 2/5: T(n) = 1525405, razón 0.918
---

Imagina un Quicksort cuyo pivote siempre deja una fracción x/y de los demás elementos a un lado. Con `n` elementos hace n − 1 comparaciones para separar, y después ordena una parte de ⌊(n − 1) · x / y⌋ elementos y otra con el resto de los n − 1:

T(n) = T(⌊(n − 1) · x / y⌋) + T(n − 1 − ⌊(n − 1) · x / y⌋) + n − 1, con T(0) = T(1) = 0.

Cada línea trae `n`, `x` e `y`, con 1/10 ≤ x/y ≤ 1/2 y `n` hasta 10⁹. Muestra T(n) y la razón T(n) / (n · log₂ n) con tres decimales. Con la entrada:

```
3
1000000 1 2
1000000 1 5
1000000 1 10
```

La salida es:

```output
n = 1000000, 1/2: T(n) = 17951445, razón 0.901
n = 1000000, 1/5: T(n) = 25003797, razón 1.254
n = 1000000, 1/10: T(n) = 38259233, razón 1.920
```

<!-- plantilla -->
```python
import math

q = int(input())
for _ in range(q):
    n, x, y = map(int, input().split())
```

<!-- solucion -->
```python
import math


def costo(n, x, y, memo):
    if n <= 1:
        return 0
    if n not in memo:
        chica = (n - 1) * x // y
        memo[n] = costo(chica, x, y, memo) + costo(n - 1 - chica, x, y, memo) + n - 1
    return memo[n]


q = int(input())
for _ in range(q):
    n, x, y = map(int, input().split())
    t = costo(n, x, y, {})
    print(f"n = {n}, {x}/{y}: T(n) = {t}, razón {t / (n * math.log2(n)):.3f}")
```

<!-- explicacion -->
Aunque el pivote deje siempre una parte cuatro veces más grande que la otra, el costo sigue siendo Θ(n log n): la razón T(n)/(n log₂ n) se mantiene acotada. Con un millón de datos vale 0,90 si el pivote parte por la mitad, 1,25 si deja 1/5 y 1,92 si deja 1/10, y a la larga se acerca a 1, 1,39 y 2,13. La parte grande se achica en un factor fijo, así que el árbol sigue teniendo altura logarítmica, solo que más alta.

Para que Quicksort caiga a Θ(n²) no basta con pivotes desequilibrados: tienen que dejar una parte de tamaño constante, como cuando el pivote es el mínimo. Por eso elegir el pivote al azar funciona tan bien en la práctica: es muy improbable que caiga en un extremo muchas veces seguidas.

<!-- pasos -->
1. Calcula el tamaño de la parte chica con la fórmula del enunciado. La otra recibe el resto.
2. El costo es el de las dos partes más n - 1. Con 0 o 1 elementos es 0.
3. Muchas llamadas llegan al mismo tamaño. Guarda cada resultado y no lo calcules dos veces.
4. Calcula la razón con el logaritmo en base 2, y muéstrala con tres decimales.

<!-- ojo -->
Multiplica antes de dividir. Si divides primero, pierdes lo que se redondea.

<!-- pregunta -->
```quiz
question: Con n = 11 y la fracción 1/5, ¿qué tamaños tienen las dos partes?
options:
  - "2 y 8"
  - "2 y 9"
  - "5 y 5"
answer: 0
explain: El pivote no va en ninguna, así que se reparten 10 elementos.
```
