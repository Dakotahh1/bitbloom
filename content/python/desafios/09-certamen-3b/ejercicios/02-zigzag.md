---
title: Cifrado en zigzag
difficulty: dificil
minutes: 30
tags:
  - cadenas
  - listas
  - replace
summary: Escribe un mensaje en zigzag sobre varias filas y lo lee fila por fila para cifrarlo.
tests:
  - in: |-
      PROGRAMACION
      3
    out: |
      P...R...C...
      .R.G.A.A.I.N
      ..O...M...O.
      PRCRGAAINOMO
  - in: |-
      HOLAMUNDO
      2
    out: |
      H.L.M.N.O
      .O.A.U.D.
      HLMNOOAUD
  - in: |-
      VALPARAISO
      4
    hidden: true
    out: |
      V.....A...
      .A...R.I..
      ..L.A...S.
      ...P.....O
      VAARILASPO
  - in: |-
      BYTE
      1
    hidden: true
    out: |
      BYTE
      BYTE
  - in: |-
      ABC
      5
    hidden: true
    out: |
      A..
      .B.
      ..C
      ...
      ...
      ABC
  - in: |-
      ESTRUCTURADEDATOS
      3
    hidden: true
    out: |
      E...U...R...D...S
      .S.R.C.U.A.E.A.O.
      ..T...T...D...T..
      EURDSSRCUAEAOTTDT
---

El cifrado en zigzag escribe el mensaje en `k` filas, bajando y subiendo en diagonal: la primera letra va en la fila 1, la segunda en la 2 y así hasta la fila `k`, donde el camino vuelve a subir hasta la fila 1, y así sucesivamente. El mensaje cifrado se lee fila por fila. Con `PROGRAMACION` y 3 filas:

```text
P...R...C...
.R.G.A.A.I.N
..O...M...O.
```

El mensaje cifrado es `PRCRGAAINOMO`.

Lee un mensaje que tiene solo letras y la cantidad de filas `k`. Muestra el zigzag, con un punto en cada casilla vacía, y en la última línea el mensaje cifrado. Con una sola fila, el mensaje queda igual.

Con la entrada:

```
PROGRAMACION
3
```

La salida es:

```output
P...R...C...
.R.G.A.A.I.N
..O...M...O.
PRCRGAAINOMO
```

<!-- plantilla -->
```python
mensaje = input()
k = int(input())

```

<!-- solucion -->
```python
mensaje = input()
k = int(input())

filas = []
for i in range(k):
    filas.append("")

fila = 0
paso = 1
for letra in mensaje:
    for i in range(k):
        if i == fila:
            filas[i] += letra
        else:
            filas[i] += "."
    if k > 1:
        if fila == 0:
            paso = 1
        elif fila == k - 1:
            paso = -1
        fila += paso

cifrado = ""
for linea in filas:
    print(linea)
    cifrado += linea.replace(".", "")
print(cifrado)
```

<!-- explicacion -->
Cada fila es un texto que crece con una letra o un punto por cada letra del mensaje, así todas quedan del mismo largo. La fila actual avanza con `paso`, que cambia de signo al llegar a la primera o a la última fila; con una sola fila el camino no se mueve. Para cifrar basta unir las filas sin sus puntos.
