---
title: Lo que acompaña a la nota
difficulty: facil
minutes: 10
tags:
  - corr
  - idxmax
summary: Calcula la matriz de correlación y encuentra la variable más relacionada con la nota.
hints:
  - Con index_col="nombre", todas las columnas que quedan son numéricas y corr() las usa todas.
  - text: matriz["nota"] tiene la correlación de cada variable con la nota. Saca la propia nota con drop("nota").
    after: 2
  - text: La relación más fuerte puede ser negativa. abs() y luego idxmax() encuentran el nombre; el valor con signo lo sacas de la columna original.
    after: 3
tests:
  - files:
      curso.csv: |
        nombre,horas,celular,asistencia,nota
        Ana,6,2.0,0.92,5.8
        Benja,2,5.5,0.80,3.9
        Cata,8,1.5,0.98,6.5
        Diego,3,4.5,0.60,4.1
        Elena,5,3.0,0.88,5.4
        Felipe,7,3.5,0.74,5.2
        Gabi,4,2.5,0.95,6.1
        Hugo,1,6.0,0.70,3.4
    out: |2
                  horas  celular  asistencia  nota
      horas        1.00    -0.86        0.55  0.84
      celular     -0.86     1.00       -0.78 -0.98
      asistencia   0.55    -0.78        1.00  0.84
      nota         0.84    -0.98        0.84  1.00
      Más relacionada con la nota: celular (-0.98)
  - files:
      curso.csv: |
        nombre,horas,celular,asistencia,nota
        Iris,3,4.0,0.95,4.0
        Jaime,6,3.5,0.70,5.5
        Kiara,2,2.0,0.85,3.6
        Luis,8,5.0,0.90,6.6
        Mía,5,1.0,0.65,5.0
    hidden: true
    out: |2
                  horas  celular  asistencia  nota
      horas        1.00     0.50       -0.19  1.00
      celular      0.50     1.00        0.66  0.51
      asistencia  -0.19     0.66        1.00 -0.17
      nota         1.00     0.51       -0.17  1.00
      Más relacionada con la nota: horas (1.00)
check: tokens
---

`curso.csv` tiene, para cada estudiante, sus horas de estudio a la semana, sus horas diarias de celular, su asistencia y su nota. Muestra la matriz de correlación de las cuatro variables, redondeada a dos decimales. Después muestra cuál de las otras tres variables está más relacionada con la nota, sea la relación positiva o negativa, y su correlación con dos decimales.

```csv file=curso.csv
nombre,horas,celular,asistencia,nota
Ana,6,2.0,0.92,5.8
Benja,2,5.5,0.80,3.9
Cata,8,1.5,0.98,6.5
Diego,3,4.5,0.60,4.1
Elena,5,3.0,0.88,5.4
Felipe,7,3.5,0.74,5.2
Gabi,4,2.5,0.95,6.1
Hugo,1,6.0,0.70,3.4
```

Con ese archivo:

```output
            horas  celular  asistencia  nota
horas        1.00    -0.86        0.55  0.84
celular     -0.86     1.00       -0.78 -0.98
asistencia   0.55    -0.78        1.00  0.84
nota         0.84    -0.98        0.84  1.00
Más relacionada con la nota: celular (-0.98)
```

<!-- plantilla -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv", index_col="nombre")

```

<!-- solucion -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv", index_col="nombre")
matriz = curso.corr()
print(matriz.round(2))

con_nota = matriz["nota"].drop("nota")
mas_fuerte = con_nota.abs().idxmax()
print(f"Más relacionada con la nota: {mas_fuerte} ({con_nota[mas_fuerte]:.2f})")
```

<!-- explicacion -->
Una correlación de -0,9 es tan fuerte como una de 0,9: solo cambia la dirección. Por eso se compara el valor absoluto, y después se muestra el valor con su signo.

<!-- pasos -->
1. Pide la matriz de correlación de la tabla y muéstrala con dos decimales.
2. Toma la columna de la nota, y quítale la nota misma.
3. Busca la más fuerte sin mirar el signo.
4. Muestra su nombre y su correlación.

<!-- ojo -->
La nota tiene correlación 1 consigo misma, y esa no cuenta.

<!-- pregunta -->
```quiz
question: Con la nota, una variable tiene 0.6 y otra, -0.8. ¿Cuál está más relacionada?
options:
  - La de 0.6
  - La de -0.8
  - Las dos por igual
answer: 1
explain: Importa qué tan lejos de cero está, y no el signo.
```
