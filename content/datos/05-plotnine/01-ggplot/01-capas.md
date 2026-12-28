---
title: Un gráfico por capas
minutes: 16
---

Con matplotlib das órdenes: dibuja esta línea, pon este título. **plotnine** propone otra forma de pensar, la **gramática de gráficos**: describes el gráfico como una combinación de piezas y la librería se encarga de dibujarlo. La idea viene del libro *The Grammar of Graphics*, de Leland Wilkinson, y se hizo popular con `ggplot2`, la librería de gráficos más usada del lenguaje R. plotnine la trae a Python con casi la misma sintaxis.

Un gráfico se arma con tres piezas:

1. **Datos**: un DataFrame.
2. **Estéticas** (`aes`): qué columna va en cada propiedad visual del gráfico, como el eje x, el eje y o el color.
3. **Geometrías** (`geom_...`): con qué forma se dibujan los datos, como puntos, líneas o barras.

Los ejemplos de esta lección usan este archivo:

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

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota"))
    + geom_point()
    + labs(title="Horas de estudio y nota", x="Horas a la semana", y="Nota")
)
p.show()
```

Las piezas se suman con `+`, y cada suma agrega una capa. Los paréntesis alrededor permiten escribir una capa por línea. `p.show()` dibuja el gráfico; en un cuaderno de Jupyter o Colab también aparece si el gráfico es lo último de la celda.

```pip
idea: "Léelo como una frase: con estos datos, pon las horas en x y la nota en y, y dibújalos como puntos."
question: ¿Qué sale si escribes solo ggplot(curso, aes(x="horas", y="nota")), sin nada más?
options:
  - Los puntos
  - Los ejes, sin ningún dato
  - Una línea
answer: 1
explain: "Falta decir con qué forma se dibujan: eso lo pone la geometría."
```

> [!NOTE]
> Muchos tutoriales empiezan con `from plotnine import *`, que trae todo de una vez. Funciona, pero importar solo lo que usas deja claro de dónde sale cada nombre.

## Asignar o fijar

Dentro de `aes`, una propiedad visual se **asigna** a una columna: el color de cada punto depende de su sección, y plotnine agrega la leyenda.

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_point

curso = pd.read_csv("curso.csv")
(ggplot(curso, aes(x="horas", y="nota", color="seccion")) + geom_point(size=3)).show()
```

Fuera de `aes`, como argumento de la geometría, la propiedad se **fija**: `geom_point(size=3)` hace todos los puntos del mismo tamaño. Confundir las dos es el error más común:

- `aes(color="seccion")`: el color cambia según la columna `seccion`.
- `geom_point(color="steelblue")`: todos los puntos son azules.

Algunas estéticas: `x`, `y`, `color` (el borde o la línea), `fill` (el relleno), `size`, `shape` y `alpha` (la transparencia).

## Varias capas

Cada geometría es una capa, y se dibujan en orden. Una línea con un punto en cada dato son dos capas sobre los mismos datos:

```python run
import pandas as pd
from plotnine import ggplot, aes, geom_line, geom_point, labs

ventas = pd.DataFrame({
    "mes": [1, 2, 3, 4, 5, 6],
    "monto": [120, 95, 140, 160, 152, 171],
})
p = (
    ggplot(ventas, aes(x="mes", y="monto"))
    + geom_line(color="gray")
    + geom_point(size=3, color="darkorange")
    + labs(title="Ventas del semestre", y="Millones de pesos")
)
p.show()
```

Como `aes` va en `ggplot(...)`, todas las capas lo comparten. Una capa también puede tener su propio `aes`, por ejemplo `geom_point(aes(color="seccion"))`.

```pip
idea: Dentro de aes van nombres de columnas. Afuera van valores fijos, como un tamaño o un color igual para todos.
```

```quiz
question: ¿Qué hace geom_point(aes(color="seccion"))?
options:
  - Pinta cada punto según el valor de su columna seccion
  - Pinta todos los puntos de un color llamado seccion
  - Agrega una columna seccion a los datos
answer: 0
explain: Dentro de aes, color se asigna a una columna. Para fijar un color para todos se escribe fuera de aes, como geom_point(color="red").
```
