---
title: Tabla de posiciones
difficulty: dificil
minutes: 15
tags:
  - sort_values
  - iloc
summary: Ordena una tabla de posiciones con criterios de desempate.
hints:
  - sort_values acepta una lista de columnas y otra lista con el orden de cada una en ascending.
  - text: Después de ordenar, iloc[0] es el primero e iloc[-2:] son los dos últimos.
    after: 2
tests:
  - files:
      equipos.csv: |
        equipo,puntos,diferencia,goles
        Águilas,18,7,15
        Búhos,18,7,17
        Cóndores,21,9,20
        Delfines,12,-3,9
        Escorpiones,18,4,14
        Faisanes,7,-10,6
        Gaviotas,12,-3,11
        Halcones,9,-11,8
    out: |2
              equipo  puntos  diferencia  goles
      2     Cóndores      21           9     20
      1        Búhos      18           7     17
      0      Águilas      18           7     15
      4  Escorpiones      18           4     14
      6     Gaviotas      12          -3     11
      3     Delfines      12          -3      9
      7     Halcones       9         -11      8
      5     Faisanes       7         -10      6
      Campeón: Cóndores
      A la copa: ['Búhos', 'Águilas']
      Descienden: ['Halcones', 'Faisanes']
  - files:
      equipos.csv: |
        equipo,puntos,diferencia,goles
        Rojo,10,2,8
        Azul,10,2,8
        Verde,12,0,5
        Negro,3,-4,2
    hidden: true
    out: |2
        equipo  puntos  diferencia  goles
      2  Verde      12           0      5
      1   Azul      10           2      8
      0   Rojo      10           2      8
      3  Negro       3          -4      2
      Campeón: Verde
      A la copa: ['Azul', 'Rojo']
      Descienden: ['Rojo', 'Negro']
check: tokens
---

`equipos.csv` tiene los puntos, la diferencia de goles y los goles a favor de cada equipo de un torneo. Ordena la tabla: primero por puntos, de más a menos; si hay empate, por diferencia de goles, de más a menos; después por goles a favor, de más a menos; y si aún empatan, por nombre en orden alfabético.

Muestra la tabla ordenada y después el campeón, los dos equipos que siguen, que van a la copa, y los dos últimos, que descienden.

```csv file=equipos.csv
equipo,puntos,diferencia,goles
Águilas,18,7,15
Búhos,18,7,17
Cóndores,21,9,20
Delfines,12,-3,9
Escorpiones,18,4,14
Faisanes,7,-10,6
Gaviotas,12,-3,11
Halcones,9,-11,8
```

Con ese archivo:

```output
        equipo  puntos  diferencia  goles
2     Cóndores      21           9     20
1        Búhos      18           7     17
0      Águilas      18           7     15
4  Escorpiones      18           4     14
6     Gaviotas      12          -3     11
3     Delfines      12          -3      9
7     Halcones       9         -11      8
5     Faisanes       7         -10      6
Campeón: Cóndores
A la copa: ['Búhos', 'Águilas']
Descienden: ['Halcones', 'Faisanes']
```

<!-- plantilla -->
```python
import pandas as pd

equipos = pd.read_csv("equipos.csv")

```

<!-- solucion -->
```python
import pandas as pd

equipos = pd.read_csv("equipos.csv")
tabla = equipos.sort_values(
    ["puntos", "diferencia", "goles", "equipo"],
    ascending=[False, False, False, True],
)
print(tabla)
print("Campeón:", tabla["equipo"].iloc[0])
print("A la copa:", tabla["equipo"].iloc[1:3].tolist())
print("Descienden:", tabla["equipo"].iloc[-2:].tolist())
```

<!-- explicacion -->
Con varias columnas, `sort_values` ordena por la primera y usa las siguientes solo para desempatar. Después de ordenar, las etiquetas ya no siguen el orden de las filas, así que las posiciones se piden con `iloc`.

<!-- pasos -->
1. Ordena por las cuatro columnas a la vez, en el orden que dice el enunciado.
2. Indica por cada una si va de más a menos o al revés.
3. Muestra la tabla ordenada.
4. El campeón está en la primera fila. A la copa van la segunda y la tercera.
5. Descienden las dos últimas filas.

<!-- ojo -->
Después de ordenar, cada fila conserva su número. La primera se pide por posición.

<!-- pregunta -->
```quiz
question: Dos equipos empatan en puntos y en diferencia, y uno tiene más goles a favor. ¿Cuál va primero?
options:
  - El primero en orden alfabético
  - El que tiene más goles
  - El que estaba antes en el archivo
answer: 1
explain: Los nombres se comparan solo si todo lo demás es igual.
```
