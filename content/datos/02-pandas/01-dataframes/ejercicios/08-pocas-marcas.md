---
title: Pocas marcas, muchas ventas
difficulty: dificil
minutes: 15
tags:
  - value_counts
  - cumsum
  - iloc
summary: Encuentra cuántas marcas bastan para llegar al 80 % de las ventas.
hints:
  - value_counts(normalize=True) ya viene ordenado de mayor a menor. Su cumsum() es la participación acumulada.
  - text: Las marcas que siguen bajo el 80 % acumulado son las primeras; con una más se llega. iloc[:k].index.tolist() entrega las k primeras etiquetas.
    after: 2
tests:
  - files:
      ventas.csv: |
        boleta,marca
        1,Bosque
        2,Andes
        3,Cumbre
        4,Andes
        5,Delta
        6,Bosque
        7,Andes
        8,Estrella
        9,Cumbre
        10,Andes
        11,Bosque
        12,Delta
        13,Andes
        14,Cumbre
        15,Bosque
        16,Estrella
        17,Delta
        18,Andes
        19,Bosque
        20,Cumbre
    out: |
      marca
      Andes       30.0
      Bosque      25.0
      Cumbre      20.0
      Delta       15.0
      Estrella    10.0
      Name: proportion, dtype: float64
      marca
      Andes        30.0
      Bosque       55.0
      Cumbre       75.0
      Delta        90.0
      Estrella    100.0
      Name: proportion, dtype: float64
      Marcas para el 80 %: 4
      ['Andes', 'Bosque', 'Cumbre', 'Delta']
  - files:
      ventas.csv: |
        boleta,marca
        1,Uno
        2,Uno
        3,Uno
        4,Uno
        5,Dos
    hidden: true
    out: |
      marca
      Uno    80.0
      Dos    20.0
      Name: proportion, dtype: float64
      marca
      Uno     80.0
      Dos    100.0
      Name: proportion, dtype: float64
      Marcas para el 80 %: 1
      ['Uno']
  - files:
      ventas.csv: |
        boleta,marca
        1,A
        2,B
        3,C
        4,A
        5,B
        6,A
        7,D
        8,A
        9,B
        10,E
    hidden: true
    out: |
      marca
      A    40.0
      B    30.0
      C    10.0
      D    10.0
      E    10.0
      Name: proportion, dtype: float64
      marca
      A     40.0
      B     70.0
      C     80.0
      D     90.0
      E    100.0
      Name: proportion, dtype: float64
      Marcas para el 80 %: 3
      ['A', 'B', 'C']
check: tokens
---

En `ventas.csv` cada fila es una venta, con la marca del producto. Muestra la participación de cada marca en el total de ventas, en porcentaje con un decimal y de mayor a menor. Después muestra la participación acumulada, y cuántas marcas, y cuáles, bastan para llegar al menos al 80 % de las ventas.

```csv file=ventas.csv
boleta,marca
1,Bosque
2,Andes
3,Cumbre
4,Andes
5,Delta
6,Bosque
7,Andes
8,Estrella
9,Cumbre
10,Andes
11,Bosque
12,Delta
13,Andes
14,Cumbre
15,Bosque
16,Estrella
17,Delta
18,Andes
19,Bosque
20,Cumbre
```

Con ese archivo:

```output
marca
Andes       30.0
Bosque      25.0
Cumbre      20.0
Delta       15.0
Estrella    10.0
Name: proportion, dtype: float64
marca
Andes        30.0
Bosque       55.0
Cumbre       75.0
Delta        90.0
Estrella    100.0
Name: proportion, dtype: float64
Marcas para el 80 %: 4
['Andes', 'Bosque', 'Cumbre', 'Delta']
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
participacion = (ventas["marca"].value_counts(normalize=True) * 100).round(1)
print(participacion)
acumulada = participacion.cumsum()
print(acumulada)

cuantas = (acumulada < 80).sum() + 1
print("Marcas para el 80 %:", cuantas)
print(participacion.iloc[:cuantas].index.tolist())
```

<!-- explicacion -->
Como `value_counts` ordena de mayor a menor, la participación acumulada crece lo más rápido posible: las primeras marcas que la llevan sobre el 80 % son las menos necesarias. Las que siguen bajo el 80 % son las primeras de la lista, así que basta contarlas y sumar una.

<!-- pasos -->
1. Cuenta las marcas como proporción, pásalas a porcentaje y redondea.
2. Ve sumando esos porcentajes, de arriba hacia abajo.
3. Cuenta cuántas marcas siguen bajo 80 en lo acumulado. La que llega es la que viene después.
4. Muestra cuántas son y sus nombres, desde la primera.

<!-- ojo -->
Cada fila es una venta, así que todas pesan lo mismo.

<!-- pregunta -->
```quiz
question: Lo acumulado es 50, 78, 90 y 100. ¿Cuántas marcas bastan para el 80 %?
options:
  - "2"
  - "3"
  - "4"
answer: 1
explain: Con dos se llega a 78. La tercera pasa los 80.
```
