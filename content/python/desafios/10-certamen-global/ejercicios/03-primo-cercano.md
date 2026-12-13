---
title: El primo más cercano
difficulty: media
minutes: 12
tags:
  - funciones
  - primos
  - while
summary: Encuentra el número primo más cercano a cada número, o los dos si empatan.
tests:
  - in: |-
      13
      20
      9
      0
    out: |
      13 es primo
      20: el primo más cercano es 19
      9: 7 y 11 están a la misma distancia
  - in: |-
      2
      4
      0
    out: |
      2 es primo
      4: 3 y 5 están a la misma distancia
  - in: |-
      100
      0
    hidden: true
    out: |
      100: el primo más cercano es 101
  - in: |-
      120
      0
    hidden: true
    out: |
      120: 113 y 127 están a la misma distancia
  - in: |-
      1000
      7919
      0
    hidden: true
    out: |
      1000: el primo más cercano es 997
      7919 es primo
  - in: |-
      3
      25
      0
    hidden: true
    out: |
      3 es primo
      25: el primo más cercano es 23
---

Define `es_primo(n)`. Lee números enteros mayores que 1 hasta que llegue un 0 y, para cada uno, muestra el primo más cercano. Si el número ya es primo, indícalo, y si hay dos primos a la misma distancia, muestra los dos, el menor primero.

Con la entrada:

```
13
20
9
0
```

La salida es:

```output
13 es primo
20: el primo más cercano es 19
9: 7 y 11 están a la misma distancia
```

<!-- plantilla -->
```python
def es_primo(n):
    pass


# programa principal
n = int(input())

```

<!-- solucion -->
```python
def es_primo(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


# programa principal
n = int(input())
while n != 0:
    if es_primo(n):
        print(f"{n} es primo")
    else:
        distancia = 1
        while not es_primo(n - distancia) and not es_primo(n + distancia):
            distancia += 1
        abajo = n - distancia
        arriba = n + distancia
        if es_primo(abajo) and es_primo(arriba):
            print(f"{n}: {abajo} y {arriba} están a la misma distancia")
        elif es_primo(abajo):
            print(f"{n}: el primo más cercano es {abajo}")
        else:
            print(f"{n}: el primo más cercano es {arriba}")
    n = int(input())
```

<!-- explicacion -->
La búsqueda se abre de a un paso hacia los dos lados a la vez: en cuanto `n - distancia` o `n + distancia` es primo, no puede haber uno más cerca. Si los dos lo son en el mismo paso, están a la misma distancia. `es_primo` solo prueba divisores hasta la raíz de `n`, porque si hubiera uno mayor, tendría su pareja menor.
