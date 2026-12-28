---
title: Sede y turno
difficulty: media
minutes: 12
tags:
  - facet_grid
  - crosstab
summary: Cruza dos variables en una rejilla de paneles.
hints:
  - pd.crosstab(atenciones["turno"], atenciones["sede"]) cuenta las atenciones de cada combinación.
  - text: facet_grid("turno ~ sede") pone los turnos en las filas y las sedes en las columnas.
    after: 2
tests:
  - files:
      atenciones.csv: |
        sede,turno,espera,satisfaccion
        Viña,mañana,5,6.5
        Viña,mañana,9,6.0
        Viña,tarde,14,5.1
        Viña,tarde,18,4.6
        Valparaíso,mañana,7,6.2
        Valparaíso,mañana,11,5.8
        Valparaíso,tarde,20,4.2
        Valparaíso,tarde,16,4.9
        Viña,mañana,6,6.6
        Valparaíso,tarde,22,3.9
    figures: 1
    out: |
      sede    Valparaíso  Viña
      turno
      mañana           2     3
      tarde            3     2
      turno
      mañana    6.2
      tarde     4.5
      Name: satisfaccion, dtype: float64
  - files:
      atenciones.csv: |
        sede,turno,espera,satisfaccion
        A,día,5,6.0
        A,noche,9,5.0
        B,día,7,6.5
        B,noche,12,4.5
    hidden: true
    figures: 1
    out: |
      sede   A  B
      turno
      día    1  1
      noche  1  1
      turno
      día      6.2
      noche    4.8
      Name: satisfaccion, dtype: float64
check: tokens
---

`atenciones.csv` tiene la espera en minutos y la satisfacción, de 1 a 7, de cada atención en dos sedes y dos turnos. Muestra cuántas atenciones hubo en cada combinación de turno y sede, con los turnos en las filas, y la satisfacción promedio de cada turno con un decimal.

Después dibuja con plotnine la satisfacción según la espera, con un panel para cada combinación: los turnos en las filas de la rejilla y las sedes en las columnas. Usa el título `Espera y satisfacción` y `Minutos de espera` y `Satisfacción` como nombres de los ejes.

```csv file=atenciones.csv
sede,turno,espera,satisfaccion
Viña,mañana,5,6.5
Viña,mañana,9,6.0
Viña,tarde,14,5.1
Viña,tarde,18,4.6
Valparaíso,mañana,7,6.2
Valparaíso,mañana,11,5.8
Valparaíso,tarde,20,4.2
Valparaíso,tarde,16,4.9
Viña,mañana,6,6.6
Valparaíso,tarde,22,3.9
```

Con ese archivo:

```output
sede    Valparaíso  Viña
turno
mañana           2     3
tarde            3     2
turno
mañana    6.2
tarde     4.5
Name: satisfaccion, dtype: float64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_grid, labs

atenciones = pd.read_csv("atenciones.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_grid, labs

atenciones = pd.read_csv("atenciones.csv")
print(pd.crosstab(atenciones["turno"], atenciones["sede"]))
print(atenciones.groupby("turno")["satisfaccion"].mean().round(1))

p = (
    ggplot(atenciones, aes(x="espera", y="satisfaccion"))
    + geom_point()
    + facet_grid("turno ~ sede")
    + labs(title="Espera y satisfacción", x="Minutos de espera", y="Satisfacción")
)
p.show()
```

<!-- explicacion -->
En `facet_grid("turno ~ sede")`, lo que va antes de `~` define las filas y lo que va después las columnas, igual que en la tabla de `crosstab`. Así el gráfico y la tabla se leen en el mismo orden.

<!-- pasos -->
1. Cuenta las combinaciones de turno y sede, con los turnos en las filas.
2. Agrupa por turno y saca el promedio de la satisfacción, con un decimal.
3. Dibuja los puntos: la espera en el eje x y la satisfacción en el eje y.
4. Arma la rejilla de paneles: primero lo que va en las filas y después lo que va en las columnas.
5. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
El promedio es por turno, y no por cada combinación.

<!-- pregunta -->
```quiz
question: ¿Cuántos paneles tiene la rejilla?
options:
  - "2"
  - "4"
  - "10"
answer: 1
explain: Dos turnos por dos sedes.
```
