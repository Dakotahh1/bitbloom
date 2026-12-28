---
title: El promedio de cada carrera
difficulty: media
minutes: 10
tags:
  - groupby
  - mean
  - idxmax
summary: Promedia por carrera, cuenta estudiantes y encuentra la carrera con mejor promedio.
hints:
  - Agrupa por carrera y calcula el promedio de la columna promedio con mean().
  - text: El resultado es una Series, así que idxmax() entrega la carrera con el promedio más alto.
    after: 2
tests:
  - files:
      curso.csv: |
        rol,nombre,carrera,promedio
        2101,Ana Rojas,Informática,5.8
        2102,Benjamín Soto,Industrial,3.9
        2103,Catalina Díaz,Informática,6.5
        2104,Diego Muñoz,Civil,4.1
        2105,Elena Pérez,Industrial,5.4
        2106,Felipe Vera,Civil,5.4
        2107,Gabriela Toro,Informática,4.7
        2108,Hugo Salinas,Civil,6.2
    out: |
      carrera
      Civil          5.23
      Industrial     4.65
      Informática    5.67
      Name: promedio, dtype: float64
      carrera
      Civil          3
      Industrial     2
      Informática    3
      dtype: int64
      Mejor carrera: Informática
  - files:
      curso.csv: |
        rol,nombre,carrera,promedio
        2201,Ignacia Lagos,Civil,6.6
        2202,Tomás Fuentes,Civil,5.0
    hidden: true
    out: |
      carrera
      Civil    5.8
      Name: promedio, dtype: float64
      carrera
      Civil    2
      dtype: int64
      Mejor carrera: Civil
check: tokens
---

Con `curso.csv`, muestra el promedio de cada carrera redondeado a dos decimales y cuántos estudiantes tiene cada una. Después muestra la carrera con el mejor promedio.

```csv file=curso.csv
rol,nombre,carrera,promedio
2101,Ana Rojas,Informática,5.8
2102,Benjamín Soto,Industrial,3.9
2103,Catalina Díaz,Informática,6.5
2104,Diego Muñoz,Civil,4.1
2105,Elena Pérez,Industrial,5.4
2106,Felipe Vera,Civil,5.4
2107,Gabriela Toro,Informática,4.7
2108,Hugo Salinas,Civil,6.2
```

Con ese archivo, la salida es:

```output
carrera
Civil          5.23
Industrial     4.65
Informática    5.67
Name: promedio, dtype: float64
carrera
Civil          3
Industrial     2
Informática    3
dtype: int64
Mejor carrera: Informática
```

<!-- plantilla -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv")
por_carrera = curso.groupby("carrera")["promedio"].mean()
print(por_carrera.round(2))
print(curso.groupby("carrera").size())
print("Mejor carrera:", por_carrera.idxmax())
```

<!-- explicacion -->
`mean` y `size` son dos cuentas sobre los mismos grupos. Conviene buscar el mejor sobre los promedios sin redondear: con dos decimales, dos carreras distintas podrían quedar empatadas.

<!-- pasos -->
1. Agrupa por carrera y saca el promedio de la columna de promedios.
2. Muéstralo con dos decimales.
3. Cuenta cuántas filas tiene cada carrera.
4. La mejor es la etiqueta del promedio más alto.

<!-- ojo -->
La mejor carrera se busca con los promedios completos, sin redondear.

<!-- pregunta -->
```quiz
question: Una carrera tiene dos estudiantes, con 4.0 y 6.0. Otra tiene uno, con 5.5. ¿Cuál tiene mejor promedio?
options:
  - La de dos
  - La de uno
  - Empatan
answer: 1
explain: El promedio de la primera es 5.0. No importa cuántos son.
```
