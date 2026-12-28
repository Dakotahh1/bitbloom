---
title: Tiempos de carrera
difficulty: media
minutes: 10
tags:
  - describe
  - value_counts
summary: Resume los tiempos de una carrera y la proporción de cada categoría.
hints:
  - describe() sobre la columna minutos entrega el resumen completo. Redondéalo con round(1).
  - text: value_counts(normalize=True) entrega proporciones. Multiplicadas por 100 son porcentajes.
    after: 2
tests:
  - files:
      tiempos.csv: |
        corredor,categoria,minutos
        Ana,10K,52.4
        Bruno,21K,118.0
        Carla,10K,47.9
        Diego,5K,24.3
        Elisa,10K,61.2
        Fabián,21K,105.6
        Gloria,21K,112.3
        Hugo,10K,55.0
    out: |
      count      8.0
      mean      72.1
      std       34.9
      min       24.3
      25%       51.3
      50%       58.1
      75%      107.3
      max      118.0
      Name: minutos, dtype: float64
      categoria
      10K    50.0
      21K    37.5
      5K     12.5
      Name: proportion, dtype: float64
      Categorías: 3
  - files:
      tiempos.csv: |
        corredor,categoria,minutos
        Isa,5K,30.0
        Juan,5K,28.0
        Karen,10K,58.0
    hidden: true
    out: |
      count     3.0
      mean     38.7
      std      16.8
      min      28.0
      25%      29.0
      50%      30.0
      75%      44.0
      max      58.0
      Name: minutos, dtype: float64
      categoria
      5K     66.7
      10K    33.3
      Name: proportion, dtype: float64
      Categorías: 2
check: tokens
---

`tiempos.csv` tiene el tiempo en minutos de cada corredor de una carrera y su categoría. Muestra el resumen de `describe()` para los minutos, con un decimal, y el porcentaje de corredores de cada categoría, también con un decimal. Termina con cuántas categorías hay.

```csv file=tiempos.csv
corredor,categoria,minutos
Ana,10K,52.4
Bruno,21K,118.0
Carla,10K,47.9
Diego,5K,24.3
Elisa,10K,61.2
Fabián,21K,105.6
Gloria,21K,112.3
Hugo,10K,55.0
```

Con ese archivo:

```output
count      8.0
mean      72.1
std       34.9
min       24.3
25%       51.3
50%       58.1
75%      107.3
max      118.0
Name: minutos, dtype: float64
categoria
10K    50.0
21K    37.5
5K     12.5
Name: proportion, dtype: float64
Categorías: 3
```

<!-- plantilla -->
```python
import pandas as pd

tiempos = pd.read_csv("tiempos.csv")

```

<!-- solucion -->
```python
import pandas as pd

tiempos = pd.read_csv("tiempos.csv")
print(tiempos["minutos"].describe().round(1))
print((tiempos["categoria"].value_counts(normalize=True) * 100).round(1))
print("Categorías:", tiempos["categoria"].nunique())
```

<!-- explicacion -->
Mezclar categorías en un mismo `describe` da un promedio poco útil, porque un 5K y un 21K no se comparan; aun así, el resumen muestra de un vistazo el rango de tiempos. Con `normalize=True`, `value_counts` entrega la proporción de cada categoría en vez de la cuenta.

<!-- pasos -->
1. Pide el resumen completo de la columna de los minutos, y redondéalo.
2. Cuenta las categorías como proporción, y no como cantidad.
3. Pásalas a porcentaje multiplicando por 100, y redondea.
4. Cuenta cuántas categorías distintas hay.

<!-- ojo -->
El redondeo de los porcentajes va después de multiplicar por 100.

<!-- pregunta -->
```quiz
question: En el resumen, ¿qué dice el valor que está junto a 50%?
options:
  - El promedio de los tiempos
  - Que la mitad corrió en ese tiempo o en menos
  - Que la mitad terminó la carrera
answer: 1
explain: Es la mediana. El promedio está en la fila que dice mean.
```
