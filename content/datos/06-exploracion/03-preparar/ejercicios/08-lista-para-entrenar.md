---
title: Lista para entrenar
difficulty: dificil
minutes: 18
tags:
  - fillna
  - escalar
  - map
  - get_dummies
summary: Prepara una tabla de postulantes, paso por paso, para un modelo.
hints:
  - 'Rellena la edad con la mediana antes de escalar: con un NaN, el mínimo y el máximo se calculan igual, pero esa fila queda sin valor.'
  - text: Al final, pd.get_dummies(tabla, columns=["comuna"], dtype=int) cambia la columna comuna por sus indicadoras.
    after: 2
tests:
  - files:
      postulantes.csv: |
        id,edad,ingles,comuna,puntaje
        1,24,intermedio,Viña,640
        2,,básico,Valparaíso,580
        3,31,avanzado,Viña,720
        4,28,intermedio,Quilpué,610
        5,22,básico,Valparaíso,550
        6,35,avanzado,Quilpué,690
    out: |2
         id  edad  ingles  puntaje  comuna_Quilpué  comuna_Valparaíso  comuna_Viña
      0   1  0.15       1     0.53               0                  0            1
      1   2  0.46       0     0.18               0                  1            0
      2   3  0.69       2     1.00               0                  0            1
      3   4  0.46       1     0.35               1                  0            0
      4   5  0.00       0     0.00               0                  1            0
      5   6  1.00       2     0.82               1                  0            0
      Forma: (6, 7)
  - files:
      postulantes.csv: |
        id,edad,ingles,comuna,puntaje
        1,20,básico,Olmué,500
        2,40,avanzado,Limache,700
        3,,intermedio,Olmué,600
    hidden: true
    out: |2
         id  edad  ingles  puntaje  comuna_Limache  comuna_Olmué
      0   1   0.0       0      0.0               0             1
      1   2   1.0       2      1.0               1             0
      2   3   0.5       1      0.5               0             1
      Forma: (3, 6)
check: tokens
---

`postulantes.csv` tiene datos de postulantes a un trabajo. Para usarlos en un modelo, todas las columnas deben ser números. Prepáralos así:

1. Rellena la edad que falta con la mediana de las edades.
2. Lleva la edad y el puntaje a una escala de 0 a 1 por mínimo y máximo, con dos decimales.
3. Cambia el nivel de inglés por 0, 1 o 2, para `básico`, `intermedio` y `avanzado`.
4. Cambia la comuna por columnas indicadoras con 0 y 1.

Muestra la tabla final y su forma.

```csv file=postulantes.csv
id,edad,ingles,comuna,puntaje
1,24,intermedio,Viña,640
2,,básico,Valparaíso,580
3,31,avanzado,Viña,720
4,28,intermedio,Quilpué,610
5,22,básico,Valparaíso,550
6,35,avanzado,Quilpué,690
```

Con ese archivo:

```output
   id  edad  ingles  puntaje  comuna_Quilpué  comuna_Valparaíso  comuna_Viña
0   1  0.15       1     0.53               0                  0            1
1   2  0.46       0     0.18               0                  1            0
2   3  0.69       2     1.00               0                  0            1
3   4  0.46       1     0.35               1                  0            0
4   5  0.00       0     0.00               0                  1            0
5   6  1.00       2     0.82               1                  0            0
Forma: (6, 7)
```

<!-- plantilla -->
```python
import pandas as pd

postulantes = pd.read_csv("postulantes.csv")

```

<!-- solucion -->
```python
import pandas as pd

postulantes = pd.read_csv("postulantes.csv")
postulantes["edad"] = postulantes["edad"].fillna(postulantes["edad"].median())
for columna in ["edad", "puntaje"]:
    c = postulantes[columna]
    postulantes[columna] = ((c - c.min()) / (c.max() - c.min())).round(2)
postulantes["ingles"] = postulantes["ingles"].map({"básico": 0, "intermedio": 1, "avanzado": 2})

tabla = pd.get_dummies(postulantes, columns=["comuna"], dtype=int)
print(tabla)
print("Forma:", tabla.shape)
```

<!-- explicacion -->
Cada tipo de columna pide su propio tratamiento: los números se escalan para que ninguno pese más solo por su unidad, el inglés tiene orden y se convierte con `map`, y la comuna no tiene orden, así que se separa en indicadoras. El faltante se rellena primero, porque los pasos siguientes necesitan una edad en cada fila.

<!-- pasos -->
1. Rellena la edad que falta con la mediana de las que sí están.
2. Lleva la edad y el puntaje a una escala de 0 a 1, cada columna con su mínimo y su máximo.
3. Reemplaza el nivel de inglés por su número.
4. Reemplaza la comuna por una columna de 0 y 1 para cada una.
5. Muestra la tabla y su forma.

<!-- ojo -->
Sigue el orden del enunciado: primero se rellena y después se escala.

<!-- pregunta -->
```quiz
question: Las edades son 20, 30, 40 y una que falta. ¿En cuánto queda la que falta, ya escalada?
options:
  - "0.00"
  - "0.50"
  - "1.00"
answer: 1
explain: Se rellena con 30, que está justo en la mitad.
```
