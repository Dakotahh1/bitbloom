---
title: Movimientos de ajedrez
difficulty: dificil
minutes: 30
tags:
  - decisiones
  - and
  - abs
summary: Decide si una pieza de ajedrez puede ir de una casilla a otra en un tablero vacío.
tests:
  - in: |-
      D
      4
      1
      8
      5
    out: |
      Movimiento válido
  - in: |-
      C
      2
      1
      3
      3
    out: |
      Movimiento válido
  - in: |-
      T
      1
      1
      2
      3
    out: |
      Movimiento inválido
  - in: |-
      R
      5
      5
      6
      6
    hidden: true
    out: |
      Movimiento válido
  - in: |-
      R
      5
      5
      5
      7
    hidden: true
    out: |
      Movimiento inválido
  - in: |-
      A
      3
      3
      3
      3
    hidden: true
    out: |
      La pieza no se movió
  - in: |-
      C
      8
      8
      9
      6
    hidden: true
    out: |
      Fuera del tablero
  - in: |-
      P
      1
      2
      1
      3
    hidden: true
    out: |
      Pieza desconocida
  - in: |-
      A
      1
      8
      8
      1
    hidden: true
    out: |
      Movimiento válido
  - in: |-
      T
      0
      4
      0
      7
    hidden: true
    out: |
      Fuera del tablero
  - in: |-
      C
      4
      4
      6
      6
    hidden: true
    out: |
      Movimiento inválido
  - in: |-
      D
      2
      3
      5
      4
    hidden: true
    out: |
      Movimiento inválido
  - in: |-
      T
      6
      2
      6
      8
    hidden: true
    out: |
      Movimiento válido
---

En un tablero de ajedrez vacío, cada casilla se identifica con su columna y su fila, ambas del 1 al 8. Las piezas se mueven así:

- Torre (`T`): en línea recta por su fila o su columna, todas las casillas que quiera.
- Alfil (`A`): en diagonal, todas las casillas que quiera.
- Dama (`D`): como la torre o como el alfil.
- Rey (`R`): una casilla en cualquier dirección.
- Caballo (`C`): en forma de L, dos casillas en una dirección y una en la otra.

Lee la letra de la pieza y, cada una en una línea, la columna y la fila de origen y la columna y la fila de destino. Muestra `Movimiento válido` o `Movimiento inválido`, pero revisa antes, en este orden:

- si la letra no es de una de estas piezas, muestra `Pieza desconocida`;
- si alguna casilla está fuera del tablero, muestra `Fuera del tablero`;
- si el destino es la misma casilla de origen, muestra `La pieza no se movió`.

Con la entrada:

```
D
4
1
8
5
```

La salida es:

```output
Movimiento válido
```

Y con la entrada:

```
T
1
1
2
3
```

La salida es:

```output
Movimiento inválido
```

<!-- plantilla -->
```python
pieza = input()
columna_origen = int(input())
fila_origen = int(input())
columna_destino = int(input())
fila_destino = int(input())

```

<!-- solucion -->
```python
pieza = input()
columna_origen = int(input())
fila_origen = int(input())
columna_destino = int(input())
fila_destino = int(input())

dc = abs(columna_destino - columna_origen)
df = abs(fila_destino - fila_origen)
dentro = (
    1 <= columna_origen <= 8
    and 1 <= fila_origen <= 8
    and 1 <= columna_destino <= 8
    and 1 <= fila_destino <= 8
)

if pieza != "T" and pieza != "A" and pieza != "D" and pieza != "R" and pieza != "C":
    print("Pieza desconocida")
elif not dentro:
    print("Fuera del tablero")
elif dc == 0 and df == 0:
    print("La pieza no se movió")
else:
    recta = dc == 0 or df == 0
    diagonal = dc == df
    if pieza == "T":
        valido = recta
    elif pieza == "A":
        valido = diagonal
    elif pieza == "D":
        valido = recta or diagonal
    elif pieza == "R":
        valido = dc <= 1 and df <= 1
    else:
        valido = (dc == 1 and df == 2) or (dc == 2 and df == 1)
    if valido:
        print("Movimiento válido")
    else:
        print("Movimiento inválido")
```

<!-- explicacion -->
Las distancias `dc` y `df`, en valor absoluto, resumen el movimiento: es recto si una es cero, diagonal si son iguales, del rey si ninguna pasa de 1 y del caballo si son 1 y 2 en cualquier orden. Guardar esas condiciones en variables con nombre deja la dama en una línea: `recta or diagonal`.
