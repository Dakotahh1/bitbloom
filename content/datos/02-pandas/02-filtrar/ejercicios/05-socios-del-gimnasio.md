---
title: Socios del gimnasio
difficulty: facil
minutes: 8
tags:
  - loc
  - index_col
summary: Busca un socio por su código y muestra un tramo de la lista.
hints:
  - Con index_col="codigo", socios.loc["S103"] es la fila de ese socio, y socios.loc["S103", "plan"] un solo valor.
  - text: Un corte por etiquetas, como socios.loc["S102":"S104", ["nombre", "meses"]], incluye las dos puntas.
    after: 2
tests:
  - in: |
      S103
      S102 S104
    files:
      socios.csv: |
        codigo,nombre,plan,meses
        S101,Ana,mensual,3
        S102,Bruno,anual,14
        S103,Carla,trimestral,7
        S104,Diego,mensual,1
        S105,Elena,anual,26
        S106,Fabián,trimestral,9
    out: |
      Carla
      Plan: trimestral
      Antigüedad: 7 meses
             nombre  meses
      codigo
      S102    Bruno     14
      S103    Carla      7
      S104    Diego      1
  - in: |
      S106
      S101 S101
    files:
      socios.csv: |
        codigo,nombre,plan,meses
        S101,Ana,mensual,3
        S102,Bruno,anual,14
        S103,Carla,trimestral,7
        S104,Diego,mensual,1
        S105,Elena,anual,26
        S106,Fabián,trimestral,9
    hidden: true
    out: |
      Fabián
      Plan: trimestral
      Antigüedad: 9 meses
             nombre  meses
      codigo
      S101      Ana      3
check: tokens
---

`socios.csv` tiene los socios de un gimnasio, con su código, nombre, plan y cuántos meses llevan. La primera línea de la entrada trae un código: muestra el nombre, el plan y la antigüedad de ese socio. La segunda trae dos códigos: muestra el nombre y los meses de los socios entre esos dos, ambos incluidos, en el orden de la tabla.

```csv file=socios.csv
codigo,nombre,plan,meses
S101,Ana,mensual,3
S102,Bruno,anual,14
S103,Carla,trimestral,7
S104,Diego,mensual,1
S105,Elena,anual,26
S106,Fabián,trimestral,9
```

Con ese archivo y la entrada:

```
S103
S102 S104
```

```output
Carla
Plan: trimestral
Antigüedad: 7 meses
       nombre  meses
codigo
S102    Bruno     14
S103    Carla      7
S104    Diego      1
```

<!-- plantilla -->
```python
import pandas as pd

socios = pd.read_csv("socios.csv", index_col="codigo")

```

<!-- solucion -->
```python
import pandas as pd

socios = pd.read_csv("socios.csv", index_col="codigo")
codigo = input()
print(socios.loc[codigo, "nombre"])
print("Plan:", socios.loc[codigo, "plan"])
print("Antigüedad:", socios.loc[codigo, "meses"], "meses")

tramo = input().split()
print(socios.loc[tramo[0]:tramo[1], ["nombre", "meses"]])
```

<!-- explicacion -->
Con el código como índice, `loc` busca directo por la etiqueta que escribe el usuario. A diferencia de los cortes por posición, un corte con `loc` incluye la etiqueta final.

<!-- pasos -->
1. La plantilla deja el código como índice, así que con él encuentras la fila.
2. Pide tres datos de la fila del primer código: el nombre, el plan y los meses.
3. Corta la segunda línea para tener los dos códigos.
4. Pide las filas desde uno hasta el otro, por etiqueta, con solo dos columnas.

<!-- ojo -->
El código sigue a la vista en la tabla, porque es el índice.

<!-- pregunta -->
```quiz
question: La primera línea es «S104». ¿Qué se muestra en la tercera línea?
options:
  - "Plan: mensual"
  - "Antigüedad: 1 meses"
  - S104
answer: 1
explain: Primero va el nombre, después el plan y al final la antigüedad.
```
