---
title: Atípicos por sucursal
difficulty: dificil
minutes: 15
tags:
  - quantile
  - IQR
  - ciclos
summary: Aplica la regla del rango intercuartílico dentro de cada sucursal por separado.
hints:
  - Recorre sorted(ventas["sucursal"].unique()) y, en cada vuelta, filtra los montos de esa sucursal.
  - text: Dentro del ciclo, calcula Q1, Q3 y los límites con los montos de esa sucursal, y filtra los que quedan fuera.
    after: 2
tests:
  - files:
      ventas.csv: |
        sucursal,monto
        Centro,12
        Norte,30
        Sur,20
        Centro,15
        Norte,28
        Sur,22
        Centro,14
        Norte,33
        Sur,21
        Centro,18
        Norte,31
        Sur,23
        Centro,16
        Norte,29
        Sur,24
        Centro,13
        Norte,5
        Sur,22
        Centro,45
        Norte,32
        Sur,21
        Centro,17
        Norte,30
        Sur,20
    out: |
      Centro: límites 8.50 y 22.50, atípicos [45]
      Norte: límites 25.00 y 35.00, atípicos [5]
      Sur: límites 18.50 y 24.50, atípicos []
  - files:
      ventas.csv: |
        sucursal,monto
        Oeste,10
        Oeste,11
        Oeste,12
        Oeste,13
        Oeste,40
        Este,50
        Este,52
        Este,51
    hidden: true
    out: |
      Este: límites 49.00 y 53.00, atípicos []
      Oeste: límites 8.00 y 16.00, atípicos [40]
check: tokens
---

`ventas.csv` tiene el monto de las boletas, en miles de pesos, de tres sucursales que venden cosas muy distintas: una boleta normal en una puede ser atípica en otra. Por eso, aplica la regla del rango intercuartílico dentro de cada sucursal, con sus propios cuartiles.

Para cada sucursal, en orden alfabético, muestra sus límites con dos decimales y la lista de sus montos atípicos, en el orden del archivo.

```csv file=ventas.csv
sucursal,monto
Centro,12
Norte,30
Sur,20
Centro,15
Norte,28
Sur,22
Centro,14
Norte,33
Sur,21
Centro,18
Norte,31
Sur,23
Centro,16
Norte,29
Sur,24
Centro,13
Norte,5
Sur,22
Centro,45
Norte,32
Sur,21
Centro,17
Norte,30
Sur,20
```

Con ese archivo:

```output
Centro: límites 8.50 y 22.50, atípicos [45]
Norte: límites 25.00 y 35.00, atípicos [5]
Sur: límites 18.50 y 24.50, atípicos []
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
for sucursal in sorted(ventas["sucursal"].unique()):
    m = ventas[ventas["sucursal"] == sucursal]["monto"]
    q1 = m.quantile(0.25)
    q3 = m.quantile(0.75)
    iqr = q3 - q1
    bajo = q1 - 1.5 * iqr
    alto = q3 + 1.5 * iqr
    atipicos = m[(m < bajo) | (m > alto)]
    print(f"{sucursal}: límites {bajo:.2f} y {alto:.2f}, atípicos {atipicos.tolist()}")
```

<!-- explicacion -->
Con los cuartiles de todas las boletas juntas, el 5 del Norte quedaría dentro de lo normal, porque en Centro hay montos así de bajos. Mirada dentro de su sucursal, esa boleta es muy distinta de las demás del Norte, que es lo que interesa revisar.

<!-- pasos -->
1. Recorre las sucursales sin repetir, en orden alfabético.
2. En cada vuelta, quédate con los montos de esa sucursal.
3. Calcula sus propios cuartiles y sus límites.
4. Filtra los montos que quedan fuera.
5. Muestra la línea con los límites y la lista.

<!-- ojo -->
Una sucursal sin atípicos también se muestra, con una lista vacía.

<!-- pregunta -->
```quiz
question: Una boleta de 30 es normal en Norte. ¿Puede ser atípica en Centro?
options:
  - Sí
  - No, porque el monto es el mismo
answer: 0
explain: Cada sucursal se compara solo con sus propias boletas.
```
