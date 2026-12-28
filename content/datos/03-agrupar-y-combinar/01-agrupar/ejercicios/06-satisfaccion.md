---
title: Satisfacción por comuna
difficulty: media
minutes: 10
tags:
  - crosstab
  - normalize
summary: Cuenta las respuestas por comuna y nivel, y muéstralas como proporciones de cada comuna.
hints:
  - pd.crosstab(encuesta["comuna"], encuesta["satisfaccion"]) cuenta cada combinación.
  - text: Con normalize="index" cada fila suma 1. Redondea con round(2).
    after: 2
tests:
  - files:
      encuesta.csv: |
        id,comuna,satisfaccion
        1,Valparaíso,alta
        2,Viña del Mar,media
        3,Valparaíso,baja
        4,Quilpué,alta
        5,Viña del Mar,alta
        6,Valparaíso,alta
        7,Quilpué,media
        8,Viña del Mar,alta
    out: |
      satisfaccion  alta  baja  media
      comuna
      Quilpué          1     0      1
      Valparaíso       2     1      0
      Viña del Mar     2     0      1
      satisfaccion  alta  baja  media
      comuna
      Quilpué       0.50  0.00   0.50
      Valparaíso    0.67  0.33   0.00
      Viña del Mar  0.67  0.00   0.33
  - files:
      encuesta.csv: |
        id,comuna,satisfaccion
        1,Limache,baja
        2,Limache,baja
        3,Olmué,alta
        4,Limache,alta
    hidden: true
    out: |
      satisfaccion  alta  baja
      comuna
      Limache          1     2
      Olmué            1     0
      satisfaccion  alta  baja
      comuna
      Limache       0.33  0.67
      Olmué         1.00  0.00
check: tokens
---

`encuesta.csv` trae el nivel de satisfacción (`alta`, `media` o `baja`) que respondió cada persona y su comuna. Muestra cuántas respuestas de cada nivel hubo en cada comuna, y después la misma tabla como proporción de las respuestas de cada comuna, con dos decimales.

```csv file=encuesta.csv
id,comuna,satisfaccion
1,Valparaíso,alta
2,Viña del Mar,media
3,Valparaíso,baja
4,Quilpué,alta
5,Viña del Mar,alta
6,Valparaíso,alta
7,Quilpué,media
8,Viña del Mar,alta
```

Con ese archivo, la salida es:

```output
satisfaccion  alta  baja  media
comuna
Quilpué          1     0      1
Valparaíso       2     1      0
Viña del Mar     2     0      1
satisfaccion  alta  baja  media
comuna
Quilpué       0.50  0.00   0.50
Valparaíso    0.67  0.33   0.00
Viña del Mar  0.67  0.00   0.33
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
print(pd.crosstab(encuesta["comuna"], encuesta["satisfaccion"]))
print(pd.crosstab(encuesta["comuna"], encuesta["satisfaccion"], normalize="index").round(2))
```

<!-- explicacion -->
Los conteos solos engañan cuando las comunas tienen distinta cantidad de respuestas. Las proporciones por fila permiten comparar: qué parte de cada comuna está satisfecha, sin importar cuántas personas respondieron.

<!-- pasos -->
1. Cuenta cuántas veces se da cada combinación de comuna y nivel.
2. Repite la tabla como proporción, de manera que cada comuna sume 1.
3. Redondea la segunda a dos decimales.

<!-- ojo -->
Las proporciones son sobre las respuestas de cada comuna, y no sobre las de todas.

<!-- pregunta -->
```quiz
question: En una comuna respondieron 4 personas, y 3 dijeron «alta». ¿Qué proporción se muestra?
options:
  - "3.00"
  - "0.75"
  - "0.25"
answer: 1
explain: Son 3 de 4.
```
