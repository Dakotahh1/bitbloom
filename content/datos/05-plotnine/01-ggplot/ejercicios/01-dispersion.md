---
title: Horas y notas
difficulty: facil
minutes: 8
tags:
  - ggplot
  - geom_point
  - labs
summary: Dibuja con plotnine la relación entre horas de estudio y nota.
hints:
  - La estructura es (ggplot(curso, aes(x="horas", y="nota")) + geom_point() + labs(...)).show()
  - text: Para el color por sección, agrega color="seccion" dentro de aes.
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
      Estudiantes: 12
      Nota promedio: 5.17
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
      Estudiantes: 5
      Nota promedio: 5.18
---

Con `curso.csv`, dibuja con plotnine un gráfico de dispersión con las horas de estudio en el eje x y la nota en el eje y, con cada punto coloreado según su sección y un título. Muéstralo con `show()`. Después muestra cuántos estudiantes hay y la nota promedio con dos decimales.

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
Estudiantes: 12
Nota promedio: 5.17
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, labs

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_point, labs

curso = pd.read_csv("curso.csv")
p = (
    ggplot(curso, aes(x="horas", y="nota", color="seccion"))
    + geom_point(size=3)
    + labs(title="Horas de estudio y nota", x="Horas a la semana", y="Nota")
)
p.show()

print("Estudiantes:", len(curso))
print(f"Nota promedio: {curso['nota'].mean():.2f}")
```

<!-- explicacion -->
`color="seccion"` va dentro de `aes` porque el color depende de los datos. plotnine arma la leyenda solo. Un gráfico de plotnine no se dibuja hasta que llamas a `show()`: si lo dejas sin mostrar, la comprobación no lo encuentra.

<!-- pasos -->
1. Di qué datos usas y qué columna va en cada propiedad: los dos ejes y el color.
2. Súmale la capa de puntos.
3. Súmale el título y muéstralo.
4. Cuenta las filas y saca el promedio de las notas, con dos decimales.

<!-- ojo -->
El color depende de una columna, la sección. No es un color fijo.

<!-- pregunta -->
```quiz
question: ¿Cuántos colores distintos tiene el gráfico?
options:
  - "1"
  - "3"
  - "12"
answer: 1
explain: Uno por sección.
```
