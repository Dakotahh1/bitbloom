---
title: Palíndromos en dos bases
difficulty: dificil
minutes: 30
tags:
  - descomposición
  - funciones
  - binario
summary: Encuentra los números que se leen igual al revés en base 10 y en binario.
tests:
  - in: |-
      100
    out: |
      1: 1
      3: 11
      5: 101
      7: 111
      9: 1001
      33: 100001
      99: 1100011
      Total: 7
  - in: |-
      4
    out: |
      1: 1
      3: 11
      Total: 2
  - in: |-
      1
    hidden: true
    out: |
      1: 1
      Total: 1
  - in: |-
      1000
    hidden: true
    out: |
      1: 1
      3: 11
      5: 101
      7: 111
      9: 1001
      33: 100001
      99: 1100011
      313: 100111001
      585: 1001001001
      717: 1011001101
      Total: 10
  - in: |-
      600
    hidden: true
    out: |
      1: 1
      3: 11
      5: 101
      7: 111
      9: 1001
      33: 100001
      99: 1100011
      313: 100111001
      585: 1001001001
      Total: 9
  - in: |-
      10000
    hidden: true
    out: |
      1: 1
      3: 11
      5: 101
      7: 111
      9: 1001
      33: 100001
      99: 1100011
      313: 100111001
      585: 1001001001
      717: 1011001101
      7447: 1110100010111
      9009: 10001100110001
      Total: 12
---

El número 9 es palíndromo en base 10 y también en binario, donde se escribe 1001. Lo mismo pasa con 33, que en binario es 100001.

Define:

- `invertir(n, base)`, que devuelve el número que se forma al dar vuelta las cifras de `n` escrito en esa base;
- `es_palindromo(n, base)`, que usa `invertir`;
- `binario(n)`, que devuelve un número cuyas cifras decimales son las cifras binarias de `n` (por ejemplo, `binario(9)` devuelve `1001`).

Lee un entero positivo `n` y muestra cada número entre 1 y `n` que sea palíndromo en las dos bases junto a su escritura en binario, y al final cuántos hay.

Con la entrada:

```
100
```

La salida es:

```output
1: 1
3: 11
5: 101
7: 111
9: 1001
33: 100001
99: 1100011
Total: 7
```

<!-- plantilla -->
```python
def invertir(n, base):
    pass


def es_palindromo(n, base):
    pass


def binario(n):
    pass


# programa principal
n = int(input())

```

<!-- solucion -->
```python
def invertir(n, base):
    resultado = 0
    while n > 0:
        resultado = resultado * base + n % base
        n //= base
    return resultado


def es_palindromo(n, base):
    return invertir(n, base) == n


def binario(n):
    resultado = 0
    potencia = 1
    while n > 0:
        resultado += (n % 2) * potencia
        potencia *= 10
        n //= 2
    return resultado


# programa principal
n = int(input())
total = 0
for numero in range(1, n + 1):
    if es_palindromo(numero, 10) and es_palindromo(numero, 2):
        print(f"{numero}: {binario(numero)}")
        total += 1
print(f"Total: {total}")
```

<!-- explicacion -->
Construir el número al revés con `resultado * base + n % base` sirve para cualquier base, así que una sola función revisa los palíndromos en base 10 y en base 2. En `binario`, cada cifra binaria se pone en su lugar multiplicándola por una potencia de 10, y el número que resulta se lee igual que el binario.
