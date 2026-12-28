---
title: Estudiantes por carrera
difficulty: facil
minutes: 8
tags:
  - geom_bar
  - value_counts
summary: Cuenta los inscritos de cada carrera y grafícalos con geom_bar.
hints:
  - 'geom_bar() cuenta las filas por sí solo: en aes basta con x="carrera".'
  - text: Para mostrar las cuentas con números, usa value_counts() sobre la columna carrera.
    after: 2
tests:
  - files:
      inscritos.csv: |
        nombre,carrera
        Ana,Informática
        Bruno,Civil
        Carla,Informática
        Diego,Eléctrica
        Elena,Civil
        Fabián,Informática
        Gloria,Química
        Hugo,Civil
        Isa,Informática
        Juan,Eléctrica
        Karen,Civil
        Lucas,Informática
    figures: 1
    out: |
      carrera
      Informática    5
      Civil          4
      Eléctrica      2
      Química        1
      Name: count, dtype: int64
  - files:
      inscritos.csv: |
        nombre,carrera
        Lía,Química
        Max,Química
        Noa,Civil
    hidden: true
    figures: 1
    out: |
      carrera
      Química    2
      Civil      1
      Name: count, dtype: int64
check: tokens
---

`inscritos.csv` tiene los estudiantes inscritos en un taller y su carrera. Muestra cuántos hay de cada carrera, de más a menos. Después dibuja con plotnine un gráfico de barras con una barra por carrera, el título `Estudiantes por carrera` y `Carrera` y `Estudiantes` como nombres de los ejes.

```csv file=inscritos.csv
nombre,carrera
Ana,Informática
Bruno,Civil
Carla,Informática
Diego,Eléctrica
Elena,Civil
Fabián,Informática
Gloria,Química
Hugo,Civil
Isa,Informática
Juan,Eléctrica
Karen,Civil
Lucas,Informática
```

Con ese archivo:

```output
carrera
Informática    5
Civil          4
Eléctrica      2
Química        1
Name: count, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_bar, labs

inscritos = pd.read_csv("inscritos.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_bar, labs

inscritos = pd.read_csv("inscritos.csv")
print(inscritos["carrera"].value_counts())

p = ggplot(inscritos, aes(x="carrera")) + geom_bar() + labs(title="Estudiantes por carrera", x="Carrera", y="Estudiantes")
p.show()
```

<!-- explicacion -->
`geom_bar` hace la cuenta por su cuenta, sobre la tabla original. Si ya tienes una tabla con las cuentas, el que corresponde es `geom_col`, que usa la columna `y` tal como viene.

<!-- pasos -->
1. Cuenta cuántas filas hay de cada carrera y muéstralo.
2. Para el gráfico usa la tabla original.
3. Elige la geometría que cuenta filas, con la carrera en el eje x.
4. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
En el archivo hay una fila por estudiante, y no una por carrera.

<!-- pregunta -->
```quiz
question: Se inscriben dos personas más de Química. ¿Qué altura tendría su barra?
options:
  - "1"
  - "2"
  - "3"
answer: 2
explain: Había una, y se suman dos.
```
