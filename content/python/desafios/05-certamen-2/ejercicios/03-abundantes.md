---
title: Números abundantes
difficulty: dificil
minutes: 30
tags:
  - funciones
  - divisores
summary: Encuentra los números abundantes de un rango con funciones que se apoyan entre sí.
tests:
  - in: |-
      1
      30
    out: |
      12 (16)
      18 (21)
      20 (22)
      24 (36)
      30 (42)
      Total: 5
  - in: |-
      13
      17
    out: |
      Total: 0
  - in: |-
      90
      110
    hidden: true
    out: |
      90 (144)
      96 (156)
      100 (117)
      102 (114)
      104 (106)
      108 (172)
      Total: 6
  - in: |-
      940
      950
    hidden: true
    out: |
      940 (1076)
      942 (954)
      945 (975)
      948 (1292)
      Total: 4
---

Un número es **abundante** si la suma de sus divisores positivos menores que él es mayor que el propio número. Por ejemplo, 12 es abundante porque 1 + 2 + 3 + 4 + 6 = 16, que es mayor que 12. En cambio, 8 no lo es: 1 + 2 + 4 = 7.

Define:

- `suma_divisores(n)`, que devuelve la suma de los divisores de `n` menores que `n`.
- `es_abundante(n)`, que devuelve `True` si `n` es abundante, usando `suma_divisores`.

Lee dos enteros positivos `a` y `b` (con `a <= b`), cada uno en una línea. Muestra cada número abundante del rango, inclusive, junto a la suma de sus divisores, y al final cuántos hay. Si no hay ninguno, muestra solo `Total: 0`.

Con la entrada:

```
1
30
```

La salida es:

```output
12 (16)
18 (21)
20 (22)
24 (36)
30 (42)
Total: 5
```

<!-- plantilla -->
```python
def suma_divisores(n):
    pass


def es_abundante(n):
    pass


# programa principal
a = int(input())
b = int(input())

```

<!-- solucion -->
```python
def suma_divisores(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma += d
    return suma


def es_abundante(n):
    return suma_divisores(n) > n


# programa principal
a = int(input())
b = int(input())
total = 0
for numero in range(a, b + 1):
    if es_abundante(numero):
        print(f"{numero} ({suma_divisores(numero)})")
        total += 1
print(f"Total: {total}")
```

<!-- explicacion -->
`es_abundante` reutiliza `suma_divisores` en vez de repetir el ciclo. Una función que devuelve una comparación, como `return suma_divisores(n) > n`, ya entrega `True` o `False` sin necesidad de un `if`.
