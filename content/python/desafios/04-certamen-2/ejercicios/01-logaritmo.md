---
title: Aproximación de un logaritmo
difficulty: media
minutes: 30
tags:
  - funciones
  - series
summary: Aproxima ln(1 + x) sumando términos de su serie con una función de potencia propia.
tests:
  - in: |-
      0.5
      10
    out: |
      0.405435
  - in: |-
      0.1
      1
    out: |
      0.100000
  - in: |-
      -0.5
      20
    hidden: true
    out: |
      -0.693147
  - in: |-
      0.9
      50
    hidden: true
    out: |
      0.641806
---

Para valores de `x` entre -1 y 1, el logaritmo natural de `1 + x` se puede aproximar con la serie:

ln(1 + x) = x - x²/2 + x³/3 - x⁴/4 + x⁵/5 - ...

Desarrolla un programa modular que lea un real `x` (con -1 < x < 1) y un entero `n` (al menos 1), cada uno en una línea, y muestre con 6 decimales la suma de los primeros `n` términos.

Debes definir y usar:

- `mi_potencia(base, exponente)`, que calcula la potencia **sin** usar `**` ni `pow`.
- `mi_ln(x, n)`, que suma los primeros `n` términos de la serie.

No uses listas, tuplas ni cadenas para el cálculo.

Con la entrada:

```
0.5
10
```

La salida es:

```output
0.405435
```

<!-- plantilla -->
```python
def mi_potencia(base, exponente):
    pass


def mi_ln(x, n):
    pass


# programa principal
x = float(input())
n = int(input())
print(f"{mi_ln(x, n):.6f}")
```

<!-- solucion -->
```python
def mi_potencia(base, exponente):
    resultado = 1
    for i in range(exponente):
        resultado = resultado * base
    return resultado


def mi_ln(x, n):
    suma = 0
    for k in range(1, n + 1):
        termino = mi_potencia(x, k) / k
        if k % 2 == 1:
            suma = suma + termino
        else:
            suma = suma - termino
    return suma


# programa principal
x = float(input())
n = int(input())
print(f"{mi_ln(x, n):.6f}")
```

<!-- explicacion -->
Aquí el término `k` parte en 1: tiene exponente `k`, denominador `k`, y se suma cuando `k` es impar. Empezar el `range` en 1 hace que el código siga exactamente la fórmula.
