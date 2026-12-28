---
title: El par más fuerte
difficulty: dificil
minutes: 15
tags:
  - corr
  - loops
summary: Recorre todos los pares de columnas y encuentra la correlación más fuerte.
hints:
  - list(ciudad.columns) entrega los nombres. Dos ciclos for, con el segundo partiendo en i + 1, recorren cada par una sola vez.
  - text: Guarda el mejor par y su correlación, y reemplázalos cuando encuentres un valor absoluto mayor.
    after: 2
  - text: La columna mes es texto. Con index_col="mes" pasa a ser el índice y no entra en las correlaciones.
    after: 3
tests:
  - files:
      ciudad.csv: |
        mes,temperatura,lluvia,helados,insolaciones
        ene,29,0,970,41
        feb,28,2,880,38
        mar,25,8,640,25
        abr,21,25,410,12
        may,17,60,300,5
        jun,14,95,190,2
        jul,13,90,220,1
        ago,15,70,180,3
        sep,17,35,360,6
        oct,20,20,320,11
        nov,24,10,660,22
        dic,27,4,810,35
    out: |
      Par más fuerte: helados y insolaciones (0.99)
  - files:
      ciudad.csv: |
        mes,a,b,c
        m1,1,10,5
        m2,2,8,3
        m3,3,6,6
        m4,4,4,2
        m5,5,1,4
    hidden: true
    out: |
      Par más fuerte: a y b (-1.00)
---

`ciudad.csv` tiene datos mensuales de una ciudad: la temperatura máxima promedio, los milímetros de lluvia, los helados vendidos en un local y las consultas por insolación en el consultorio. Busca, entre todos los pares de columnas distintas, el que tiene la correlación de Pearson más fuerte, sea positiva o negativa. Muestra los nombres de las dos columnas, en el orden en que aparecen en el archivo, y la correlación con dos decimales. No consideres ningún par dos veces.

```csv file=ciudad.csv
mes,temperatura,lluvia,helados,insolaciones
ene,29,0,970,41
feb,28,2,880,38
mar,25,8,640,25
abr,21,25,410,12
may,17,60,300,5
jun,14,95,190,2
jul,13,90,220,1
ago,15,70,180,3
sep,17,35,360,6
oct,20,20,320,11
nov,24,10,660,22
dic,27,4,810,35
```

Con ese archivo:

```output
Par más fuerte: helados y insolaciones (0.99)
```

<!-- plantilla -->
```python
import pandas as pd

ciudad = pd.read_csv("ciudad.csv", index_col="mes")

```

<!-- solucion -->
```python
import pandas as pd

ciudad = pd.read_csv("ciudad.csv", index_col="mes")
columnas = list(ciudad.columns)
mejor = None
for i in range(len(columnas)):
    for j in range(i + 1, len(columnas)):
        a, b = columnas[i], columnas[j]
        r = ciudad[a].corr(ciudad[b])
        if mejor is None or abs(r) > abs(mejor[2]):
            mejor = (a, b, r)

a, b, r = mejor
print(f"Par más fuerte: {a} y {b} ({r:.2f})")
```

<!-- explicacion -->
El par más fuerte son los helados y las insolaciones, más relacionados entre sí que cada uno con la temperatura. Aun así, nadie diría que un helado produce una insolación: las dos cosas suben con el calor. Es la variable de confusión de la lección, y la razón para no leer una correlación alta como una causa.

<!-- pasos -->
1. Toma los nombres de las columnas en una lista.
2. Recorre cada pareja una sola vez: la primera con todas las que vienen después de ella, y así.
3. Calcula la correlación de cada pareja.
4. Si es más fuerte que la mejor hasta ahora, sin mirar el signo, guárdala.
5. Muestra los dos nombres y la correlación.

<!-- ojo -->
Se compara sin el signo, pero se muestra con él.

<!-- pregunta -->
```quiz
question: Con 4 columnas, ¿cuántas parejas distintas hay?
options:
  - "4"
  - "6"
  - "12"
answer: 1
explain: La primera con 3, la segunda con 2 y la tercera con 1.
```
