---
title: Persistencia de un número
difficulty: media
minutes: 15
tags:
  - descomposición
  - funciones
  - while
summary: Multiplica las cifras de un número hasta que quede una sola y cuenta cuántas veces hizo falta.
tests:
  - in: |-
      39
      999
      7
      -1
    out: |
      39 da 27, 14, 4 (persistencia 3)
      999 da 729, 126, 12, 2 (persistencia 4)
      7 ya tiene una cifra (persistencia 0)
  - in: |-
      25
      10
      -5
    out: |
      25 da 10, 0 (persistencia 2)
      10 da 0 (persistencia 1)
  - in: |-
      0
      -1
    hidden: true
    out: |
      0 ya tiene una cifra (persistencia 0)
  - in: |-
      277777788888899
      -1
    hidden: true
    out: |
      277777788888899 da 4996238671872, 438939648, 4478976, 338688, 27648, 2688, 768, 336, 54, 20, 0 (persistencia 11)
  - in: |-
      68889
      4
      -3
    hidden: true
    out: |
      68889 da 27648, 2688, 768, 336, 54, 20, 0 (persistencia 7)
      4 ya tiene una cifra (persistencia 0)
---

Si multiplicas las cifras de 39 obtienes 27; las de 27 dan 14, y las de 14 dan 4, que ya tiene una sola cifra. Como hicieron falta 3 multiplicaciones, la persistencia de 39 es 3.

Define `producto_cifras(n)`, que devuelve el producto de las cifras de `n`. Lee números enteros hasta que llegue uno negativo y, para cada uno, muestra los productos que se van obteniendo y su persistencia, como en el ejemplo.

Con la entrada:

```
39
999
7
-1
```

La salida es:

```output
39 da 27, 14, 4 (persistencia 3)
999 da 729, 126, 12, 2 (persistencia 4)
7 ya tiene una cifra (persistencia 0)
```

<!-- plantilla -->
```python
def producto_cifras(n):
    pass


# programa principal
n = int(input())

```

<!-- solucion -->
```python
def producto_cifras(n):
    producto = 1
    while n > 0:
        producto *= n % 10
        n //= 10
    return producto


# programa principal
n = int(input())
while n >= 0:
    if n < 10:
        print(f"{n} ya tiene una cifra (persistencia 0)")
    else:
        productos = ""
        pasos = 0
        actual = n
        while actual >= 10:
            actual = producto_cifras(actual)
            pasos += 1
            if productos == "":
                productos = str(actual)
            else:
                productos += ", " + str(actual)
        print(f"{n} da {productos} (persistencia {pasos})")
    n = int(input())
```

<!-- explicacion -->
El ciclo de afuera lee números hasta el negativo y el de adentro multiplica cifras mientras queden dos o más. Los productos se van juntando en un texto con `str`, separados por coma, para mostrarlos al final en una sola línea.
