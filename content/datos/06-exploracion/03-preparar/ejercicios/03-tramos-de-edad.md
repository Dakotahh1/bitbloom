---
title: Tramos de edad
difficulty: media
minutes: 10
tags:
  - cut
  - value_counts
summary: Reparte las edades de una encuesta en tramos y cuenta cada uno.
hints:
  - pd.cut(columna, bins=[0, 17, 29, 44, 64, 120], labels=[...]) arma los tramos. Cada uno incluye su borde derecho.
  - text: value_counts(sort=False) deja los tramos en su orden. idxmax() da el nombre del tramo con más personas.
    after: 2
tests:
  - files:
      encuesta.csv: |
        id,edad
        1,17
        2,23
        3,35
        4,47
        5,62
        6,71
        7,29
        8,19
        9,44
        10,30
        11,65
        12,52
        13,26
        14,38
    out: |
      edad
      menor       1
      18 a 29     4
      30 a 44     4
      45 a 64     3
      65 o más    2
      Name: count, dtype: int64
      Tramo más grande: 18 a 29
  - files:
      encuesta.csv: |
        id,edad
        1,18
        2,29
        3,30
        4,64
        5,65
        6,64
    hidden: true
    out: |
      edad
      menor       0
      18 a 29     2
      30 a 44     1
      45 a 64     2
      65 o más    1
      Name: count, dtype: int64
      Tramo más grande: 18 a 29
check: tokens
---

`encuesta.csv` tiene la edad de cada persona que respondió una encuesta. Repártelas en los tramos `menor` (hasta 17), `18 a 29`, `30 a 44`, `45 a 64` y `65 o más`, y muestra cuántas personas hay en cada tramo, en ese orden. Después muestra el tramo con más personas; si hay empate, el primero.

```csv file=encuesta.csv
id,edad
1,17
2,23
3,35
4,47
5,62
6,71
7,29
8,19
9,44
10,30
11,65
12,52
13,26
14,38
```

Con ese archivo:

```output
edad
menor       1
18 a 29     4
30 a 44     4
45 a 64     3
65 o más    2
Name: count, dtype: int64
Tramo más grande: 18 a 29
```

<!-- plantilla -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")

```

<!-- solucion -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
tramos = pd.cut(
    encuesta["edad"],
    bins=[0, 17, 29, 44, 64, 120],
    labels=["menor", "18 a 29", "30 a 44", "45 a 64", "65 o más"],
)
conteo = tramos.value_counts(sort=False)
print(conteo)
print("Tramo más grande:", conteo.idxmax())
```

<!-- explicacion -->
Los bordes deciden a qué tramo va cada edad: con `(29, 44]`, el 29 queda en el tramo anterior y el 30 en este. El caso oculto prueba justo las edades que caen en los bordes.

<!-- pasos -->
1. Anota los bordes de los tramos. Cada uno incluye el de la derecha.
2. Ponle a cada tramo su nombre.
3. Cuenta cuántas personas hay en cada uno, sin ordenar por cantidad.
4. El más grande es la etiqueta del conteo más alto.

<!-- ojo -->
Los tramos se muestran en su orden, de menor a mayor edad.

<!-- pregunta -->
```quiz
question: ¿En qué tramo queda alguien de 44 años?
options:
  - "30 a 44"
  - "45 a 64"
  - En los dos
answer: 0
explain: El 44 es el último de ese tramo.
```
