---
title: Raíces exactas de números enormes
difficulty: media
minutes: 15
tags:
  - búsqueda binaria
  - enteros grandes
summary: Calcula la parte entera de la raíz k-ésima de números de hasta cien cifras con búsqueda binaria.
forbid:
  - raiz
hints:
  - 'Busca el mayor r con r^k ≤ n. Esa condición es monótona: si se cumple para r, se cumple para todos los menores.'
  - text: Mantén lo con lo^k ≤ n y hi con hi^k > n. Partir con lo = 0 y hi = n + 1 siempre sirve. Mientras hi − lo > 1, mira el medio.
    after: 2
  - text: Un float tiene unas 16 cifras de precisión, así que n ** (1 / k) se equivoca con números de cien cifras. Con enteros, Python calcula medio ** k exacto.
    after: 3
tests:
  - in: |-
      4
      27 3
      26 3
      1000000 2
      5 1
    out: |
      3
      2
      1000
      5
  - in: |-
      3
      0 5
      1 100
      2 2
    out: |
      0
      1
      1
  - in: |-
      4
      1000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000 2
      999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999 3
      123456789012345678901234567890123456789012345678901234567890 7
      10000000000000000000000000000000000000000000000000 50
    hidden: true
    out: |
      31622776601683793319988935444327185337195551393252
      999999999999999999999999999999999
      276468080
      9
  - in: |-
      2
      99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999 1
      1267650600228229401496703205376 100
    hidden: true
    out: |
      99999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
      2
---

Lee `q` y después `q` líneas con `n` y `k`, donde `n` tiene hasta 100 cifras y `k` va de 1 a 100. Para cada línea, muestra el mayor entero `r` tal que rᵏ ≤ n.

Con la entrada:

```
4
27 3
26 3
1000000 2
5 1
```

La salida es:

```output
3
2
1000
5
```

Las funciones de raíz trabajan con decimales y se equivocan con números tan grandes, así que no se puede usar `sqrt`, `isqrt` ni potencias fraccionarias.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    n, k = map(int, input().split())
```

<!-- solucion -->
```python
def raiz(n, k):
    lo, hi = 0, n + 1
    # Invariante: lo ** k <= n < hi ** k
    while hi - lo > 1:
        medio = (lo + hi) // 2
        if medio ** k <= n:
            lo = medio
        else:
            hi = medio
    return lo


q = int(input())
for _ in range(q):
    n, k = map(int, input().split())
    print(raiz(n, k))
```

<!-- explicacion -->
El invariante lo^k ≤ n < hi^k dice que la respuesta está en [lo, hi). Parte cierto (0 ≤ n < n + 1, también con k grande) y cada vuelta lo conserva al reemplazar el extremo que corresponde. Cuando hi − lo = 1, la respuesta es lo.

Con n de cien cifras son unas 333 vueltas, una por cada bit de n. Fíjate en que aquí la búsqueda binaria no recorre una lista, sino los posibles valores de la respuesta: sirve cada vez que la pregunta «¿la respuesta es al menos r?» se responde fácil y su resultado cambia una sola vez de sí a no.

<!-- pasos -->
1. Busca r por mitades, entre 0 y un número que seguro se pasa.
2. Mantén dos extremos: uno que elevado a k no pasa de n, y otro que sí se pasa.
3. Prueba el del medio. Si no se pasa, reemplaza al de abajo. Si se pasa, reemplaza al de arriba.
4. Cuando quedan juntos, el de abajo es la respuesta.

<!-- ojo -->
El extremo de arriba tiene que pasarse de verdad. Cuando n es 1, el propio n no sirve.
