---
title: La recta de tendencia
difficulty: dificil
minutes: 15
tags:
  - geom_smooth
  - polyfit
summary: Dibuja la recta de regresión y calcula su pendiente con NumPy.
hints:
  - geom_smooth(method="lm") dibuja la recta. Sin method="lm", el gráfico falla.
  - text: np.polyfit(x, y, 1) entrega la pendiente y el intercepto de la recta, en ese orden.
    after: 2
  - text: La nota estimada para 5 horas es pendiente * 5 + intercepto.
    after: 3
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
      Pendiente: 0.43
      Intercepto: 3.06
      Nota estimada con 5 horas: 5.2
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
      Pendiente: 0.58
      Intercepto: 2.14
      Nota estimada con 5 horas: 5.1
---

Con `curso.csv`, dibuja con plotnine la dispersión de horas de estudio y nota, con la recta de tendencia de `geom_smooth(method="lm")`, y muéstrala.

La recta que dibuja `geom_smooth` es la de la **regresión lineal**: la que pasa más cerca de todos los puntos. NumPy calcula la misma recta con `np.polyfit(x, y, 1)`, que entrega su pendiente y su intercepto. Muéstralos con dos decimales, y después la nota que la recta estima para 5 horas de estudio.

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
Pendiente: 0.43
Intercepto: 3.06
Nota estimada con 5 horas: 5.2
```

<!-- plantilla -->
```python
import numpy as np
import pandas as pd
from plotnine import ggplot, aes, geom_point, geom_smooth, labs

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import numpy as np
import pandas as pd
from plotnine import ggplot, aes, geom_point, geom_smooth, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota"))
    + geom_point()
    + geom_smooth(method="lm")
    + labs(title="Horas y nota", x="Horas a la semana", y="Nota")
)
p.show()

pendiente, intercepto = np.polyfit(curso["horas"], curso["nota"], 1)
print(f"Pendiente: {pendiente:.2f}")
print(f"Intercepto: {intercepto:.2f}")
print(f"Nota estimada con 5 horas: {pendiente * 5 + intercepto:.1f}")
```

<!-- explicacion -->
La pendiente dice cuánto sube la nota, en promedio, por cada hora extra de estudio. Ojo con leerla como causa: la recta describe la relación en estos datos, pero no prueba que estudiar una hora más suba la nota en esa cantidad.

<!-- pasos -->
1. Dibuja los puntos, con las horas en el eje x y la nota en el eje y, y súmales la recta de tendencia.
2. Muestra el gráfico.
3. Pide la misma recta a NumPy: entrega la pendiente y el intercepto, en ese orden.
4. Muéstralos con dos decimales.
5. La nota estimada es la pendiente por las horas, más el intercepto.

<!-- ojo -->
La nota estimada lleva un decimal, y los otros dos números, dos.

<!-- pregunta -->
```quiz
question: La pendiente es 0.5 y el intercepto, 3. ¿Qué nota se estima con 4 horas?
options:
  - "3.5"
  - "5.0"
  - "7.0"
answer: 1
explain: "0.5 por 4 son 2, y con los 3 son 5."
```
