---
title: Facetas
minutes: 12
---

Cuando un gráfico mezcla varios grupos, a veces se entiende mejor separado en paneles pequeños, uno por grupo, con los mismos ejes. En la gramática de gráficos, esos paneles se llaman **facetas**.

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

`facet_wrap("columna")` arma un panel por cada valor de la columna:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_wrap, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota"))
    + geom_point(color="teal", size=2.5)
    + facet_wrap("seccion")
    + labs(title="Horas y nota por sección")
)
p.show()
```

Todos los paneles comparten los ejes, así que se pueden comparar de un vistazo. Si los grupos tienen rangos muy distintos, `facet_wrap("seccion", scales="free_y")` deja que cada panel ajuste su eje y, a costa de que la comparación ya no sea directa.

```pip
idea: Comparar es fácil cuando todo está en la misma escala. Si la cambias entre paneles, avísalo en el gráfico.
question: Con scales="free_y", la barra de un panel se ve más alta que la de otro. ¿Vale más?
options:
  - Sí, siempre
  - No se sabe sin mirar los números de cada eje
  - Solo si tienen el mismo color
answer: 1
explain: Cada panel tiene su propia escala, y las alturas ya no se comparan a simple vista.
```

`ncol` y `nrow` fijan cuántas columnas o filas de paneles hay: con `facet_wrap("seccion", ncol=1)` quedan uno debajo del otro.

## Dos variables: facet_grid

`facet_grid("filas ~ columnas")` cruza dos variables: una define las filas de paneles y la otra las columnas.

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point, facet_grid

curso = pd.read_csv("curso.csv")
curso["asiste"] = curso["asistencia"].ge(0.8).map({True: "asiste", False: "falta"})
(ggplot(curso, aes(x="horas", y="nota")) + geom_point() + facet_grid("asiste ~ seccion")).show()
```

`ge(0.8)` es la comparación `>= 0.8` escrita como método, y `map` cambia cada `True` y `False` por el texto que le indicas.

## Facetas o colores

Las facetas y el color resuelven el mismo problema de dos formas. Con pocos grupos y pocos puntos, el color en un solo gráfico basta. Con muchos puntos que se tapan entre sí, o con más de cuatro o cinco grupos, las facetas se leen mejor.

```pip
idea: Si dudas, prueba las dos formas y quédate con la que responde tu pregunta de una sola mirada.
```

```quiz
question: ¿Qué arma facet_wrap("comuna") en un gráfico de una encuesta con 6 comunas?
options:
  - 6 paneles, uno por comuna, con los mismos ejes
  - Un gráfico con 6 colores
  - Un gráfico de barras con 6 barras
answer: 0
explain: facet_wrap separa los datos en un panel por cada valor de la columna, y todos los paneles usan la misma escala.
```
