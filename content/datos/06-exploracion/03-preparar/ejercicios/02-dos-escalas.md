---
title: Dos escalas distintas
difficulty: media
minutes: 12
tags:
  - zscore
  - mean
  - std
summary: Estandariza dos evaluaciones con escalas distintas para compararlas.
hints:
  - Con index_col="estudiante", (notas - notas.mean()) / notas.std() estandariza las dos columnas de una vez.
  - text: El índice es el promedio de cada fila. mean(axis=1) promedia a lo ancho, entre columnas.
    after: 2
tests:
  - files:
      evaluaciones.csv: |
        estudiante,certamen,quiz
        Abril,5.5,14
        Bastián,4.2,18
        Constanza,6.4,11
        Damián,3.8,9
        Emilia,5.1,16
    out: |2
                  certamen  quiz  indice
      estudiante
      Emilia          0.10  0.66    0.38
      Constanza       1.35 -0.71    0.32
      Abril           0.48  0.11    0.30
      Bastián        -0.77  1.21    0.22
      Damián         -1.16 -1.26   -1.21
      Mejor índice: Emilia
  - files:
      evaluaciones.csv: |
        estudiante,certamen,quiz
        Félix,6.0,10
        Gala,4.0,20
        Hernán,5.0,15
    hidden: true
    out: |2
                  certamen  quiz  indice
      estudiante
      Félix            1.0  -1.0     0.0
      Gala            -1.0   1.0     0.0
      Hernán           0.0   0.0     0.0
      Mejor índice: Félix
check: tokens
---

`evaluaciones.csv` tiene la nota de un certamen, de 1 a 7, y el puntaje de un quiz, de 0 a 20. Para combinarlas sin que pese más la de números más grandes, estandariza las dos columnas y agrega una columna `indice` con el promedio de los dos puntajes z de cada estudiante. Muestra la tabla estandarizada, redondeada a dos decimales y ordenada por `indice` de mayor a menor. Después muestra quién tiene el mejor índice.

```csv file=evaluaciones.csv
estudiante,certamen,quiz
Abril,5.5,14
Bastián,4.2,18
Constanza,6.4,11
Damián,3.8,9
Emilia,5.1,16
```

Con ese archivo:

```output
            certamen  quiz  indice
estudiante
Emilia          0.10  0.66    0.38
Constanza       1.35 -0.71    0.32
Abril           0.48  0.11    0.30
Bastián        -0.77  1.21    0.22
Damián         -1.16 -1.26   -1.21
Mejor índice: Emilia
```

<!-- plantilla -->
```python
import pandas as pd

notas = pd.read_csv("evaluaciones.csv", index_col="estudiante")

```

<!-- solucion -->
```python
import pandas as pd

notas = pd.read_csv("evaluaciones.csv", index_col="estudiante")
z = (notas - notas.mean()) / notas.std()
z["indice"] = z.mean(axis=1)
z = z.sort_values("indice", ascending=False)
print(z.round(2))
print("Mejor índice:", z["indice"].idxmax())
```

<!-- explicacion -->
Un 5,5 y un 14 no se pueden sumar tal cual: el quiz tiene una escala casi tres veces más grande y dominaría el resultado. Estandarizados, los dos dicen lo mismo en la misma unidad: cuántas desviaciones está cada estudiante sobre o bajo el promedio del curso.

<!-- pasos -->
1. Réstale a la tabla el promedio de cada columna y divide por su desviación.
2. Crea la columna del índice con el promedio de cada fila, hacia el lado.
3. Ordena por el índice, de mayor a menor.
4. Muestra la tabla con dos decimales y el nombre del primero.

<!-- ojo -->
Se redondea solo al mostrar: el índice se calcula con los números completos.

<!-- pregunta -->
```quiz
question: Ya estandarizados, alguien tiene 1.0 en el certamen y -0.4 en el quiz. ¿Cuál es su índice?
options:
  - "0.60"
  - "0.30"
  - "1.40"
answer: 1
explain: "Es el promedio de los dos: 0.6 entre 2."
```
