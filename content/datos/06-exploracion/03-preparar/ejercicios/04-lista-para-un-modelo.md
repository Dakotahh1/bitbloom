---
title: Lista para un modelo
difficulty: media
minutes: 12
tags:
  - map
  - get_dummies
summary: Convierte una categoría con orden en números y otra sin orden en indicadoras.
hints:
  - 'Un diccionario {"baja": 1, "media": 2, "alta": 3} y map() cambian la satisfacción por su nivel.'
  - text: pd.get_dummies(personas, columns=["comuna"], dtype=int) reemplaza la comuna por una columna de 0 y 1 para cada comuna.
    after: 2
  - text: len(tabla.columns) cuenta las columnas.
    after: 3
tests:
  - files:
      personas.csv: |
        id,comuna,satisfaccion
        1,Valparaíso,alta
        2,Viña del Mar,media
        3,Valparaíso,baja
        4,Quilpué,alta
        5,Viña del Mar,media
    out: |2
         id  satisfaccion  comuna_Quilpué  comuna_Valparaíso  comuna_Viña del Mar
      0   1             3               0                  1                    0
      1   2             2               0                  0                    1
      2   3             1               0                  1                    0
      3   4             3               1                  0                    0
      4   5             2               0                  0                    1
      Columnas: 5
  - files:
      personas.csv: |
        id,comuna,satisfaccion
        1,Limache,media
        2,Olmué,alta
        3,Limache,baja
    hidden: true
    out: |2
         id  satisfaccion  comuna_Limache  comuna_Olmué
      0   1             2               1             0
      1   2             3               0             1
      2   3             1               1             0
      Columnas: 4
check: tokens
---

`personas.csv` tiene datos de una encuesta. Prepárala para un modelo que solo acepta números: cambia cada satisfacción por su nivel, `baja` 1, `media` 2 y `alta` 3, en la misma columna, y reemplaza la columna `comuna` por variables indicadoras con 0 y 1. Muestra la tabla resultante y cuántas columnas tiene.

```csv file=personas.csv
id,comuna,satisfaccion
1,Valparaíso,alta
2,Viña del Mar,media
3,Valparaíso,baja
4,Quilpué,alta
5,Viña del Mar,media
```

Con ese archivo:

```output
   id  satisfaccion  comuna_Quilpué  comuna_Valparaíso  comuna_Viña del Mar
0   1             3               0                  1                    0
1   2             2               0                  0                    1
2   3             1               0                  1                    0
3   4             3               1                  0                    0
4   5             2               0                  0                    1
Columnas: 5
```

<!-- plantilla -->
```python
import pandas as pd

personas = pd.read_csv("personas.csv")

```

<!-- solucion -->
```python
import pandas as pd

personas = pd.read_csv("personas.csv")
niveles = {"baja": 1, "media": 2, "alta": 3}
personas["satisfaccion"] = personas["satisfaccion"].map(niveles)
tabla = pd.get_dummies(personas, columns=["comuna"], dtype=int)
print(tabla)
print("Columnas:", len(tabla.columns))
```

<!-- explicacion -->
La satisfacción tiene un orden natural, así que un número por nivel lo conserva. Las comunas no lo tienen: con indicadoras, cada comuna es una columna aparte y ninguna vale "más" que otra. Las columnas nuevas quedan al final y en orden alfabético.

<!-- pasos -->
1. Anota qué número le toca a cada satisfacción y reemplaza la columna.
2. Reemplaza la comuna por una columna de 0 y 1 para cada una.
3. Muestra la tabla y cuántas columnas tiene.

<!-- ojo -->
La satisfacción se cambia en su misma columna, sin agregar otra.

<!-- pregunta -->
```quiz
question: Si hubiera 4 comunas distintas, ¿cuántas columnas tendría la tabla?
options:
  - "4"
  - "5"
  - "6"
answer: 2
explain: El id, la satisfacción y una por cada comuna.
```
