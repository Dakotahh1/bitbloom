---
title: Puntajes estandarizados
difficulty: dificil
minutes: 15
tags:
  - broadcasting
  - axis
  - std
summary: Compara pruebas con escalas distintas usando puntajes estandarizados.
hints:
  - Con axis=0, mean y std entregan un valor por prueba. Por broadcasting, (tabla - promedios) / desviaciones estandariza cada columna.
  - text: La suma de los puntajes de cada estudiante es sum(axis=1), y argmax dice quién tiene la mayor.
    after: 2
tests:
  - in: |
      4
      80 5.5 14
      65 6.2 11
      92 4.8 17
      70 6.8 12
    out: |
      [[ 0.31 -0.43  0.22]
       [-1.14  0.5  -1.09]
       [ 1.48 -1.37  1.53]
       [-0.65  1.3  -0.65]]
      Suma por estudiante: [0.1, -1.73, 1.64, -0.01]
      Mejor estudiante: 3
  - in: |
      2
      10 1 5
      20 2 3
    hidden: true
    out: |
      [[-1. -1.  1.]
       [ 1.  1. -1.]]
      Suma por estudiante: [-1.0, 1.0]
      Mejor estudiante: 2
  - in: |
      3
      50 4.0 10
      60 5.0 12
      70 6.0 8
    hidden: true
    out: |
      [[-1.22 -1.22  0.  ]
       [ 0.    0.    1.22]
       [ 1.22  1.22 -1.22]]
      Suma por estudiante: [-2.45, 1.22, 1.22]
      Mejor estudiante: 2
---

La primera línea trae la cantidad de estudiantes, y cada línea siguiente sus puntajes en tres pruebas con escalas distintas: la primera es de 0 a 100, la segunda de 1 a 7 y la tercera de 0 a 20. Para compararlas, estandariza cada prueba: a cada puntaje réstale el promedio de su prueba y divídelo por la desviación estándar de esa prueba. Usa `std()` de NumPy tal como viene.

Muestra la tabla estandarizada con dos decimales, la suma de los puntajes estandarizados de cada estudiante, también con dos decimales, y el número del estudiante con la mayor suma, contando desde 1.

Con la entrada:

```
4
80 5.5 14
65 6.2 11
92 4.8 17
70 6.8 12
```

```output
[[ 0.31 -0.43  0.22]
 [-1.14  0.5  -1.09]
 [ 1.48 -1.37  1.53]
 [-0.65  1.3  -0.65]]
Suma por estudiante: [0.1, -1.73, 1.64, -0.01]
Mejor estudiante: 3
```

<!-- plantilla -->
```python
import numpy as np

n = int(input())
tabla = np.array([input().split() for _ in range(n)], dtype=float)

```

<!-- solucion -->
```python
import numpy as np

n = int(input())
tabla = np.array([input().split() for _ in range(n)], dtype=float)

z = (tabla - tabla.mean(axis=0)) / tabla.std(axis=0)
print(z.round(2))
suma = z.sum(axis=1)
print("Suma por estudiante:", suma.round(2).tolist())
print("Mejor estudiante:", suma.argmax() + 1)
```

<!-- explicacion -->
Un 92 de 100 y un 6.8 de 7 no se pueden sumar tal cual. Después de estandarizar, cada puntaje dice cuántas desviaciones está sobre o bajo el promedio de su prueba, y ahí sí se comparan. `tabla.mean(axis=0)` tiene forma `(3,)`, así que el broadcasting la resta fila por fila.

<!-- pasos -->
1. La tabla tiene una fila por estudiante y una columna por prueba.
2. Calcula el promedio y la desviación de cada columna.
3. Réstale a la tabla los promedios y divide por las desviaciones: cada columna usa los suyos.
4. Muestra la tabla con dos decimales.
5. Suma hacia el lado para tener el total de cada estudiante, y busca la posición del mayor.

<!-- ojo -->
Las sumas se hacen con los valores completos, y se redondean recién al mostrarlas.

<!-- pregunta -->
```quiz
question: Alguien saca justo el promedio en una prueba. ¿Cuál es su puntaje estandarizado?
options:
  - El mismo promedio
  - "0"
  - "1"
answer: 1
explain: Se le resta el promedio, así que no queda nada.
```
