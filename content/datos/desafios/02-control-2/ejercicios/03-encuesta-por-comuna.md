---
title: Encuesta por comuna
difficulty: media
minutes: 15
tags:
  - str
  - value_counts
  - isna
summary: Normaliza los nombres de las comunas y resume las edades.
tests:
  - files:
      encuesta.csv: |
        id,comuna,edad
        1,Viña del Mar,23
        2, viña del mar,31
        3,VALPARAÍSO,
        4,Valparaíso ,45
        5,Quilpué,38
        6,viña del mar ,
        7,Viña del Mar,52
    out: |
      comuna
      Viña Del Mar    4
      Valparaíso      2
      Quilpué         1
      Name: count, dtype: int64
      Edades faltantes: 2
      Edad promedio: 37.8
  - files:
      encuesta.csv: |
        id,comuna,edad
        1,limache,40
        2,LIMACHE ,
        3,Olmué,35
        4, olmué,
        5,Limache,22
        6,limache,31
    hidden: true
    out: |
      comuna
      Limache    4
      Olmué      2
      Name: count, dtype: int64
      Edades faltantes: 2
      Edad promedio: 32.0
check: tokens
---

En `encuesta.csv`, cada persona escribió su comuna como quiso. Normaliza la columna: sin espacios en los bordes y con la primera letra de cada palabra en mayúscula, como deja `title()`. Muestra cuántas respuestas hay de cada comuna, de la más frecuente a la menos. Después muestra cuántas edades faltan y la edad promedio de las que hay, con un decimal.

```csv file=encuesta.csv
id,comuna,edad
1,Viña del Mar,23
2, viña del mar,31
3,VALPARAÍSO,
4,Valparaíso ,45
5,Quilpué,38
6,viña del mar ,
7,Viña del Mar,52
```

Con ese archivo:

```output
comuna
Viña Del Mar    4
Valparaíso      2
Quilpué         1
Name: count, dtype: int64
Edades faltantes: 2
Edad promedio: 37.8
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
encuesta["comuna"] = encuesta["comuna"].str.strip().str.title()
print(encuesta["comuna"].value_counts())
print("Edades faltantes:", encuesta["edad"].isna().sum())
print(f"Edad promedio: {encuesta['edad'].mean():.1f}")
```

<!-- explicacion -->
Sin limpiar, `value_counts` contaría cinco comunas distintas para lo que son tres. `title()` deja Viña Del Mar con la D mayúscula: no es la forma oficial, pero es la misma para todas las filas, que es lo que importa para contar.
