---
title: Notas con nombre
difficulty: facil
minutes: 8
tags:
  - merge
summary: Une las notas con la lista del curso para mostrar el nombre de cada estudiante.
hints:
  - Las dos tablas tienen la columna rol, así que merge(..., on="rol") las une.
  - text: Después de unir, ordena por nota de mayor a menor y elige las columnas nombre y nota.
    after: 2
tests:
  - files:
      notas.csv: |
        rol,nota
        2103,6.2
        2101,5.5
        2105,4.8
        2102,3.9
        2104,6.7
      estudiantes.csv: |
        rol,nombre
        2101,Ana Rojas
        2102,Bruno Díaz
        2103,Carla Soto
        2104,Diego Paz
        2105,Elisa Mora
    out: |2
             nombre  nota
      4   Diego Paz   6.7
      0  Carla Soto   6.2
      1   Ana Rojas   5.5
      2  Elisa Mora   4.8
      3  Bruno Díaz   3.9
  - files:
      notas.csv: |
        rol,nota
        1,4.0
        2,5.0
      estudiantes.csv: |
        rol,nombre
        2,Iván
        1,Julia
    hidden: true
    out: |2
        nombre  nota
      1   Iván   5.0
      0  Julia   4.0
check: tokens
---

`notas.csv` tiene la nota de un control por rol de estudiante, y `estudiantes.csv` el nombre de cada rol. Muestra el nombre y la nota de cada estudiante, de la nota más alta a la más baja.

```csv file=notas.csv
rol,nota
2103,6.2
2101,5.5
2105,4.8
2102,3.9
2104,6.7
```

```csv file=estudiantes.csv
rol,nombre
2101,Ana Rojas
2102,Bruno Díaz
2103,Carla Soto
2104,Diego Paz
2105,Elisa Mora
```

Con esos archivos:

```output
       nombre  nota
4   Diego Paz   6.7
0  Carla Soto   6.2
1   Ana Rojas   5.5
2  Elisa Mora   4.8
3  Bruno Díaz   3.9
```

<!-- plantilla -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")
estudiantes = pd.read_csv("estudiantes.csv")

```

<!-- solucion -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")
estudiantes = pd.read_csv("estudiantes.csv")
completa = notas.merge(estudiantes, on="rol")
print(completa.sort_values("nota", ascending=False)[["nombre", "nota"]])
```

<!-- explicacion -->
`merge` busca, para cada fila de `notas`, la fila de `estudiantes` con el mismo rol. Las filas no tienen que estar en el mismo orden en las dos tablas, que es justamente lo que una suma por posición no podría resolver.

<!-- pasos -->
1. Une las notas con los estudiantes por el rol.
2. Ordena por la nota, de mayor a menor.
3. Muestra solo el nombre y la nota.

<!-- ojo -->
Las filas conservan el número que tenían antes de ordenar.

<!-- pregunta -->
```quiz
question: Si la nota del rol 2105 fuera un 7.0, ¿quién iría primero?
options:
  - Diego Paz
  - Elisa Mora
  - Carla Soto
answer: 1
explain: El 2105 es Elisa Mora, y esa sería la nota más alta.
```
