---
title: Un histograma por sección
difficulty: media
minutes: 10
tags:
  - facet_wrap
  - geom_histogram
summary: Separa el histograma de notas en un panel por sección.
hints:
  - Empieza con ggplot(curso, aes(x="nota")) + geom_histogram(bins=4).
  - text: Agrega + facet_wrap("seccion") para tener un panel por sección. Para los conteos, curso["seccion"].value_counts().sort_index().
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
    out: |
      seccion
      A    4
      B    4
      C    4
      Name: count, dtype: int64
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
    out: |
      seccion
      D    3
      E    2
      Name: count, dtype: int64
check: tokens
---

Con `curso.csv`, dibuja con plotnine el histograma de las notas con 4 tramos, separado en un panel por sección, y muéstralo. Después muestra cuántos estudiantes tiene cada sección, ordenadas por nombre.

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
seccion
A    4
B    4
C    4
Name: count, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, facet_wrap, labs

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, facet_wrap, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="nota"))
    + geom_histogram(bins=4, fill="slateblue", color="white")
    + facet_wrap("seccion")
    + labs(title="Notas por sección", x="Nota", y="Estudiantes")
)
p.show()

print(curso["seccion"].value_counts().sort_index())
```

<!-- explicacion -->
Las facetas comparten los tramos y los ejes, así que puedes comparar las secciones panel a panel. `value_counts` ordena por cantidad; `sort_index()` lo deja por nombre de sección.

<!-- pasos -->
1. Indica los datos y la nota en el eje x.
2. Suma el histograma, con 4 tramos.
3. Sepáralo en un panel por sección y muéstralo.
4. Cuenta cuántas filas tiene cada sección y ordena por su nombre.

<!-- ojo -->
El conteo se ordena por el nombre de la sección, y no por la cantidad.

<!-- pregunta -->
```quiz
question: ¿Cuántos paneles tiene el gráfico?
options:
  - "1"
  - "3"
  - "4"
answer: 1
explain: Uno por sección. El 4 es la cantidad de tramos de cada uno.
```
