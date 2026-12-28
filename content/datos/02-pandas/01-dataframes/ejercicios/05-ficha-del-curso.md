---
title: Ficha del curso
difficulty: facil
minutes: 8
tags:
  - shape
  - columns
  - idxmax
summary: Describe una tabla de notas y encuentra a quién le fue mejor.
hints:
  - curso.shape[0] es la cantidad de filas, y curso.columns.tolist() entrega los nombres de las columnas.
  - text: idxmax entrega la etiqueta de la fila con la nota más alta. Con esa etiqueta, curso["nombre"][etiqueta] da el nombre.
    after: 2
tests:
  - files:
      curso.csv: |
        nombre,nota,asistencia
        Ana,5.8,0.92
        Benja,4.1,0.75
        Cata,6.5,0.98
        Diego,3.6,0.61
        Elena,5.2,0.88
    out: |
      Estudiantes: 5
      Columnas: ['nombre', 'nota', 'asistencia']
      Promedio de notas: 5.04
      Mejor nota: Cata (6.5)
      Menor asistencia: Diego (0.61)
  - files:
      curso.csv: |
        nombre,nota,asistencia
        Iván,4.4,0.81
        Julia,6.9,0.70
    hidden: true
    out: |
      Estudiantes: 2
      Columnas: ['nombre', 'nota', 'asistencia']
      Promedio de notas: 5.65
      Mejor nota: Julia (6.9)
      Menor asistencia: Julia (0.7)
---

`curso.csv` tiene el nombre, la nota y la asistencia de cada estudiante de un curso. Muestra cuántos estudiantes hay, los nombres de las columnas como lista y el promedio de las notas con dos decimales. Después muestra quién tiene la mejor nota y quién la menor asistencia, cada uno con su valor.

```csv file=curso.csv
nombre,nota,asistencia
Ana,5.8,0.92
Benja,4.1,0.75
Cata,6.5,0.98
Diego,3.6,0.61
Elena,5.2,0.88
```

Con ese archivo:

```output
Estudiantes: 5
Columnas: ['nombre', 'nota', 'asistencia']
Promedio de notas: 5.04
Mejor nota: Cata (6.5)
Menor asistencia: Diego (0.61)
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
print("Estudiantes:", curso.shape[0])
print("Columnas:", curso.columns.tolist())
print(f"Promedio de notas: {curso['nota'].mean():.2f}")

mejor = curso["nota"].idxmax()
print(f"Mejor nota: {curso['nombre'][mejor]} ({curso['nota'][mejor]})")
menor = curso["asistencia"].idxmin()
print(f"Menor asistencia: {curso['nombre'][menor]} ({curso['asistencia'][menor]})")
```

<!-- explicacion -->
Cada columna de un DataFrame es una Series que comparte el índice de la tabla. Por eso la etiqueta que entrega `idxmax` en la columna `nota` sirve para buscar el nombre de la misma fila en la columna `nombre`.

<!-- pasos -->
1. Cuántos estudiantes hay son las filas de la tabla.
2. Los nombres de las columnas se pueden pasar a una lista.
3. El promedio sale de la columna de las notas.
4. Pide en qué fila está la mejor nota. Con esa fila busca el nombre y la nota.
5. Haz lo mismo con la menor asistencia.

<!-- ojo -->
El promedio lleva dos decimales. Los otros valores se muestran como vienen en el archivo.

<!-- pregunta -->
```quiz
question: Si Cata tuviera un 5.0, ¿quién tendría la mejor nota?
options:
  - Elena
  - Ana
  - Cata
answer: 1
explain: La nota más alta pasaría a ser 5.8, la de Ana.
```
