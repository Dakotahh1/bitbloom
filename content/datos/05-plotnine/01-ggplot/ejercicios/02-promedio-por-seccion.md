---
title: El promedio de cada sección
difficulty: media
minutes: 10
tags:
  - geom_col
  - groupby
  - reset_index
summary: Calcula el promedio por sección y dibújalo con barras de plotnine.
hints:
  - curso.groupby("seccion")["nota"].mean() entrega una Series. Con reset_index() vuelve a ser una tabla con las columnas seccion y nota.
  - text: Como la altura de las barras ya está calculada, la geometría es geom_col.
    after: 2
tests:
  - files:
      curso.csv: |
        nombre,seccion,horas,nota,asistencia
        Ana,A,6,5.8,0.92
        Benja,A,2,3.9,0.80
        Cata,A,8,6.5,0.98
        Diego,A,3,4.1,0.60
        Elena,B,5,5.4,0.88
        Felipe,B,4,5.2,0.74
        Gabi,B,7,6.1,0.95
        Hugo,B,1,3.4,0.70
        Isa,C,5,4.9,0.85
        Juan,C,9,6.8,0.99
        Karen,C,3,4.4,0.77
        Lucas,C,6,5.6,0.90
    figures: 1
    out: |2
        seccion  nota
      0       A   5.1
      1       B   5.0
      2       C   5.4
  - files:
      curso.csv: |
        nombre,seccion,horas,nota,asistencia
        Rocío,D,2,3.2,0.65
        Matías,D,4,4.6,0.82
        Josefa,E,7,6.3,0.97
        Tomás,E,5,5.1,0.90
        Ignacia,D,8,6.7,0.99
    hidden: true
    figures: 1
    out: |2
        seccion  nota
      0       D   4.8
      1       E   5.7
check: tokens
---

Con `curso.csv`, calcula la nota promedio de cada sección, redondeada a un decimal, y muéstrala como tabla. Después dibuja con plotnine un gráfico de barras con una barra por sección y muéstralo.

```csv file=curso.csv
nombre,seccion,horas,nota,asistencia
Ana,A,6,5.8,0.92
Benja,A,2,3.9,0.80
Cata,A,8,6.5,0.98
Diego,A,3,4.1,0.60
Elena,B,5,5.4,0.88
Felipe,B,4,5.2,0.74
Gabi,B,7,6.1,0.95
Hugo,B,1,3.4,0.70
Isa,C,5,4.9,0.85
Juan,C,9,6.8,0.99
Karen,C,3,4.4,0.77
Lucas,C,6,5.6,0.90
```

Con ese archivo, el texto que muestra el programa es:

```output
  seccion  nota
0       A   5.1
1       B   5.0
2       C   5.4
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs

curso = pd.read_csv("curso.csv")
promedios = curso.groupby("seccion")["nota"].mean().round(1).reset_index()
print(promedios)

p = ggplot(promedios, aes(x="seccion", y="nota")) + geom_col(fill="seagreen") + labs(title="Nota promedio por sección")
p.show()
```

<!-- explicacion -->
`geom_bar` contaría estudiantes por sección; `geom_col` usa la columna `nota` como altura. El `reset_index()` es necesario porque plotnine solo entiende columnas: la sección estaba en el índice.

<!-- pasos -->
1. Agrupa por sección y saca el promedio de la nota.
2. Redondea a un decimal y devuelve la sección a una columna.
3. Muestra esa tabla.
4. Dibuja barras con la altura que ya calculaste.

<!-- ojo -->
La tabla se muestra numerada desde 0, con la sección como una columna más.

<!-- pregunta -->
```quiz
question: ¿Qué dice la altura de cada barra?
options:
  - Cuántos estudiantes tiene la sección
  - La nota promedio de la sección
  - La suma de sus notas
answer: 1
explain: "Ya viene calculada en la tabla: no hay que contar filas."
```
