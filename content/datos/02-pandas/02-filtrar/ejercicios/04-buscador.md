---
title: Buscador de ventas
difficulty: dificil
minutes: 15
tags:
  - isin
  - between
  - sort_values
summary: Filtra por una lista de productos y un rango de unidades, y ordena el resultado.
hints:
  - La primera línea trae productos separados por comas. split(",") la convierte en lista, lista para isin.
  - text: La segunda línea trae el mínimo y el máximo de unidades. between los incluye a los dos.
    after: 2
  - text: Ordena por unidades de mayor a menor. Si no queda ninguna fila, muestra Sin resultados.
    after: 3
tests:
  - in: |-
      pan,queso
      3 12
    files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-03-02,Centro,pan,12,1200
        2026-03-02,Centro,leche,5,990
        2026-03-02,Norte,pan,8,1200
        2026-03-03,Norte,queso,2,4590
        2026-03-03,Centro,queso,3,4590
        2026-03-04,Norte,leche,7,990
        2026-03-04,Centro,pan,15,1200
        2026-03-04,Norte,café,4,3990
    out: |2
              fecha producto  unidades
      0  2026-03-02      pan        12
      2  2026-03-02      pan         8
      4  2026-03-03    queso         3
      Ventas: 3 Unidades: 23
  - in: |-
      leche
      1 4
    files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-03-02,Centro,pan,12,1200
        2026-03-02,Centro,leche,5,990
        2026-03-02,Norte,pan,8,1200
        2026-03-03,Norte,queso,2,4590
        2026-03-03,Centro,queso,3,4590
        2026-03-04,Norte,leche,7,990
        2026-03-04,Centro,pan,15,1200
        2026-03-04,Norte,café,4,3990
    hidden: true
    out: |
      Sin resultados
  - in: |-
      café,leche,pan
      4 8
    files:
      ventas.csv: |
        fecha,local,producto,unidades,precio
        2026-03-02,Centro,pan,12,1200
        2026-03-02,Centro,leche,5,990
        2026-03-02,Norte,pan,8,1200
        2026-03-03,Norte,queso,2,4590
        2026-03-03,Centro,queso,3,4590
        2026-03-04,Norte,leche,7,990
        2026-03-04,Centro,pan,15,1200
        2026-03-04,Norte,café,4,3990
    hidden: true
    out: |2
              fecha producto  unidades
      2  2026-03-02      pan         8
      5  2026-03-04    leche         7
      1  2026-03-02    leche         5
      7  2026-03-04     café         4
      Ventas: 4 Unidades: 24
check: tokens
---

Arma un buscador para `ventas.csv`. La primera línea de la entrada trae uno o más productos separados por comas, y la segunda, un mínimo y un máximo de unidades. Muestra la fecha, el producto y las unidades de las ventas de esos productos que tengan entre el mínimo y el máximo de unidades, ambos incluidos, ordenadas de más a menos unidades. Después muestra cuántas son y cuántas unidades suman. Si ninguna venta cumple, muestra solo `Sin resultados`.

```csv file=ventas.csv
fecha,local,producto,unidades,precio
2026-03-02,Centro,pan,12,1200
2026-03-02,Centro,leche,5,990
2026-03-02,Norte,pan,8,1200
2026-03-03,Norte,queso,2,4590
2026-03-03,Centro,queso,3,4590
2026-03-04,Norte,leche,7,990
2026-03-04,Centro,pan,15,1200
2026-03-04,Norte,café,4,3990
```

Con esta entrada:

```text
pan,queso
3 12
```

la salida es:

```output
        fecha producto  unidades
0  2026-03-02      pan        12
2  2026-03-02      pan         8
4  2026-03-03    queso         3
Ventas: 3 Unidades: 23
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = input().split(",")
rango = input().split()

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
productos = input().split(",")
rango = input().split()
minimo = int(rango[0])
maximo = int(rango[1])

encontradas = ventas[ventas["producto"].isin(productos) & ventas["unidades"].between(minimo, maximo)]
if len(encontradas) == 0:
    print("Sin resultados")
else:
    encontradas = encontradas.sort_values("unidades", ascending=False)
    print(encontradas[["fecha", "producto", "unidades"]])
    print("Ventas:", len(encontradas), "Unidades:", encontradas["unidades"].sum())
```

<!-- explicacion -->
`isin` y `between` ya entregan máscaras, así que se combinan con `&` sin paréntesis extra. Las dos ventas de pan con 12 y 15 unidades muestran el borde: 12 entra porque `between` incluye el máximo, y 15 queda fuera.

<!-- pasos -->
1. La plantilla separa los productos por la coma, y también los dos números. Conviértelos en enteros.
2. La primera condición es que el producto esté en la lista.
3. La segunda, que las unidades estén entre el mínimo y el máximo.
4. Quédate con las filas que cumplen las dos. Si no hay ninguna, muestra solo el aviso.
5. Si hay, ordénalas de más a menos unidades y muestra las columnas, cuántas son y cuánto suman.

<!-- ojo -->
Las filas no se vuelven a numerar.

<!-- pregunta -->
```quiz
question: Se busca «pan» entre 8 y 12. ¿Cuántas ventas aparecen?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Las de 12 y de 8 unidades, porque los extremos cuentan. La de 15 se pasa.
```
