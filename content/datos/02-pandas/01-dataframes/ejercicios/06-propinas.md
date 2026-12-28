---
title: Propinas
difficulty: media
minutes: 10
tags:
  - columnas
  - idxmax
  - máscaras
summary: Calcula qué porcentaje dejó de propina cada mesa.
hints:
  - 'La columna nueva se calcula con las dos columnas a la vez: propina dividida por total, por 100.'
  - text: Comparar la columna con 10 da una Series de True y False. Su suma cuenta las mesas.
    after: 2
tests:
  - files:
      cuentas.csv: |
        mesa,total,propina
        1,24500,2450
        2,38900,3000
        3,15200,2000
        4,52300,5230
        5,19800,1500
        6,31000,4000
    out: |2
         mesa  total  propina  porcentaje
      0     1  24500     2450        10.0
      1     2  38900     3000         7.7
      2     3  15200     2000        13.2
      3     4  52300     5230        10.0
      4     5  19800     1500         7.6
      5     6  31000     4000        12.9
      Propina promedio: 10.2 %
      Mayor propina: mesa 3 (13.2 %)
      Mesas sobre el 10 %: 2
  - files:
      cuentas.csv: |
        mesa,total,propina
        7,10000,500
        8,20000,3000
        9,40000,4000
    hidden: true
    out: |2
         mesa  total  propina  porcentaje
      0     7  10000      500         5.0
      1     8  20000     3000        15.0
      2     9  40000     4000        10.0
      Propina promedio: 10.0 %
      Mayor propina: mesa 8 (15.0 %)
      Mesas sobre el 10 %: 1
check: tokens
---

`cuentas.csv` tiene el total y la propina de cada mesa de un restorán. Agrega una columna `porcentaje` con la propina como porcentaje del total, redondeada a un decimal, y muestra la tabla. Después muestra el porcentaje promedio con un decimal, la mesa que dejó el porcentaje más alto y cuántas mesas dejaron más del 10 %.

```csv file=cuentas.csv
mesa,total,propina
1,24500,2450
2,38900,3000
3,15200,2000
4,52300,5230
5,19800,1500
6,31000,4000
```

Con ese archivo:

```output
   mesa  total  propina  porcentaje
0     1  24500     2450        10.0
1     2  38900     3000         7.7
2     3  15200     2000        13.2
3     4  52300     5230        10.0
4     5  19800     1500         7.6
5     6  31000     4000        12.9
Propina promedio: 10.2 %
Mayor propina: mesa 3 (13.2 %)
Mesas sobre el 10 %: 2
```

<!-- plantilla -->
```python
import pandas as pd

cuentas = pd.read_csv("cuentas.csv")

```

<!-- solucion -->
```python
import pandas as pd

cuentas = pd.read_csv("cuentas.csv")
cuentas["porcentaje"] = (cuentas["propina"] / cuentas["total"] * 100).round(1)
print(cuentas)
print(f"Propina promedio: {cuentas['porcentaje'].mean():.1f} %")

mayor = cuentas["porcentaje"].idxmax()
print(f"Mayor propina: mesa {cuentas['mesa'][mayor]} ({cuentas['porcentaje'][mayor]} %)")
print("Mesas sobre el 10 %:", (cuentas["porcentaje"] > 10).sum())
```

<!-- explicacion -->
Las operaciones entre columnas van fila por fila, como entre arreglos de NumPy. La comparación `> 10` también, y entrega una máscara que se cuenta sumándola.

<!-- pasos -->
1. Divide la propina por el total y multiplica por 100, con las columnas completas.
2. Redondea y guarda el resultado como una columna nueva. Muestra la tabla.
3. Saca el promedio de esa columna.
4. Busca la fila del porcentaje más alto, y muestra su mesa y su porcentaje.
5. Cuenta cuántas mesas pasan del 10.

<!-- ojo -->
«Más del 10 %» deja afuera a las que dejaron justo 10.

<!-- pregunta -->
```quiz
question: Una mesa pagó $20000 y dejó $3000 de propina. ¿Qué porcentaje es?
options:
  - "3.0"
  - "6.7"
  - "15.0"
answer: 2
explain: "3000 dividido por 20000 es 0.15."
```
