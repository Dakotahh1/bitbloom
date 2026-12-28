---
title: El teorema maestro
minutes: 16
---

Hacer el árbol de recursión cada vez sería tedioso. Para las recurrencias de la forma más común hay un atajo: el **teorema maestro**.

## El enunciado

Si T(n) = aT(n/b) + Θ(nᵈ), con a ≥ 1, b > 1 y d ≥ 0, entonces:

| Si | Domina | T(n) |
| --- | --- | --- |
| a < bᵈ | la raíz | Θ(nᵈ) |
| a = bᵈ | todos los niveles por igual | Θ(nᵈ log n) |
| a > bᵈ | las hojas | Θ(n^(log_b a)) |

El teorema es el árbol de recursión hecho una vez y para siempre. En el nivel i hay aⁱ nodos de tamaño n/bⁱ, y el costo del nivel es nᵈ · (a/bᵈ)ⁱ. Todo depende de la razón a/bᵈ: si es menor que 1, los costos bajan y la raíz pesa más; si es 1, todos los niveles cuestan nᵈ y hay log n de ellos; si es mayor que 1, los costos suben y las hojas, que son n^(log_b a), pesan más.

```pip
idea: Antes de usarlo, escribe cuánto valen a, b y d. Si el trabajo propio es constante, d es 0, y no 1.
question: ¿Qué orden tiene T(n) = 2T(n/2) + Θ(1)?
options:
  - Θ(log n)
  - Θ(n)
  - Θ(n log n)
answer: 1
explain: a es 2, b es 2 y d es 0. Como 2 es mayor que 2⁰, dominan las hojas, que son n.
```

## Ejemplos

| Recurrencia | a, b, d | Comparación | Resultado |
| --- | --- | --- | --- |
| Búsqueda binaria: T(n/2) + Θ(1) | 1, 2, 0 | 1 = 2⁰ | Θ(log n) |
| MergeSort: 2T(n/2) + Θ(n) | 2, 2, 1 | 2 = 2¹ | Θ(n log n) |
| Multiplicación por mitades: 4T(n/2) + Θ(n) | 4, 2, 1 | 4 > 2 | Θ(n²) |
| Karatsuba: 3T(n/2) + Θ(n) | 3, 2, 1 | 3 > 2 | Θ(n^1,585) |
| 3T(n/4) + Θ(n²) | 3, 4, 2 | 3 < 16 | Θ(n²) |

Esta tabla explica lo que viste en el tema anterior: dividir la multiplicación en cuatro productos no mejora el método del colegio, porque 4T(n/2) + Θ(n) sigue siendo Θ(n²). Bajar a tres productos cruza al caso de las hojas con un exponente menor.

```python run
import math

for a, b in [(4, 2), (3, 2), (7, 2), (8, 2)]:
    print(f"{a}T(n/{b}): exponente {math.log(a, b):.3f}")
```

```output
4T(n/2): exponente 2.000
3T(n/2): exponente 1.585
7T(n/2): exponente 2.807
8T(n/2): exponente 3.000
```

La última fila es la multiplicación de matrices por bloques: ocho productos dan n³, y los siete de Strassen bajan a n^2,807.

## Cuándo no se puede usar

El teorema exige que todas las llamadas tengan el mismo tamaño n/b y que el trabajo propio sea una potencia de n. No sirve para:

- T(n) = T(n − 1) + Θ(n), porque el tamaño baja de a uno, no se divide. Con un árbol, o sumando, sale Θ(n²).
- T(n) = T(n/5) + T(4n/5) + Θ(n), porque las llamadas tienen tamaños distintos. El árbol muestra que cada nivel completo cuesta a lo más cn y que hay del orden de log n niveles: Θ(n log n).
- T(n) = 2T(n/2) + Θ(n log n), porque n log n no es una potencia nᵈ (hay versiones extendidas del teorema que sí lo cubren).

```pip
idea: Si el teorema no se puede usar, vuelve al árbol de recursión. Toma más tiempo, pero sirve para casi todas.
```

## La mediana de medianas

Quickselect es O(n) en promedio, pero O(n²) si el pivote cae siempre en un extremo. El algoritmo de **mediana de medianas** elige un pivote que siempre es bueno:

1. Divide la lista en grupos de 5 y encuentra la mediana de cada grupo ordenándolo (con InsertionSort, que con 5 elementos es tiempo constante).
2. Encuentra recursivamente la mediana de esas n/5 medianas, y úsala como pivote.
3. Separa y sigue solo en la parte que contiene lo buscado, como Quickselect.

La mitad de los grupos tiene una mediana menor o igual que el pivote, y en cada uno de esos grupos hay al menos 3 elementos menores o iguales que él. Por eso al menos unos 3n/10 elementos quedan de cada lado, y la parte que sigue tiene a lo más unos 7n/10:

T(n) ≤ T(n/5) + T(7n/10) + O(n)

No es una recurrencia del teorema maestro, pero el árbol la resuelve: cada nivel cuesta a lo más (1/5 + 7/10) = 9/10 del anterior, una serie geométrica decreciente. El total es **O(n)**, también en el peor caso.

```quiz
question: "¿Qué dice el teorema maestro de T(n) = 2T(n/4) + Θ(√n)?"
options:
  - Θ(√n)
  - Θ(√n log n)
  - Θ(n)
answer: 1
explain: a = 2, b = 4 y d = 1/2, así que bᵈ = 4^(1/2) = 2 = a. Es el caso en que todos los niveles cuestan lo mismo, Θ(nᵈ log n) = Θ(√n log n).
```
