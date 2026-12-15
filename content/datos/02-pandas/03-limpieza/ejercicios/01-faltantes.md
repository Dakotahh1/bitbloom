---
title: ¿Cuánto falta?
difficulty: facil
minutes: 6
tags:
  - isna
  - dropna
summary: Cuenta los datos que faltan en cada columna y las filas completas.
hints:
  - isna() marca los faltantes y sum() los cuenta por columna.
  - text: dropna() borra las filas con algún faltante. Lo que queda son las filas completas.
    after: 2
tests:
  - files:
      encuesta.csv: |
        id,fecha,edad,comuna,ingreso,satisfaccion
        1,2026-04-01,23,Valparaíso,650000,4
        2,2026-04-01,,Viña del Mar,820000,5
        3,2026-04-02,31,Valparaíso,,3
        4,2026-04-03,45,Quilpué,1200000,
        5,2026-04-03,29,Viña del Mar,sin dato,4
        6,2026-04-05,38,Villa Alemana,980000,2
    out: |
      id              0
      fecha           0
      edad            1
      comuna          0
      ingreso         1
      satisfaccion    1
      dtype: int64
      Filas completas: 3
  - files:
      encuesta.csv: |
        id,fecha,edad,comuna,ingreso,satisfaccion
        1,2026-04-08,52,Concón,1500000,5
        2,2026-04-09,61,Concón,1100000,4
    hidden: true
    out: |
      id              0
      fecha           0
      edad            0
      comuna          0
      ingreso         0
      satisfaccion    0
      dtype: int64
      Filas completas: 2
check: tokens
---

Muestra cuántos datos faltan en cada columna de `encuesta.csv` y después cuántas filas están completas.

```csv file=encuesta.csv
id,fecha,edad,comuna,ingreso,satisfaccion
1,2026-04-01,23,Valparaíso,650000,4
2,2026-04-01,,Viña del Mar,820000,5
3,2026-04-02,31,Valparaíso,,3
4,2026-04-03,45,Quilpué,1200000,
5,2026-04-03,29,Viña del Mar,sin dato,4
6,2026-04-05,38,Villa Alemana,980000,2
```

Con ese archivo, la salida es:

```output
id              0
fecha           0
edad            1
comuna          0
ingreso         1
satisfaccion    1
dtype: int64
Filas completas: 3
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
print(encuesta.isna().sum())
print("Filas completas:", len(encuesta.dropna()))
```

<!-- explicacion -->
`"sin dato"` no cuenta como faltante: para pandas es un texto como cualquier otro. Por eso la fila 5 aparece completa, aunque no tiene un ingreso que sirva. En el ejercicio siguiente lo vas a corregir.
