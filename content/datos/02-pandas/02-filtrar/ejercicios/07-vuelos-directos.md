---
title: Vuelos directos
difficulty: media
minutes: 10
tags:
  - condiciones
  - nsmallest
  - reset_index
summary: Filtra los vuelos sin escalas que caben en un presupuesto y elige los tres más baratos.
hints:
  - 'Las dos condiciones van entre paréntesis y unidas con &: sin escalas y con precio hasta el presupuesto.'
  - text: nsmallest(3, "precio") entrega los tres más baratos, y reset_index(drop=True) los numera desde 0.
    after: 2
tests:
  - in: |
      200000
    files:
      vuelos.csv: |
        destino,aerolinea,precio,escalas
        Lima,Andina,189000,0
        Lima,Pacífico,145000,1
        Buenos Aires,Andina,210000,0
        Buenos Aires,Sur,168000,0
        Cusco,Pacífico,256000,1
        Mendoza,Sur,98000,0
        Bogotá,Andina,320000,1
        Montevideo,Sur,175000,0
        Lima,Sur,172000,0
    out: |
      Opciones: 5
              destino aerolinea  precio  escalas
      0       Mendoza       Sur   98000        0
      1  Buenos Aires       Sur  168000        0
      2          Lima       Sur  172000        0
  - in: |
      90000
    files:
      vuelos.csv: |
        destino,aerolinea,precio,escalas
        Lima,Andina,189000,0
        Lima,Pacífico,145000,1
        Buenos Aires,Andina,210000,0
        Buenos Aires,Sur,168000,0
        Cusco,Pacífico,256000,1
        Mendoza,Sur,98000,0
        Bogotá,Andina,320000,1
        Montevideo,Sur,175000,0
        Lima,Sur,172000,0
    hidden: true
    out: |
      Opciones: 0
      Sin vuelos
  - in: |
      170000
    files:
      vuelos.csv: |
        destino,aerolinea,precio,escalas
        Lima,Andina,189000,0
        Lima,Pacífico,145000,1
        Buenos Aires,Andina,210000,0
        Buenos Aires,Sur,168000,0
        Cusco,Pacífico,256000,1
        Mendoza,Sur,98000,0
        Bogotá,Andina,320000,1
        Montevideo,Sur,175000,0
        Lima,Sur,172000,0
    hidden: true
    out: |
      Opciones: 2
              destino aerolinea  precio  escalas
      0       Mendoza       Sur   98000        0
      1  Buenos Aires       Sur  168000        0
check: tokens
---

`vuelos.csv` tiene vuelos con su destino, aerolínea, precio y número de escalas. La entrada trae un presupuesto. Muestra cuántos vuelos sin escalas cuestan hasta ese presupuesto. Si hay alguno, muestra los tres más baratos, o los que haya si son menos, numerados desde 0. Si no hay ninguno, muestra `Sin vuelos`.

```csv file=vuelos.csv
destino,aerolinea,precio,escalas
Lima,Andina,189000,0
Lima,Pacífico,145000,1
Buenos Aires,Andina,210000,0
Buenos Aires,Sur,168000,0
Cusco,Pacífico,256000,1
Mendoza,Sur,98000,0
Bogotá,Andina,320000,1
Montevideo,Sur,175000,0
Lima,Sur,172000,0
```

Con ese archivo y la entrada `200000`:

```output
Opciones: 5
        destino aerolinea  precio  escalas
0       Mendoza       Sur   98000        0
1  Buenos Aires       Sur  168000        0
2          Lima       Sur  172000        0
```

<!-- plantilla -->
```python
import pandas as pd

vuelos = pd.read_csv("vuelos.csv")
presupuesto = int(input())

```

<!-- solucion -->
```python
import pandas as pd

vuelos = pd.read_csv("vuelos.csv")
presupuesto = int(input())

directos = vuelos[(vuelos["escalas"] == 0) & (vuelos["precio"] <= presupuesto)]
print("Opciones:", len(directos))
if len(directos) == 0:
    print("Sin vuelos")
else:
    print(directos.nsmallest(3, "precio").reset_index(drop=True))
```

<!-- explicacion -->
Filtrar primero y elegir después deja los tres más baratos entre los que sirven. Al revés, los tres más baratos de toda la tabla podrían tener escalas y quedar descartados.

<!-- pasos -->
1. Son dos condiciones: que no tenga escalas y que el precio no pase del presupuesto.
2. Quédate con los que cumplen las dos y muestra cuántos son.
3. Si no hay ninguno, muestra el aviso.
4. Si hay, toma los tres más baratos y vuelve a numerarlos desde 0.

<!-- ojo -->
La línea de «Opciones» se muestra siempre, también cuando no hay vuelos.

<!-- pregunta -->
```quiz
question: El presupuesto es de 98000 justos. ¿Cuántas opciones hay?
options:
  - "0"
  - "1"
  - "5"
answer: 1
explain: El vuelo a Mendoza cuesta exactamente eso, y «hasta» lo incluye.
```
