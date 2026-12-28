---
title: Aproximar el seno
difficulty: dificil
minutes: 20
tags:
  - funciones
  - series
summary: Aproxima sen(x) con su serie, usando funciones propias de potencia y factorial, sin ** ni math.
hints:
  - El término k (partiendo en 0) es x elevado a 2k + 1, dividido por el factorial de 2k + 1, con signo positivo si k es par y negativo si es impar.
  - text: mi_potencia multiplica la base por sí misma tantas veces como diga el exponente, partiendo en 1.
    after: 2
  - text: En mi_seno, un for de k = 0 hasta n - 1 que sume o reste cada término según la paridad de k.
    after: 3
tests:
  - in: |-
      1.0
      5
    out: |
      0.841471
  - in: |-
      0.5
      1
    out: |
      0.500000
  - in: |-
      3.14159
      10
    hidden: true
    out: |
      0.000003
  - in: |-
      -2.0
      8
    hidden: true
    out: |
      -0.909297
---

El seno de un ángulo `x` (en radianes) se puede aproximar sumando los términos de esta serie:

sen(x) = x - x³/3! + x⁵/5! - x⁷/7! + x⁹/9! - ...

Los exponentes son los números impares y los signos se alternan. Escribe un programa modular con estas funciones:

- `mi_potencia(base, exponente)`, que calcula la potencia **sin usar** el operador `**` ni `pow`.
- `mi_factorial(n)`.
- `mi_seno(x, n)`, que suma los primeros `n` términos de la serie.

Lee un número real `x` y la cantidad de términos `n`, cada uno en una línea, y muestra la aproximación con 6 decimales.

Con la entrada:

```
1.0
5
```

La salida es:

```output
0.841471
```

<!-- plantilla -->
```python
def mi_potencia(base, exponente):
    pass


def mi_factorial(n):
    pass


def mi_seno(x, n):
    pass


# programa principal
x = float(input())
n = int(input())
print(f"{mi_seno(x, n):.6f}")
```

<!-- solucion -->
```python
def mi_potencia(base, exponente):
    resultado = 1
    for i in range(exponente):
        resultado = resultado * base
    return resultado


def mi_factorial(n):
    resultado = 1
    for i in range(2, n + 1):
        resultado = resultado * i
    return resultado


def mi_seno(x, n):
    suma = 0
    for k in range(n):
        exponente = 2 * k + 1
        termino = mi_potencia(x, exponente) / mi_factorial(exponente)
        if k % 2 == 0:
            suma = suma + termino
        else:
            suma = suma - termino
    return suma


# programa principal
x = float(input())
n = int(input())
print(f"{mi_seno(x, n):.6f}")
```

<!-- explicacion -->
Cada función resuelve una parte y `mi_seno` las combina. El exponente de cada término es `2 * k + 1`, que genera 1, 3, 5, 7..., y el signo depende de si `k` es par. Este formato, con una serie y funciones obligatorias que no pueden usar los operadores ya hechos, aparece seguido en los certámenes del curso.

<!-- pasos -->
1. Escribe la potencia multiplicando la base tantas veces como diga el exponente.
2. Escribe el factorial de la misma forma.
3. En la tercera función, repite una vez por término. El exponente es impar: 1, 3, 5.
4. Cada término es la potencia dividida por el factorial del mismo exponente.
5. Súmalo o réstalo según la vuelta, y devuelve la suma.

<!-- ojo -->
Lo que se lee es la cantidad de términos, no el último exponente.
