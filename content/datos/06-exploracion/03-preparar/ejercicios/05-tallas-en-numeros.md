---
title: Tallas en números
difficulty: facil
minutes: 8
tags:
  - map
summary: Convierte unas tallas en números que respetan su orden.
hints:
  - 'Un diccionario como {"S": 1, "M": 2, "L": 3, "XL": 4} y map convierten cada talla en su número.'
  - text: Para volver a la talla, usa una lista ordenada de tallas y el promedio redondeado como posición.
    after: 2
tests:
  - files:
      pedidos.csv: |
        pedido,talla
        1,M
        2,L
        3,S
        4,M
        5,XL
        6,M
        7,L
        8,S
        9,M
        10,L
    out: |2
         pedido talla  numero
      0       1     M       2
      1       2     L       3
      2       3     S       1
      3       4     M       2
      4       5    XL       4
      5       6     M       2
      6       7     L       3
      7       8     S       1
      8       9     M       2
      9      10     L       3
      Promedio: 2.30
      Talla típica: M
  - files:
      pedidos.csv: |
        pedido,talla
        1,XL
        2,XL
        3,L
    hidden: true
    out: |2
         pedido talla  numero
      0       1    XL       4
      1       2    XL       4
      2       3     L       3
      Promedio: 3.67
      Talla típica: XL
check: tokens
---

`pedidos.csv` tiene la talla de cada polera pedida en una tienda. Las tallas tienen un orden: `S`, `M`, `L` y `XL`. Agrega una columna `numero` con 1, 2, 3 o 4 según la talla y muestra la tabla. Después muestra el promedio de esa columna con dos decimales y la talla que le corresponde al promedio redondeado.

```csv file=pedidos.csv
pedido,talla
1,M
2,L
3,S
4,M
5,XL
6,M
7,L
8,S
9,M
10,L
```

Con ese archivo:

```output
   pedido talla  numero
0       1     M       2
1       2     L       3
2       3     S       1
3       4     M       2
4       5    XL       4
5       6     M       2
6       7     L       3
7       8     S       1
8       9     M       2
9      10     L       3
Promedio: 2.30
Talla típica: M
```

<!-- plantilla -->
```python
import pandas as pd

pedidos = pd.read_csv("pedidos.csv")
tallas = ["S", "M", "L", "XL"]

```

<!-- solucion -->
```python
import pandas as pd

pedidos = pd.read_csv("pedidos.csv")
tallas = ["S", "M", "L", "XL"]
pedidos["numero"] = pedidos["talla"].map({"S": 1, "M": 2, "L": 3, "XL": 4})
print(pedidos)

promedio = pedidos["numero"].mean()
print(f"Promedio: {promedio:.2f}")
print("Talla típica:", tallas[round(promedio) - 1])
```

<!-- explicacion -->
Como las tallas tienen orden, convertirlas en 1, 2, 3 y 4 conserva ese orden y permite hacer cuentas. Con categorías sin orden, como colores, ese truco inventaría un orden que no existe; para ellas están las columnas indicadoras.

<!-- pasos -->
1. Anota qué número le toca a cada talla y crea la columna.
2. Muestra la tabla.
3. Saca el promedio y muéstralo con dos decimales.
4. Redondéalo y busca qué talla tiene ese número.

<!-- ojo -->
Los números de las tallas parten en 1, y las posiciones de una lista, en 0.

<!-- pregunta -->
```quiz
question: El promedio es 2.6. ¿Cuál es la talla típica?
options:
  - M
  - L
  - XL
answer: 1
explain: Redondeado es 3, y el 3 es la L.
```
