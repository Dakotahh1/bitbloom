---
title: Edades del club
difficulty: facil
minutes: 8
tags:
  - quantile
  - IQR
summary: Resume las edades de un club con sus cuartiles y sus rangos.
hints:
  - quantile([0.25, 0.5, 0.75]) entrega los tres cuartiles de una vez.
  - text: El rango intercuartílico es Q3 menos Q1, y el rango es el máximo menos el mínimo.
    after: 2
tests:
  - files:
      socios.csv: |
        nombre,edad
        Ana,19
        Bruno,23
        Carla,25
        Diego,27
        Elena,31
        Fabián,34
        Gloria,36
        Hugo,41
        Isa,45
        Juan,52
        Karen,58
        Lucas,67
    out: |
      0.25    26.50
      0.50    35.00
      0.75    46.75
      Name: edad, dtype: float64
      Rango intercuartílico: 20.25
      Rango: 48
  - files:
      socios.csv: |
        nombre,edad
        Mía,20
        Noa,30
        Olga,40
        Pía,50
        Raúl,60
    hidden: true
    out: |
      0.25    30.0
      0.50    40.0
      0.75    50.0
      Name: edad, dtype: float64
      Rango intercuartílico: 20.0
      Rango: 40
check: tokens
---

`socios.csv` tiene la edad de cada socio de un club deportivo. Muestra los tres cuartiles de la edad, el rango intercuartílico y el rango completo, del más joven al mayor.

```csv file=socios.csv
nombre,edad
Ana,19
Bruno,23
Carla,25
Diego,27
Elena,31
Fabián,34
Gloria,36
Hugo,41
Isa,45
Juan,52
Karen,58
Lucas,67
```

Con ese archivo:

```output
0.25    26.50
0.50    35.00
0.75    46.75
Name: edad, dtype: float64
Rango intercuartílico: 20.25
Rango: 48
```

<!-- plantilla -->
```python
import pandas as pd

socios = pd.read_csv("socios.csv")

```

<!-- solucion -->
```python
import pandas as pd

socios = pd.read_csv("socios.csv")
edad = socios["edad"]
print(edad.quantile([0.25, 0.5, 0.75]))
print("Rango intercuartílico:", edad.quantile(0.75) - edad.quantile(0.25))
print("Rango:", edad.max() - edad.min())
```

<!-- explicacion -->
El rango completo depende solo de los dos extremos: con un socio de 90 años cambiaría mucho. El rango intercuartílico mide dónde está la mitad central de los socios, y por eso casi no se mueve con un caso extremo.

<!-- pasos -->
1. Pide los tres cuartiles de una sola vez, con una lista.
2. El rango intercuartílico es el tercero menos el primero.
3. El rango completo es el mayor menos el menor.

<!-- ojo -->
Los cuartiles se muestran tal como los entrega pandas.

<!-- pregunta -->
```quiz
question: ¿Qué parte de los socios tiene una edad entre el primer y el tercer cuartil?
options:
  - Un cuarto
  - La mitad
  - Tres cuartos
answer: 1
explain: Queda un cuarto más abajo y un cuarto más arriba.
```
