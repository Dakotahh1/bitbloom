---
title: Las geometrías más usadas
minutes: 16
---

Cambiar de gráfico en plotnine es cambiar de geometría. Los datos y las estéticas se mantienen.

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

## Barras: geom_col y geom_bar

Hay dos geometrías de barras, y la diferencia importa:

- `geom_col` dibuja barras cuya altura **ya está en los datos**, en la columna `y`.
- `geom_bar` **cuenta filas**: recibe solo `x` y la altura es cuántas filas hay de cada valor.

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_bar, labs

curso = pd.read_csv("curso.csv")
(ggplot(curso, aes(x="seccion")) + geom_bar() + labs(title="Estudiantes por sección")).show()
```

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs

curso = pd.read_csv("curso.csv")
promedios = curso.groupby("seccion")["nota"].mean().reset_index()
p = ggplot(promedios, aes(x="seccion", y="nota")) + geom_col(fill="seagreen") + labs(title="Nota promedio")
p.show()
```

Fíjate en el `reset_index()`: plotnine trabaja con columnas, así que el resultado de un `groupby` debe volver a ser una tabla antes de graficarlo.

## Distribuciones: geom_histogram y geom_boxplot

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_histogram, labs

curso = pd.read_csv("curso.csv")
p = ggplot(curso, aes(x="nota")) + geom_histogram(bins=5, fill="slateblue", color="white") + labs(title="Notas")
p.show()
```

Con `geom_boxplot`, una variable categórica en `x` arma una caja por grupo:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_boxplot, labs

curso = pd.read_csv("curso.csv")
(ggplot(curso, aes(x="seccion", y="nota")) + geom_boxplot() + labs(title="Notas por sección")).show()
```

```pip
idea: "Prueba a cambiar solo la geometría: con geom_point en vez de geom_boxplot ves cada dato, y no el resumen."
question: ¿Cuántas cajas tiene este gráfico?
options:
  - "1"
  - "3"
  - "12"
answer: 1
explain: Una por sección.
```

## Tendencias: geom_smooth

`geom_smooth(method="lm")` agrega la recta que mejor se ajusta a los puntos, con una banda que muestra la incertidumbre de esa recta:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point, geom_smooth, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota"))
    + geom_point()
    + geom_smooth(method="lm")
    + labs(title="Más horas, mejor nota", x="Horas a la semana", y="Nota")
)
p.show()
```

> [!WARNING]
> Si quieres una recta, pide siempre `method="lm"`. Sin él, plotnine dibuja una curva suavizada (`lowess`) que se dobla para seguir a los puntos, no tiene banda y deja un aviso en la consola.

`lm` viene de *linear model*: es la misma recta de la regresión lineal. La banda gris se puede quitar con `se=False`.

```pip
idea: Una recta siempre se puede dibujar. Antes de creerle, mira si los puntos de verdad la siguen.
question: Los puntos forman una U. ¿Qué tan bien los describe la recta?
options:
  - Muy bien, porque hay una relación
  - Mal, porque una recta no se dobla
  - Depende de cuántos puntos haya
answer: 1
explain: Hay una relación, pero no es una línea recta.
```

| Geometría | Para |
| --- | --- |
| `geom_point` | dispersión |
| `geom_line` | evolución en el tiempo |
| `geom_col` | barras con la altura dada |
| `geom_bar` | barras que cuentan filas |
| `geom_histogram` | la distribución de una variable |
| `geom_boxplot` | comparar distribuciones entre grupos |
| `geom_smooth` | la tendencia de una nube de puntos |

```quiz
question: Tienes una tabla con una fila por estudiante y quieres un gráfico con cuántos estudiantes hay por carrera. ¿Qué geometría usas?
options:
  - geom_bar(), con la carrera en x
  - geom_col(), con la carrera en x
  - geom_histogram(), con la carrera en x
answer: 0
explain: geom_bar cuenta las filas de cada valor de x. geom_col necesita la altura ya calculada en y, y geom_histogram es para variables numéricas.
```
