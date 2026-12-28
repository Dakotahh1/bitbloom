---
title: Kilómetros por conductor
difficulty: media
minutes: 10
tags:
  - merge
  - left_on
  - groupby
summary: Une viajes y conductores con claves de nombre distinto y suma los kilómetros.
hints:
  - 'La clave se llama conductor en una tabla y codigo en la otra: usa left_on y right_on.'
  - text: Después de unir, agrupa por nombre y suma los kilómetros.
    after: 2
tests:
  - files:
      viajes.csv: |
        viaje,conductor,km
        1,C3,12.5
        2,C1,8.0
        3,C2,21.4
        4,C1,15.2
        5,C3,6.8
        6,C2,9.9
        7,C1,4.1
        8,C3,18.0
      conductores.csv: |
        codigo,nombre
        C1,Marcela
        C2,Nicolás
        C3,Olga
    out: |
      nombre
      Olga       37.3
      Nicolás    31.3
      Marcela    27.3
      Name: km, dtype: float64
      Más kilómetros: Olga
  - files:
      viajes.csv: |
        viaje,conductor,km
        1,Z9,5.0
        2,Z8,7.5
        3,Z9,1.5
      conductores.csv: |
        codigo,nombre
        Z8,Pía
        Z9,Raúl
    hidden: true
    out: |
      nombre
      Pía     7.5
      Raúl    6.5
      Name: km, dtype: float64
      Más kilómetros: Pía
check: tokens
---

`viajes.csv` tiene los viajes de una empresa de reparto, con el código del conductor, y `conductores.csv` el nombre de cada código. Muestra cuántos kilómetros recorrió cada conductor, por nombre, de más a menos, con un decimal. Termina con el nombre del que recorrió más.

```csv file=viajes.csv
viaje,conductor,km
1,C3,12.5
2,C1,8.0
3,C2,21.4
4,C1,15.2
5,C3,6.8
6,C2,9.9
7,C1,4.1
8,C3,18.0
```

```csv file=conductores.csv
codigo,nombre
C1,Marcela
C2,Nicolás
C3,Olga
```

Con esos archivos:

```output
nombre
Olga       37.3
Nicolás    31.3
Marcela    27.3
Name: km, dtype: float64
Más kilómetros: Olga
```

<!-- plantilla -->
```python
import pandas as pd

viajes = pd.read_csv("viajes.csv")
conductores = pd.read_csv("conductores.csv")

```

<!-- solucion -->
```python
import pandas as pd

viajes = pd.read_csv("viajes.csv")
conductores = pd.read_csv("conductores.csv")
completa = viajes.merge(conductores, left_on="conductor", right_on="codigo")
km = completa.groupby("nombre")["km"].sum().round(1).sort_values(ascending=False)
print(km)
print("Más kilómetros:", km.idxmax())
```

<!-- explicacion -->
Unir primero y agrupar después deja el resultado con nombres en vez de códigos. Se podría agrupar por código y unir después, pero entonces habría que unir una tabla resumen, que es un paso más.

<!-- pasos -->
1. Une los viajes con los conductores. El código tiene otro nombre en cada tabla, así que indica los dos.
2. Agrupa por nombre y suma los kilómetros.
3. Redondea y ordena de más a menos.
4. El primero es quien recorrió más.

<!-- ojo -->
Se muestran los nombres, y no los códigos.

<!-- pregunta -->
```quiz
question: Un conductor hizo dos viajes, de 8.0 y de 4.5 km. ¿Con cuánto aparece?
options:
  - "8.0"
  - "6.2"
  - "12.5"
answer: 2
explain: Se suman todos sus viajes.
```
