---
title: Formaciones rectangulares
difficulty: media
minutes: 15
tags:
  - divisores
  - raíz cuadrada
summary: Cuenta de cuántas formas se puede ordenar un grupo en un rectángulo, sin probar todos los números.
hints:
  - Una formación de f filas y c columnas existe si f · c = n, así que cada divisor de n da una formación.
  - text: 'Probar todos los f de 1 a n tarda demasiado con n = 10 000 000 000. Basta probar los f con f · f ≤ n: cada divisor f encontrado trae a su pareja n // f.'
    after: 2
  - text: 'Cuidado con los cuadrados perfectos: si f · f = n, la pareja de f es él mismo y la formación se cuenta una sola vez.'
    after: 3
tests:
  - in: |-
      3
      12
      7
      36
    out: |
      12: 6 formaciones, la más cuadrada es 3 x 4
      7: 2 formaciones, la más cuadrada es 1 x 7
      36: 9 formaciones, la más cuadrada es 6 x 6
  - in: |-
      1
      1
    out: |
      1: 1 formaciones, la más cuadrada es 1 x 1
  - in: |-
      4
      10000000000
      9999999967
      9999800001
      6983776800
    hidden: true
    out: |
      10000000000: 121 formaciones, la más cuadrada es 100000 x 100000
      9999999967: 2 formaciones, la más cuadrada es 1 x 9999999967
      9999800001: 45 formaciones, la más cuadrada es 99999 x 99999
      6983776800: 2304 formaciones, la más cuadrada es 83538 x 83600
  - in: |-
      5
      2
      4
      1000000
      999999
      720720
    hidden: true
    out: |
      2: 2 formaciones, la más cuadrada es 1 x 2
      4: 3 formaciones, la más cuadrada es 2 x 2
      1000000: 49 formaciones, la más cuadrada es 1000 x 1000
      999999: 64 formaciones, la más cuadrada es 999 x 1001
      720720: 240 formaciones, la más cuadrada es 840 x 858
---

Para una foto, un curso de `n` estudiantes se ordena en un rectángulo de `f` filas y `c` columnas, sin espacios vacíos. Las formaciones 3 × 4 y 4 × 3 son distintas. Para cada `n`, muestra cuántas formaciones hay y cuál es la más cuadrada: la que tiene `f ≤ c` con `f` lo más grande posible.

La primera línea trae cuántos valores vienen, y después cada `n` en su línea, con `n` hasta 10 000 000 000. Con la entrada:

```
3
12
7
36
```

La salida es:

```output
12: 6 formaciones, la más cuadrada es 3 x 4
7: 2 formaciones, la más cuadrada es 1 x 7
36: 9 formaciones, la más cuadrada es 6 x 6
```

Con `n` de diez mil millones, revisar uno por uno todos los posibles `f` tarda horas.

<!-- plantilla -->
```python
k = int(input())
for _ in range(k):
    n = int(input())
```

<!-- solucion -->
```python
k = int(input())
for _ in range(k):
    n = int(input())
    formaciones = 0
    mejor = 1
    f = 1
    while f * f <= n:
        if n % f == 0:
            formaciones += 1 if f * f == n else 2
            mejor = f
        f += 1
    print(f"{n}: {formaciones} formaciones, la más cuadrada es {mejor} x {n // mejor}")
```

<!-- explicacion -->
Los divisores vienen en parejas: si f divide a n, también lo hace n / f, y uno de los dos es a lo más √n. Por eso basta con probar hasta √n, contando dos formaciones por cada divisor encontrado y una sola cuando f · f = n.

La versión simple prueba n candidatos; esta, √n. Con n = 10¹⁰ son diez mil millones contra cien mil: la diferencia entre horas y una fracción de segundo. El último divisor encontrado antes de pasar √n es justamente la formación más cuadrada.

<!-- pasos -->
1. Si f divide a n, hay una formación de f filas y otra con las filas y las columnas cambiadas.
2. Por eso basta probar las filas mientras f por f no pase de n.
3. Cada una que divide a n suma dos formaciones, o solo una si filas y columnas son iguales.
4. La última que encuentras es la más cuadrada.

<!-- ojo -->
Para la cantidad, 3 x 4 y 4 x 3 cuentan las dos. La más cuadrada siempre tiene f menor o igual que c.

<!-- pregunta -->
```quiz
question: ¿Cuántas formaciones hay con 16 estudiantes?
options:
  - "3"
  - "5"
  - "6"
answer: 1
explain: Son 1 x 16, 2 x 8, 4 x 4, 8 x 2 y 16 x 1. La de 4 x 4 se cuenta una vez.
```
