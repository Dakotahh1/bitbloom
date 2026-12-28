---
title: Asistencia por mes
difficulty: media
minutes: 12
tags:
  - pivot_table
  - plot de pandas
summary: Arma una tabla con un curso por columna y grafica una línea por curso.
hints:
  - pd.pivot_table con index="mes" y columns="curso" deja un mes por fila y un curso por columna.
  - text: El plot de un DataFrame dibuja una línea por columna y agrega la leyenda solo.
    after: 2
tests:
  - files:
      asistencia.csv: |
        curso,mes,porcentaje
        1°A,3,95
        1°B,3,89
        2°A,3,84
        1°A,4,91
        1°B,4,92
        2°A,4,80
        1°A,5,88
        1°B,5,85
        2°A,5,78
        1°A,6,90
        1°B,6,87
        2°A,6,75
    figures: 1
    out: |
      curso   1°A   1°B   2°A
      mes
      3      95.0  89.0  84.0
      4      91.0  92.0  80.0
      5      88.0  85.0  78.0
      6      90.0  87.0  75.0
      Mejor asistencia: 1°A
  - files:
      asistencia.csv: |
        curso,mes,porcentaje
        3°A,8,70
        3°A,9,80
        3°B,8,90
        3°B,9,85
    hidden: true
    figures: 1
    out: |
      curso   3°A   3°B
      mes
      8      70.0  90.0
      9      80.0  85.0
      Mejor asistencia: 3°B
check: tokens
---

`asistencia.csv` tiene el porcentaje de asistencia de cada curso en cada mes. Arma una tabla con un mes por fila y un curso por columna, muéstrala y después muestra el curso con la mejor asistencia promedio.

Grafica la tabla con el `plot` de pandas: una línea con puntos por curso y el título `Asistencia por mes`.

```csv file=asistencia.csv
curso,mes,porcentaje
1°A,3,95
1°B,3,89
2°A,3,84
1°A,4,91
1°B,4,92
2°A,4,80
1°A,5,88
1°B,5,85
2°A,5,78
1°A,6,90
1°B,6,87
2°A,6,75
```

Con ese archivo:

```output
curso   1°A   1°B   2°A
mes
3      95.0  89.0  84.0
4      91.0  92.0  80.0
5      88.0  85.0  78.0
6      90.0  87.0  75.0
Mejor asistencia: 1°A
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

asistencia = pd.read_csv("asistencia.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

asistencia = pd.read_csv("asistencia.csv")
tabla = pd.pivot_table(asistencia, values="porcentaje", index="mes", columns="curso")
print(tabla)
promedios = asistencia.groupby("curso")["porcentaje"].mean()
print("Mejor asistencia:", promedios.idxmax())

tabla.plot(marker="o", title="Asistencia por mes")
plt.show()
```

<!-- explicacion -->
Para graficar varias líneas desde pandas, cada línea tiene que ser una columna. La tabla dinámica deja los datos justo en esa forma: los meses en el eje x y un curso por columna, con su leyenda.

<!-- pasos -->
1. Arma la tabla de doble entrada: los meses en las filas, los cursos en las columnas y el porcentaje adentro.
2. Muéstrala.
3. Agrupa por curso, saca el promedio y busca cuál es el mayor.
4. Pide a la tabla su gráfico, con puntos y con el título.

<!-- ojo -->
La mejor asistencia es la del promedio más alto, y no la del mejor mes.

<!-- pregunta -->
```quiz
question: ¿Cuántas líneas tiene el gráfico?
options:
  - "4"
  - "3"
  - "12"
answer: 1
explain: Una por curso. Los 4 meses son los puntos de cada una.
```
