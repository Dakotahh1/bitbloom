---
title: Asistencia por curso
difficulty: media
minutes: 15
tags:
  - pivot_table
  - idxmin
summary: Arma una tabla de asistencia por curso y mes, y encuentra la más baja.
tests:
  - files:
      asistencia.csv: |
        curso,mes,presentes,inscritos
        1°A,3,38,40
        1°B,3,35,38
        2°A,3,30,36
        1°A,4,36,40
        1°B,4,33,38
        2°A,4,27,36
        1°A,5,34,40
        1°B,5,34,38
        2°A,5,25,36
    out: |
      mes       3     4     5
      curso
      1°A    95.0  90.0  85.0
      1°B    92.1  86.8  89.5
      2°A    83.3  75.0  69.4
      Más baja: 2°A en el mes 5 (69.4 %)
  - files:
      asistencia.csv: |
        curso,mes,presentes,inscritos
        3°A,3,20,25
        3°B,3,24,30
        3°A,4,22,25
        3°B,4,21,30
    hidden: true
    out: |
      mes       3     4
      curso
      3°A    80.0  88.0
      3°B    80.0  70.0
      Más baja: 3°B en el mes 4 (70.0 %)
check: tokens
---

`asistencia.csv` tiene, para cada curso y mes, cuántos estudiantes asistieron en promedio y cuántos están inscritos. Agrega una columna `tasa` con el porcentaje de asistencia, redondeado a un decimal. Muestra una tabla con un curso por fila y un mes por columna. Después muestra el curso y el mes con la asistencia más baja.

```csv file=asistencia.csv
curso,mes,presentes,inscritos
1°A,3,38,40
1°B,3,35,38
2°A,3,30,36
1°A,4,36,40
1°B,4,33,38
2°A,4,27,36
1°A,5,34,40
1°B,5,34,38
2°A,5,25,36
```

Con ese archivo:

```output
mes       3     4     5
curso
1°A    95.0  90.0  85.0
1°B    92.1  86.8  89.5
2°A    83.3  75.0  69.4
Más baja: 2°A en el mes 5 (69.4 %)
```

<!-- plantilla -->
```python
import pandas as pd

asistencia = pd.read_csv("asistencia.csv")

```

<!-- solucion -->
```python
import pandas as pd

asistencia = pd.read_csv("asistencia.csv")
asistencia["tasa"] = (asistencia["presentes"] / asistencia["inscritos"] * 100).round(1)
tabla = pd.pivot_table(asistencia, values="tasa", index="curso", columns="mes")
print(tabla)

peor = asistencia.loc[asistencia["tasa"].idxmin()]
print(f"Más baja: {peor['curso']} en el mes {peor['mes']} ({peor['tasa']} %)")
```

<!-- explicacion -->
La tabla dinámica sirve para mirar los datos; para encontrar el mínimo es más simple volver a la tabla larga, donde `idxmin` entrega la fila completa. Cada curso y mes aparece una sola vez, así que el promedio de `pivot_table` deja cada tasa tal cual.
