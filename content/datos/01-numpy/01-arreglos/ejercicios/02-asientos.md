---
title: Asientos del cine
difficulty: facil
minutes: 8
tags:
  - arange
  - reshape
  - índices
summary: Arma el plano de una sala con arange y reshape, y busca un asiento.
hints:
  - np.arange(1, filas * columnas + 1) entrega los números de todos los asientos, en orden.
  - text: Con reshape(filas, columnas) los acomodas en la sala. Recuerda que la fila y la columna del enunciado cuentan desde 1.
    after: 2
tests:
  - in: |-
      3 5
      2 4
    out: |
      [[ 1  2  3  4  5]
       [ 6  7  8  9 10]
       [11 12 13 14 15]]
      Asiento: 9
  - in: |-
      2 2
      1 1
    out: |
      [[1 2]
       [3 4]]
      Asiento: 1
  - in: |-
      4 6
      4 6
    hidden: true
    out: |
      [[ 1  2  3  4  5  6]
       [ 7  8  9 10 11 12]
       [13 14 15 16 17 18]
       [19 20 21 22 23 24]]
      Asiento: 24
  - in: |-
      1 7
      1 3
    hidden: true
    out: |
      [[1 2 3 4 5 6 7]]
      Asiento: 3
---

Los asientos de una sala de cine están numerados de corrido desde 1: la primera fila tiene los primeros números y así sucesivamente.

La primera línea de la entrada trae la cantidad de filas y de asientos por fila. La segunda, una fila y un asiento, contando desde 1. Muestra el plano de la sala como un arreglo de dos dimensiones y el número del asiento pedido.

Con esta entrada:

```text
3 5
2 4
```

la salida es:

```output
[[ 1  2  3  4  5]
 [ 6  7  8  9 10]
 [11 12 13 14 15]]
Asiento: 9
```

<!-- plantilla -->
```python
import numpy as np

sala = np.array(input().split(), dtype=int)
pedido = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

sala = np.array(input().split(), dtype=int)
pedido = np.array(input().split(), dtype=int)

filas = sala[0]
columnas = sala[1]
plano = np.arange(1, filas * columnas + 1).reshape(filas, columnas)
print(plano)
print("Asiento:", plano[pedido[0] - 1, pedido[1] - 1])
```

<!-- explicacion -->
`arange` crea los números y `reshape` los reparte en filas. Como el plano cuenta desde 0, a la fila y al asiento del enunciado se les resta 1. También podrías calcular el número con `(fila - 1) * columnas + asiento`, pero con el arreglo no hace falta pensar la fórmula.

<!-- pasos -->
1. Calcula cuántos asientos hay en total: las filas por los asientos de cada una.
2. Crea los números del 1 hasta ese total, incluido, y acomódalos en una tabla con esa forma.
3. Muestra la tabla.
4. Pide el asiento por su fila y su columna.

<!-- ojo -->
Las filas y los asientos del pedido se cuentan desde 1, y los índices, desde 0.

<!-- pregunta -->
```quiz
question: En una sala de 3 filas con 5 asientos cada una, ¿qué número tiene el primer asiento de la fila 2?
options:
  - "2"
  - "5"
  - "6"
answer: 2
explain: La primera fila termina en el 5, así que la segunda parte en el 6.
```
