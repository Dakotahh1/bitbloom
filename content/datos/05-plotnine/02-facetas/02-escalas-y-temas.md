---
title: Escalas, temas y guardar
minutes: 14
---

Un gráfico para un informe necesita algo más que la geometría correcta: etiquetas claras, colores con sentido y un aspecto sobrio.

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

## Etiquetas

`labs` pone nombre a todo: `title`, `subtitle`, `caption` (una nota al pie, como la fuente de los datos), los ejes `x` e `y`, y el título de cada leyenda, por ejemplo `color` o `fill`.

## Escalas

Cada estética tiene una **escala** que traduce los datos a algo visual. Con las funciones `scale_...` la cambias:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs, scale_fill_manual, scale_y_continuous

curso = pd.read_csv("curso.csv")
promedios = curso.groupby("seccion")["nota"].mean().round(1).reset_index()
p = (
    ggplot(promedios, aes(x="seccion", y="nota", fill="seccion"))
    + geom_col(show_legend=False)
    + scale_fill_manual(values=["#2a9d8f", "#e9c46a", "#e76f51"])
    + scale_y_continuous(limits=(1, 7), breaks=[1, 2, 3, 4, 5, 6, 7])
    + labs(title="Nota promedio por sección", subtitle="Escala de 1 a 7", x="Sección", y="Nota", caption="Datos de ejemplo")
)
p.show()
```

- `scale_fill_manual(values=[...])` elige los colores de relleno, uno por grupo.
- `scale_y_continuous(limits=..., breaks=...)` fija el rango del eje y y sus marcas.
- `show_legend=False` quita la leyenda, que aquí sobra porque el eje x ya dice la sección.

```pip
idea: Cuidado con los límites de un eje. Si lo recortas, una diferencia chica se ve enorme.
question: Dos cursos tienen promedio 5.3 y 5.5, y el eje va de 5.2 a 5.6. ¿Qué parece a simple vista?
options:
  - Que son casi iguales
  - Que uno es mucho mejor que el otro
  - Que los dos están reprobados
answer: 1
explain: Con el eje de 1 a 7, la diferencia casi no se nota.
```

## Temas

Un **tema** cambia todo lo que no son datos: el fondo, la grilla, las fuentes. `theme_minimal()` y `theme_bw()` son dos de los más sobrios, y `theme(...)` ajusta detalles, como el tamaño de la figura en pulgadas:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point, labs, theme_minimal, theme

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota", color="seccion"))
    + geom_point(size=3)
    + labs(title="Horas y nota", color="Sección")
    + theme_minimal()
    + theme(figure_size=(6, 3.5))
)
p.show()
```

`coord_flip()` intercambia los ejes, y es una forma rápida de pasar a barras horizontales.

```pip
idea: Deja el tema para el final. Primero que el gráfico diga lo correcto, y después que se vea bien.
```

## Guardar

`p.save("archivo.png", dpi=150)` guarda el gráfico como imagen. Aquí aparece junto a los archivos que crea el programa:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, labs, theme_bw

curso = pd.read_csv("curso.csv")
p = ggplot(curso, aes(x="seccion", y="nota")) + geom_boxplot() + labs(title="Notas") + theme_bw()
p.save("notas.png", width=5, height=3.5, dpi=150, verbose=False)
```

`width` y `height` van en pulgadas, y `verbose=False` evita el mensaje que plotnine muestra al guardar.

```quiz
question: Quieres que todas las barras sean del mismo color verde. ¿Qué escribes?
options:
  - "geom_col(fill=\"green\")"
  - "aes(fill=\"green\")"
  - "scale_fill_manual(values=[\"green\"])"
answer: 0
explain: Un color fijo para todos va como argumento de la geometría. aes(fill="green") buscaría una columna, y las escalas traducen columnas asignadas a colores.
```
