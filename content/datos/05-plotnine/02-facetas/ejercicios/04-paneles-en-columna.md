---
title: Paneles en columna
difficulty: facil
minutes: 8
tags:
  - facet_wrap
  - ncol
  - geom_histogram
summary: Apila dos histogramas para comparar un grupo de control con uno de tratamiento.
hints:
  - facet_wrap("grupo", ncol=1) deja los paneles uno debajo del otro, con el mismo eje x.
  - text: groupby("grupo")["minutos"].mean() entrega el promedio de cada grupo.
    after: 2
tests:
  - files:
      tiempos.csv: |
        grupo,minutos
        control,32
        tratamiento,24
        control,28
        tratamiento,21
        control,35
        tratamiento,26
        control,30
        tratamiento,19
        control,33
        tratamiento,23
        control,29
        tratamiento,25
        control,31
        tratamiento,22
    figures: 1
    out: |
      grupo
      control        31.1
      tratamiento    22.9
      Name: minutos, dtype: float64
  - files:
      tiempos.csv: |
        grupo,minutos
        control,10
        control,12
        tratamiento,8
    hidden: true
    figures: 1
    out: |
      grupo
      control        11.0
      tratamiento     8.0
      Name: minutos, dtype: float64
check: tokens
---

En un estudio, un grupo de personas hizo una tarea de la forma habitual (`control`) y otro con una ayuda nueva (`tratamiento`). `tiempos.csv` tiene los minutos que demoró cada persona. Muestra el promedio de cada grupo con un decimal.

Después dibuja con plotnine un histograma de 5 intervalos por grupo, con los paneles uno debajo del otro para comparar los tiempos sobre el mismo eje, el título `Minutos por grupo` y `Minutos` y `Personas` como nombres de los ejes.

```csv file=tiempos.csv
grupo,minutos
control,32
tratamiento,24
control,28
tratamiento,21
control,35
tratamiento,26
control,30
tratamiento,19
control,33
tratamiento,23
control,29
tratamiento,25
control,31
tratamiento,22
```

Con ese archivo:

```output
grupo
control        31.1
tratamiento    22.9
Name: minutos, dtype: float64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, facet_wrap, labs

tiempos = pd.read_csv("tiempos.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, facet_wrap, labs

tiempos = pd.read_csv("tiempos.csv")
print(tiempos.groupby("grupo")["minutos"].mean().round(1))

p = (
    ggplot(tiempos, aes(x="minutos"))
    + geom_histogram(bins=5)
    + facet_wrap("grupo", ncol=1)
    + labs(title="Minutos por grupo", x="Minutos", y="Personas")
)
p.show()
```

<!-- explicacion -->
Uno debajo del otro, los dos histogramas comparten el eje x en la misma posición, y se ve directo que el de tratamiento está corrido hacia la izquierda. Lado a lado, habría que comparar los números de dos ejes distintos.

<!-- pasos -->
1. Agrupa y saca el promedio de los minutos, con un decimal.
2. Indica los datos, con los minutos en el eje x.
3. Suma el histograma, con 5 intervalos.
4. Separa por grupo, con los paneles en una sola columna.
5. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
Los paneles van uno debajo del otro, y no uno al lado del otro.

<!-- pregunta -->
```quiz
question: ¿Por qué conviene ponerlos uno debajo del otro?
options:
  - Porque caben más paneles
  - Porque los minutos quedan alineados
  - Porque las barras se ven más anchas
answer: 1
explain: Así se nota de inmediato qué grupo está más a la izquierda.
```
