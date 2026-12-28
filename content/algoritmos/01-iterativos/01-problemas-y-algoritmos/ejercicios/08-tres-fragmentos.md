---
title: Contar sin ejecutar
difficulty: dificil
minutes: 20
tags:
  - conteo de operaciones
  - sumatorias
summary: Calcula cuántas veces se ejecuta una instrucción en tres fragmentos, con fórmulas en vez de ciclos.
hints:
  - 'En A, para cada i el ciclo de j suma 0 + 1 + … + (i − 1) vueltas internas. Sumado para todos los i, eso cuenta las formas de elegir 3 números distintos entre n: n(n − 1)(n − 2)/6.'
  - text: 'En B, el ciclo externo da pocas vueltas porque i se divide por 2. Ese sí se puede ejecutar: en cada vuelta suma i en vez de dar las i vueltas internas.'
    after: 2
  - text: 'En C, el ciclo interno da tantas vueltas como bits tiene i − 1. Agrupa los i que dan lo mismo: el 2 da 1, del 3 al 4 dan 2, del 5 al 8 dan 3, del 9 al 16 dan 4…'
    after: 3
tests:
  - in: |-
      3
      10
      1
      100
    out: |
      n = 10: A = 120, B = 18, C = 25
      n = 1: A = 0, B = 1, C = 0
      n = 100: A = 161700, B = 197, C = 573
  - in: |-
      1
      2
    out: |
      n = 2: A = 0, B = 3, C = 1
  - in: |-
      2
      1000000000000
      4096
    hidden: true
    out: |
      n = 1000000000000: A = 166666666666166666666667000000000000, B = 1999999999987, C = 38900488372225
      n = 4096: A = 11444858880, B = 8191, C = 45057
  - in: |-
      3
      3
      17
      999999999999
    hidden: true
    out: |
      n = 3: A = 1, B = 4, C = 3
      n = 17: A = 680, B = 32, C = 54
      n = 999999999999: A = 166666666665666666666668499999999999, B = 1999999999974, C = 38900488372185
---

Lee `k` y después `k` valores de `n`, con `n` entre 1 y 10¹². Para cada uno, calcula cuántas veces se ejecuta `paso()` en cada fragmento:

```python
# A
for i in range(n):
    for j in range(i):
        for t in range(j):
            paso()

# B
i = n
while i > 0:
    for j in range(i):
        paso()
    i //= 2

# C
for i in range(1, n + 1):
    j = 1
    while j < i:
        paso()
        j *= 2
```

Con la entrada:

```
3
10
1
100
```

La salida es:

```output
n = 10: A = 120, B = 18, C = 25
n = 1: A = 0, B = 1, C = 0
n = 100: A = 161700, B = 197, C = 573
```

Con `n` = 10¹², el fragmento A da más de 10³⁵ vueltas: no se puede simular. Cada cantidad tiene que salir de una fórmula o de un ciclo de pocas vueltas.

<!-- plantilla -->
```python
def pasos_a(n):
    return 0


def pasos_b(n):
    return 0


def pasos_c(n):
    return 0


k = int(input())
for _ in range(k):
    n = int(input())
    print(f"n = {n}: A = {pasos_a(n)}, B = {pasos_b(n)}, C = {pasos_c(n)}")
```

<!-- solucion -->
```python
def pasos_a(n):
    return n * (n - 1) * (n - 2) // 6


def pasos_b(n):
    total = 0
    i = n
    while i > 0:
        total += i
        i //= 2
    return total


def pasos_c(n):
    # Para i entre 2^(b-1) + 1 y 2^b, el ciclo interno da b vueltas.
    total = 0
    b = 1
    desde = 2
    while desde <= n:
        hasta = 2 * desde - 2
        if hasta > n:
            hasta = n
        total += b * (hasta - desde + 1)
        desde = 2 * desde - 1
        b += 1
    return total


k = int(input())
for _ in range(k):
    n = int(input())
    print(f"n = {n}: A = {pasos_a(n)}, B = {pasos_b(n)}, C = {pasos_c(n)}")
```

<!-- explicacion -->
A es O(n³): cada trío i > j > t aparece exactamente una vez, y hay n(n − 1)(n − 2)/6 tríos. B es engañoso: tiene un ciclo dentro de otro, pero los internos suman n + n/2 + n/4 + … < 2n, así que es O(n). C es O(n log n), porque el ciclo interno da ⌈log₂ i⌉ vueltas.

En C, los i entre 2^(b−1) + 1 y 2^b dan b vueltas cada uno, así que basta un ciclo por cada bloque: unas 40 vueltas para n = 10¹². Contar por bloques en vez de elemento por elemento es una técnica que vas a volver a usar.

<!-- pasos -->
1. En A, cada vuelta elige tres números distintos y menores que n. Busca la fórmula que cuenta esos grupos.
2. En B, el ciclo de afuera da pocas vueltas. Recórrelo de verdad y suma lo que daría el de adentro.
3. En C, mira cuántas veces hay que duplicar un 1 para alcanzar a i. Muchos i seguidos dan lo mismo.
4. Junta esos i en grupos: cada grupo es el doble de grande que el anterior. Suma su tamaño por sus vueltas.
5. El último grupo puede quedar cortado en n.

<!-- ojo -->
Prueba tus fórmulas con n chico, contando a mano, antes de confiar en ellas.
