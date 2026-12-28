---
title: El mejor mes
difficulty: media
minutes: 10
tags:
  - Series
  - idxmax
  - index_col
summary: Lee una Series con los meses como índice y encuentra el mejor, el peor y los que superan el promedio.
hints:
  - pd.read_csv("meses.csv", index_col="mes")["ventas"] entrega una Series con los meses como etiquetas.
  - text: idxmax() e idxmin() entregan etiquetas. Para los meses sobre el promedio, filtra la Series y convierte su índice en lista con list().
    after: 2
tests:
  - files:
      meses.csv: |
        mes,ventas
        ene,120
        feb,95
        mar,140
        abr,160
    out: |
      Mejor mes: abr
      Peor mes: feb
      Sobre el promedio: ['mar', 'abr']
  - files:
      meses.csv: |
        mes,ventas
        jul,300
        ago,310
        sep,290
        oct,500
        nov,280
        dic,620
    hidden: true
    out: |
      Mejor mes: dic
      Peor mes: nov
      Sobre el promedio: ['oct', 'dic']
---

El archivo `meses.csv` trae las ventas de cada mes, en millones de pesos. Léelo como una Series con los meses como índice y muestra el mejor mes, el peor y la lista de meses que vendieron más que el promedio.

```csv file=meses.csv
mes,ventas
ene,120
feb,95
mar,140
abr,160
```

Con ese archivo, la salida es:

```output
Mejor mes: abr
Peor mes: feb
Sobre el promedio: ['mar', 'abr']
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("meses.csv", index_col="mes")["ventas"]

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("meses.csv", index_col="mes")["ventas"]
print("Mejor mes:", ventas.idxmax())
print("Peor mes:", ventas.idxmin())
sobre = ventas[ventas > ventas.mean()]
print("Sobre el promedio:", list(sobre.index))
```

<!-- explicacion -->
Con los meses como índice, `idxmax` e `idxmin` responden directo con el nombre del mes. Filtrar una Series conserva sus etiquetas, así que el índice del resultado son justo los meses que buscas.

<!-- pasos -->
1. La plantilla deja los meses como índice y las ventas como valores.
2. Pide la etiqueta del mayor y la del menor.
3. Compara todas las ventas con su promedio y quédate con las que lo pasan.
4. De esas, muestra las etiquetas como una lista.

<!-- ojo -->
En las tres líneas van nombres de meses, y no cuánto vendieron.

<!-- pregunta -->
```quiz
question: Las ventas son ene 100, feb 200 y mar 300. ¿Qué lista va en la última línea?
options:
  - "['feb', 'mar']"
  - "['mar']"
  - "['ene']"
answer: 1
explain: El promedio es 200. Febrero lo iguala, pero no lo pasa.
```
