---
title: Primos por tramos
difficulty: facil
minutes: 15
tags:
  - criba de Eratóstenes
  - sumas acumuladas
summary: Marca los primos hasta un millón con la criba y responde cuántos hay en cada tramo.
hints:
  - Construye la criba de la lección hasta N. Para que sea rápida, tacha los múltiplos desde p · p y detén el ciclo externo cuando p · p > N.
  - text: 'Contar los primos de un tramo recorriéndolo cuesta hasta N pasos por consulta. Mejor arma una lista acumulada: cuantos[i] = cantidad de primos entre 1 e i. Así cada tramo es una resta.'
    after: 2
tests:
  - in: |-
      50
      3
      1 50
      10 20
      24 28
    out: |
      Primos hasta 50: 15
      Entre 1 y 50: 15
      Entre 10 y 20: 4
      Entre 24 y 28: 0
  - in: |-
      2
      1
      1 2
    out: |
      Primos hasta 2: 1
      Entre 1 y 2: 1
  - in: |-
      1000000
      6
      1 1000000
      999900 1000000
      1 1
      2 2
      500000 600000
      123456 654321
    hidden: true
    out: |
      Primos hasta 1000000: 78498
      Entre 1 y 1000000: 78498
      Entre 999900 y 1000000: 8
      Entre 1 y 1: 0
      Entre 2 y 2: 1
      Entre 500000 y 600000: 7560
      Entre 123456 y 654321: 41546
  - in: |-
      100
      2
      90 100
      1 100
    hidden: true
    out: |
      Primos hasta 100: 25
      Entre 90 y 100: 1
      Entre 1 y 100: 25
---

Lee `N` (hasta 1 000 000), después `q` y `q` líneas con dos números `l` y `r`, con 1 ≤ l ≤ r ≤ N. Muestra cuántos primos hay hasta `N` y, para cada línea, cuántos primos hay entre `l` y `r`, ambos incluidos.

Con la entrada:

```
50
3
1 50
10 20
24 28
```

La salida es:

```output
Primos hasta 50: 15
Entre 1 y 50: 15
Entre 10 y 20: 4
Entre 24 y 28: 0
```

Con N = 1 000 000, probar divisores para cada número es demasiado lento.

<!-- plantilla -->
```python
N = int(input())
q = int(input())
```

<!-- solucion -->
```python
N = int(input())
q = int(input())

es_primo = [True] * (N + 1)
es_primo[0] = False
if N >= 1:
    es_primo[1] = False
p = 2
while p * p <= N:
    if es_primo[p]:
        for multiplo in range(p * p, N + 1, p):
            es_primo[multiplo] = False
    p += 1

cuantos = [0] * (N + 1)
for i in range(1, N + 1):
    cuantos[i] = cuantos[i - 1] + (1 if es_primo[i] else 0)

print(f"Primos hasta {N}: {cuantos[N]}")
for _ in range(q):
    l, r = map(int, input().split())
    print(f"Entre {l} y {r}: {cuantos[r] - cuantos[l - 1]}")
```

<!-- explicacion -->
La criba marca todos los primos hasta N en O(N log log N) y su invariante garantiza que lo que queda marcado son exactamente los primos. La lista acumulada agrega otro invariante sencillo: `cuantos[i]` es la cantidad de primos en 1..i, y se mantiene sumando 1 cada vez que i es primo.

Con ella, los primos entre l y r son `cuantos[r] − cuantos[l − 1]`: los de 1..r menos los de 1..l−1. Preparar una vez y responder cada consulta en O(1) es una idea que se repite en muchos problemas.

<!-- pasos -->
1. Parte con todos marcados como primos, salvo el 0 y el 1.
2. Por cada número que siga marcado, tacha sus múltiplos. Basta llegar hasta la raíz de N.
3. En otra lista, guarda cuántos primos hay desde 1 hasta cada número.
4. En cada consulta, resta los que hay antes de l a los que hay hasta r.

<!-- ojo -->
Los dos extremos entran en el tramo: si l es primo, también se cuenta.
