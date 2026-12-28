---
title: MCD y MCM
difficulty: media
minutes: 12
tags:
  - funciones
  - while
summary: Calcula el máximo común divisor con el algoritmo de Euclides y úsalo para el mínimo común múltiplo.
hints:
  - 'Euclides: mientras b no sea 0, reemplaza (a, b) por (b, a % b). Cuando b llegue a 0, a es el MCD.'
  - text: En Python puedes intercambiar en una línea con a, b = b, a % b.
    after: 2
  - text: El MCM se calcula como a // mcd(a, b) * b.
    after: 3
tests:
  - in: |-
      12
      18
    out: |
      MCD: 6
      MCM: 36
  - in: |-
      7
      5
    out: |
      MCD: 1
      MCM: 35
  - in: |-
      100
      75
    hidden: true
    out: |
      MCD: 25
      MCM: 300
  - in: |-
      21
      21
    hidden: true
    out: |
      MCD: 21
      MCM: 21
---

Define dos funciones:

- `mcd(a, b)`, que calcula el máximo común divisor con el algoritmo de Euclides.
- `mcm(a, b)`, que calcula el mínimo común múltiplo usando `mcd`.

El algoritmo de Euclides dice que el MCD de `a` y `b` es el mismo que el de `b` y el resto de `a` dividido por `b`, y se repite hasta que el resto sea 0. Para 12 y 18: (12, 18), (18, 12), (12, 6), (6, 0); el MCD es 6.

Lee dos enteros positivos, cada uno en una línea, y muestra ambos resultados.

Con la entrada:

```
12
18
```

La salida es:

```output
MCD: 6
MCM: 36
```

<!-- plantilla -->
```python
def mcd(a, b):
    pass


def mcm(a, b):
    pass


# programa principal
a = int(input())
b = int(input())

```

<!-- solucion -->
```python
def mcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def mcm(a, b):
    return a // mcd(a, b) * b


# programa principal
a = int(input())
b = int(input())
print(f"MCD: {mcd(a, b)}")
print(f"MCM: {mcm(a, b)}")
```

<!-- explicacion -->
`a, b = b, a % b` calcula primero los dos valores de la derecha y después los asigna, así que no hace falta una variable auxiliar. `mcm` reutiliza `mcd` en vez de repetir la lógica, que es la gracia de separar en funciones.

<!-- pasos -->
1. En la primera función, repite mientras el segundo número no sea 0.
2. En cada vuelta, el segundo pasa a ser el primero, y el resto de dividirlos pasa a ser el segundo.
3. Cuando el segundo llega a 0, el primero es el MCD.
4. El MCM es el producto de los dos, dividido por su MCD.

<!-- ojo -->
Los dos valores cambian a la vez. Si cambias uno antes, el resto sale mal.
