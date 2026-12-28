---
title: Dos semanas de pasos
difficulty: media
minutes: 10
tags:
  - reshape
  - cortes
summary: Ordena 14 días en una tabla de semanas y corta filas y columnas.
hints:
  - Lee los 14 números y acomódalos con reshape(2, 7). Cada fila es una semana.
  - text: Los miércoles son la columna 2 de todas las filas, y el fin de semana son las columnas 5 y 6 de la fila 0.
    after: 2
tests:
  - in: 8200 10450 6300 12010 9800 4100 15020 7600 9900 11200 8300 10100 13400 5200
    out: |
      Semana 2: [ 7600  9900 11200  8300 10100 13400  5200]
      Miércoles: [ 6300 11200]
      Fin de semana 1: [ 4100 15020]
  - in: 1 2 3 4 5 6 7 8 9 10 11 12 13 14
    out: |
      Semana 2: [ 8  9 10 11 12 13 14]
      Miércoles: [ 3 10]
      Fin de semana 1: [6 7]
  - in: 500 600 700 800 900 1000 1100 0 0 0 0 0 0 0
    hidden: true
    out: |
      Semana 2: [0 0 0 0 0 0 0]
      Miércoles: [700   0]
      Fin de semana 1: [1000 1100]
---

Una app de salud registró los pasos de dos semanas, de lunes a domingo, en una sola línea de 14 números. Acomódalos en una tabla de 2 filas (las semanas) y 7 columnas (los días) y muestra:

1. la segunda semana completa,
2. los pasos de los miércoles de las dos semanas,
3. el sábado y el domingo de la primera semana.

Con la entrada `8200 10450 6300 12010 9800 4100 15020 7600 9900 11200 8300 10100 13400 5200`:

```output
Semana 2: [ 7600  9900 11200  8300 10100 13400  5200]
Miércoles: [ 6300 11200]
Fin de semana 1: [ 4100 15020]
```

<!-- plantilla -->
```python
import numpy as np

pasos = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

pasos = np.array(input().split(), dtype=int)
semanas = pasos.reshape(2, 7)
print("Semana 2:", semanas[1])
print("Miércoles:", semanas[:, 2])
print("Fin de semana 1:", semanas[0, 5:])
```

<!-- explicacion -->
Después del `reshape`, cada pregunta es un corte: una fila entera (`semanas[1]`), una columna de todas las filas (`semanas[:, 2]`) y un pedazo de una fila (`semanas[0, 5:]`). NumPy alinea los números al ancho del más largo, por eso aparecen espacios extra.

<!-- pasos -->
1. Acomoda los 14 números en una tabla de 2 filas y 7 columnas.
2. La segunda semana es una fila completa.
3. Los miércoles son una columna completa.
4. El fin de semana son las dos últimas columnas de la primera fila.

<!-- ojo -->
La semana parte el lunes, y los índices, en 0.

<!-- pregunta -->
```quiz
question: Los 14 números son del 1 al 14, en orden. ¿Cuál es el miércoles de la segunda semana?
options:
  - "3"
  - "9"
  - "10"
answer: 2
explain: El 8 es el lunes de esa semana, el 9 es el martes y el 10, el miércoles.
```
