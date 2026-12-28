---
title: Escala de notas
difficulty: media
minutes: 10
tags:
  - scale_y_continuous
  - theme_bw
  - agg
summary: Fija el eje de notas de 1 a 7 para que las cajas se comparen con la escala completa.
hints:
  - agg(minima=("nota", "min"), maxima=("nota", "max")) arma la tabla de la nota más baja y más alta de cada sección.
  - text: scale_y_continuous(limits=(1, 7), breaks=[1, 2, 3, 4, 5, 6, 7]) fija el eje y con una marca por nota.
    after: 2
tests:
  - files:
      notas.csv: |
        seccion,nota
        A,5.2
        A,6.1
        A,4.4
        A,6.8
        B,3.8
        B,4.9
        B,5.5
        B,4.1
        C,6.0
        C,5.7
        C,6.4
        C,5.1
    figures: 1
    out: |2
               minima  maxima
      seccion
      A           4.4     6.8
      B           3.8     5.5
      C           5.1     6.4
  - files:
      notas.csv: |
        seccion,nota
        D,2.0
        D,7.0
        E,4.0
    hidden: true
    figures: 1
    out: |2
               minima  maxima
      seccion
      D           2.0     7.0
      E           4.0     4.0
check: tokens
---

`notas.csv` tiene las notas de un certamen en tres secciones. Muestra la nota más baja y la más alta de cada sección. Después dibuja con plotnine un diagrama de caja por sección, con el eje y fijo de 1 a 7 y una marca en cada nota entera, el tema `theme_bw` y el título `Notas del certamen`.

```csv file=notas.csv
seccion,nota
A,5.2
A,6.1
A,4.4
A,6.8
B,3.8
B,4.9
B,5.5
B,4.1
C,6.0
C,5.7
C,6.4
C,5.1
```

Con ese archivo:

```output
         minima  maxima
seccion
A           4.4     6.8
B           3.8     5.5
C           5.1     6.4
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, scale_y_continuous, theme_bw, labs

notas = pd.read_csv("notas.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, scale_y_continuous, theme_bw, labs

notas = pd.read_csv("notas.csv")
print(notas.groupby("seccion").agg(minima=("nota", "min"), maxima=("nota", "max")))

p = (
    ggplot(notas, aes(x="seccion", y="nota"))
    + geom_boxplot()
    + scale_y_continuous(limits=(1, 7), breaks=[1, 2, 3, 4, 5, 6, 7])
    + theme_bw()
    + labs(title="Notas del certamen")
)
p.show()
```

<!-- explicacion -->
Con el eje automático, plotnine ajusta la escala a los datos, de 3.8 a 6.8, y las diferencias entre secciones se ven más grandes de lo que son. Con la escala completa de 1 a 7, el gráfico las muestra en su proporción real.

<!-- pasos -->
1. Agrupa por sección y pide dos resúmenes con nombre: el menor y el mayor.
2. Indica los datos, con la sección en el eje x y la nota en el eje y, y suma las cajas.
3. Fija el eje y de 1 a 7, con una marca en cada entero.
4. Agrega el tema y el título, y muéstralo.

<!-- ojo -->
Las columnas se llaman «minima» y «maxima», sin tilde.

<!-- pregunta -->
```quiz
question: Si no fijaras el eje, ¿de dónde a dónde iría, más o menos?
options:
  - De 0 a 10
  - De 3.8 a 6.8
  - De 1 a 7
answer: 1
explain: Se ajustaría a los datos, y las diferencias se verían exageradas.
```
