---
title: Lo que más pesa en el precio
difficulty: media
minutes: 12
tags:
  - corr
  - idxmax
  - idxmin
summary: Busca en la matriz de correlación la variable más y la menos relacionada con el precio.
hints:
  - La columna precio de la matriz tiene la correlación de cada variable con el precio. Sácale el precio con drop("precio").
  - text: np.abs deja todas las correlaciones en valor absoluto; con idxmax e idxmin encuentras la más fuerte y la más débil.
    after: 2
tests:
  - files:
      casas.csv: |
        precio,m2,dormitorios,antiguedad,distancia_metro
        95,52,2,12,1.2
        120,60,2,8,0.6
        88,48,2,25,1.5
        150,78,3,22,1.1
        132,74,3,15,0.9
        110,55,1,30,1.3
        175,92,4,3,1.0
        98,58,2,10,0.8
        140,66,2,18,1.4
        160,85,3,6,0.7
    out: |
      m2                 0.97
      dormitorios        0.78
      antiguedad        -0.44
      distancia_metro   -0.31
      Name: precio, dtype: float64
      Más relacionada: m2 (0.97)
      Menos relacionada: distancia_metro (-0.31)
  - files:
      casas.csv: |
        precio,m2,dormitorios,antiguedad,distancia_metro
        100,50,1,10,1.0
        200,90,3,8,0.5
        150,70,2,30,2.0
    hidden: true
    out: |
      m2                 1.00
      dormitorios        1.00
      antiguedad        -0.08
      distancia_metro   -0.33
      Name: precio, dtype: float64
      Más relacionada: m2 (1.0)
      Menos relacionada: antiguedad (-0.08)
check: tokens
---

`casas.csv` tiene el precio en millones de pesos de varios departamentos y cuatro de sus características. Muestra la correlación de cada característica con el precio, con dos decimales. Después muestra la característica más relacionada con el precio y la menos relacionada, cada una con su correlación. Las dos se miden por la fuerza, sin importar el signo.

```csv file=casas.csv
precio,m2,dormitorios,antiguedad,distancia_metro
95,52,2,12,1.2
120,60,2,8,0.6
88,48,2,25,1.5
150,78,3,22,1.1
132,74,3,15,0.9
110,55,1,30,1.3
175,92,4,3,1.0
98,58,2,10,0.8
140,66,2,18,1.4
160,85,3,6,0.7
```

Con ese archivo:

```output
m2                 0.97
dormitorios        0.78
antiguedad        -0.44
distancia_metro   -0.31
Name: precio, dtype: float64
Más relacionada: m2 (0.97)
Menos relacionada: distancia_metro (-0.31)
```

<!-- plantilla -->
```python
import numpy as np
import pandas as pd

casas = pd.read_csv("casas.csv")

```

<!-- solucion -->
```python
import numpy as np
import pandas as pd

casas = pd.read_csv("casas.csv")
con_precio = casas.corr()["precio"].drop("precio").round(2)
print(con_precio)

fuerza = np.abs(con_precio)
mas = fuerza.idxmax()
menos = fuerza.idxmin()
print(f"Más relacionada: {mas} ({con_precio[mas]})")
print(f"Menos relacionada: {menos} ({con_precio[menos]})")
```

<!-- explicacion -->
Una correlación de -0.8 es más fuerte que una de 0.5, aunque sea menor como número. Por eso la comparación se hace con los valores absolutos, y después se muestra la correlación original, con su signo.

<!-- pasos -->
1. Calcula la matriz de correlación y toma la columna del precio, sin el precio mismo.
2. Redondéala y muéstrala.
3. Quita los signos para medir la fuerza.
4. Busca la etiqueta de la mayor y la de la menor.
5. Muestra cada una con su correlación.

<!-- ojo -->
En las dos últimas líneas, la correlación va con su signo.

<!-- pregunta -->
```quiz
question: Las correlaciones con el precio son 0.9, -0.2 y -0.6. ¿Cuál es la menos relacionada?
options:
  - La de -0.2
  - La de -0.6
  - La de 0.9
answer: 0
explain: Es la que está más cerca de cero.
```
