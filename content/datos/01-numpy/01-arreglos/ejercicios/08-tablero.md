---
title: Tablero
difficulty: dificil
minutes: 15
tags:
  - cortes con paso
  - dos dimensiones
summary: Arma un tablero de dos colores con cortes de paso 2 y consulta una casilla.
hints:
  - np.full(n * n, 0).reshape(n, n) crea un tablero de n por n lleno de ceros.
  - text: 'En las filas 0, 2, 4... las negras están en las columnas impares: t[::2, 1::2] = 1. Falta el caso de las filas impares.'
    after: 2
tests:
  - in: |
      4
      2 3
    out: |
      [[0 1 0 1]
       [1 0 1 0]
       [0 1 0 1]
       [1 0 1 0]]
      Casilla (2, 3): negra
  - in: |
      2
      1 1
    hidden: true
    out: |
      [[0 1]
       [1 0]]
      Casilla (1, 1): blanca
  - in: |
      6
      6 1
    hidden: true
    out: |
      [[0 1 0 1 0 1]
       [1 0 1 0 1 0]
       [0 1 0 1 0 1]
       [1 0 1 0 1 0]
       [0 1 0 1 0 1]
       [1 0 1 0 1 0]]
      Casilla (6, 1): negra
---

La primera línea de la entrada trae el tamaño `n` de un tablero cuadrado, y la segunda una casilla, con su fila y su columna contando desde 1. Arma el tablero como un arreglo de `n` por `n`, con 0 en las casillas blancas y 1 en las negras. La casilla de arriba a la izquierda es blanca, y los colores se alternan como en un tablero de ajedrez.

Muestra el tablero y después el color de la casilla pedida. Hazlo con cortes, sin un ciclo que recorra las casillas.

Con la entrada:

```
4
2 3
```

```output
[[0 1 0 1]
 [1 0 1 0]
 [0 1 0 1]
 [1 0 1 0]]
Casilla (2, 3): negra
```

<!-- plantilla -->
```python
import numpy as np

n = int(input())
casilla = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

n = int(input())
casilla = np.array(input().split(), dtype=int)

tablero = np.full(n * n, 0).reshape(n, n)
tablero[::2, 1::2] = 1
tablero[1::2, ::2] = 1
print(tablero)

fila = casilla[0]
columna = casilla[1]
if tablero[fila - 1, columna - 1] == 1:
    print(f"Casilla ({fila}, {columna}): negra")
else:
    print(f"Casilla ({fila}, {columna}): blanca")
```

<!-- explicacion -->
Un corte con paso funciona en cada dimensión por separado: `tablero[::2, 1::2]` son las filas 0, 2, 4... cruzadas con las columnas 1, 3, 5... Asignarle un 1 marca todas esas casillas de una vez. Las filas impares son el caso inverso, con las columnas pares.

<!-- pasos -->
1. Parte con un tablero de ceros, de n por n.
2. En las filas 1, 3, 5 y así, las negras son la segunda casilla, la cuarta y las que siguen.
3. En las otras filas, las negras parten en la primera casilla.
4. Pon un 1 en cada grupo, con cortes que avancen de dos en dos en filas y en columnas.
5. Para el color, mira qué número tiene la casilla pedida.

<!-- ojo -->
La fila y la columna de la casilla se cuentan desde 1.

<!-- pregunta -->
```quiz
question: ¿De qué color es la casilla (2, 2)?
options:
  - Blanca
  - Negra
  - Depende del tamaño
answer: 0
explain: La (1, 1) es blanca, la (1, 2) es negra y la (2, 2) vuelve a ser blanca.
```
