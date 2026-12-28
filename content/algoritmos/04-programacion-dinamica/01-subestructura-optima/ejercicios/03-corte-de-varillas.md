---
title: Cortar una varilla
difficulty: facil
minutes: 14
tags:
  - programación dinámica
  - recurrencias
summary: Decide cómo cortar una varilla en trozos para venderla al mejor precio.
hints:
  - La decisión es el largo del primer trozo. Si mide i, se gana `precio[i]` más lo mejor que se pueda sacar del resto, de largo n − i.
  - text: r(n) = máx precio[i] + r(n − i) para i entre 1 y n, con r(0) = 0. Vender la varilla entera es el caso i = n.
    after: 2
tests:
  - in: |-
      8
      3 5 9 10 12 17 18 21
    out: |
      Ganancia máxima: 24
      Entera: 21
  - in: |-
      4
      3 4 5 6
    out: |
      Ganancia máxima: 12
      Entera: 6
  - in: |-
      8
      2 5 7 10 11 14 16 20
    hidden: true
    out: |
      Ganancia máxima: 20
      Entera: 20
  - in: |-
      14
      2 4 7 11 12 13 17 20 22 24 28 32 36 38
    hidden: true
    out: |
      Ganancia máxima: 38
      Entera: 38
  - in: |-
      16
      2 5 6 10 14 16 17 18 19 23 26 27 29 32 35 37
    hidden: true
    out: |
      Ganancia máxima: 44
      Entera: 37
  - in: |-
      1
      9
    hidden: true
    out: |
      Ganancia máxima: 9
      Entera: 9
  - in: |-
      6
      1 2 3 4 5 30
    hidden: true
    out: |
      Ganancia máxima: 30
      Entera: 30
---

Una varilla de largo `n` se puede vender entera o cortada en trozos de largo entero, y cada trozo de largo `i` se vende a `precio[i]`. Cortar no cuesta nada. La entrada trae `n` y los precios de los largos 1 a `n`.

Muestra la mayor ganancia posible y lo que se ganaría vendiéndola entera. Con la entrada:

```
8
3 5 9 10 12 17 18 21
```

La salida es:

```output
Ganancia máxima: 24
Entera: 21
```

<!-- plantilla -->
```python
n = int(input())
precio = [0] + list(map(int, input().split()))
```

<!-- solucion -->
```python
n = int(input())
precio = [0] + list(map(int, input().split()))


def r(largo):
    if largo == 0:
        return 0
    return max(precio[i] + r(largo - i) for i in range(1, largo + 1))


print("Ganancia máxima:", r(n))
print("Entera:", precio[n])
```

<!-- explicacion -->
Cualquier forma de cortar la varilla tiene un primer trozo, y lo que queda después de cortarlo es una varilla más corta que conviene vender de la mejor forma posible. Por eso basta probar todos los largos del primer trozo.

La recursión hace 2ⁿ llamadas, tantas como formas de cortar la varilla en orden, y por eso las pruebas llegan solo hasta largo 16. Hay apenas n + 1 subproblemas distintos, r(0) a r(n): el próximo tema los resuelve una sola vez cada uno.

<!-- pasos -->
1. Define la función: lo más que se gana con una varilla de cierto largo.
2. Prueba todos los largos posibles para el primer trozo, incluso el de la varilla entera.
3. Para cada uno, suma su precio y lo mejor que se puede hacer con lo que queda.
4. Quédate con el máximo. Una varilla de largo 0 no vale nada.

<!-- ojo -->
Se puede cortar varias veces, y pueden salir varios trozos del mismo largo.
