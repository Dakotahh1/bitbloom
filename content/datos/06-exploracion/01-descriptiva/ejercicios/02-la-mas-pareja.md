---
title: La sección más pareja
difficulty: media
minutes: 10
tags:
  - std
  - groupby
  - agg
summary: Resume cada sección con su promedio y su desviación estándar.
hints:
  - notas.groupby("seccion")["nota"].agg(promedio="mean", desviacion="std") arma la tabla con dos columnas.
  - text: La sección más pareja es la de menor desviación. idxmin() entrega su nombre.
    after: 2
tests:
  - files:
      notas.csv: |
        seccion,nota
        A,4.8
        A,5.0
        A,5.1
        A,5.2
        A,4.9
        A,5.0
        B,2.5
        B,6.9
        B,4.0
        B,7.0
        B,3.1
        B,6.5
        C,3.9
        C,4.5
        C,5.8
        C,6.1
        C,4.2
        C,5.5
    out: |2
               promedio  desviacion
      seccion
      A             5.0        0.14
      B             5.0        2.04
      C             5.0        0.92
      Más pareja: A
  - files:
      notas.csv: |
        seccion,nota
        X,6.0
        X,6.2
        Y,3.0
        Y,7.0
        Z,5.0
        Z,5.1
    hidden: true
    out: |2
               promedio  desviacion
      seccion
      X            6.10        0.14
      Y            5.00        2.83
      Z            5.05        0.07
      Más pareja: Z
check: tokens
---

`notas.csv` tiene las notas de tres secciones. Muestra una tabla con el promedio y la desviación estándar de cada sección, en columnas llamadas `promedio` y `desviacion`, redondeadas a dos decimales. Después muestra cuál es la sección más pareja, la de menor desviación.

```csv file=notas.csv
seccion,nota
A,4.8
A,5.0
A,5.1
A,5.2
A,4.9
A,5.0
B,2.5
B,6.9
B,4.0
B,7.0
B,3.1
B,6.5
C,3.9
C,4.5
C,5.8
C,6.1
C,4.2
C,5.5
```

Con ese archivo:

```output
         promedio  desviacion
seccion
A             5.0        0.14
B             5.0        2.04
C             5.0        0.92
Más pareja: A
```

<!-- plantilla -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")

```

<!-- solucion -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")
resumen = notas.groupby("seccion")["nota"].agg(promedio="mean", desviacion="std").round(2)
print(resumen)
print("Más pareja:", resumen["desviacion"].idxmin())
```

<!-- explicacion -->
Las tres secciones tienen el mismo promedio, y aun así son muy distintas: en la B hay notas de 2,5 y de 7,0. El promedio solo no lo muestra; la desviación sí.

<!-- pasos -->
1. Agrupa por sección y toma la nota.
2. Pide dos resúmenes con nombre: el promedio y la desviación estándar.
3. Redondea la tabla y muéstrala.
4. La más pareja es la etiqueta de la menor desviación.

<!-- ojo -->
La columna se llama «desviacion», sin tilde.

<!-- pregunta -->
```quiz
question: Una sección tiene desviación 0.3 y otra, 1.8. ¿Cuál es más pareja?
options:
  - La de 0.3
  - La de 1.8
  - Depende del promedio
answer: 0
explain: Sus notas están más cerca unas de otras.
```
