---
title: Las ventas de un local
difficulty: facil
minutes: 8
tags:
  - filtrar
summary: Filtra las ventas del local que se lee por teclado.
hints:
  - Lee el nombre con input() y compáralo con la columna local para armar la máscara.
  - text: Si el filtro queda vacío, len(...) es 0. En ese caso muestra el mensaje en vez de la tabla.
    after: 2
tests:
  - in: Norte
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
        producto  unidades
      2      pan         8
      3    queso         2
      5    leche         7
      7     café         4
      Ventas: 4
  - in: Centro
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
        producto  unidades
      0      pan        12
      1    leche         5
      4    queso         3
      6      pan        15
      Ventas: 4
  - in: Sur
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
      Sin ventas en Sur
check: tokens
---

Lee el nombre de un local y muestra, de `ventas.csv`, el producto y las unidades de cada venta de ese local. Después muestra cuántas ventas tuvo. Si el local no tiene ventas, muestra `Sin ventas en` seguido del nombre.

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

Con la entrada `Norte`:

```output
  producto  unidades
2      pan         8
3    queso         2
5    leche         7
7     café         4
Ventas: 4
```

<!-- plantilla -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
local = input()

```

<!-- solucion -->
```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
local = input()

del_local = ventas[ventas["local"] == local]
if len(del_local) == 0:
    print("Sin ventas en", local)
else:
    print(del_local[["producto", "unidades"]])
    print("Ventas:", len(del_local))
```

<!-- explicacion -->
El filtro conserva las etiquetas originales de las filas, por eso la tabla del local `Norte` empieza en la fila 2. Revisar `len` antes de mostrar evita imprimir una tabla vacía, que pandas muestra como `Empty DataFrame`.

<!-- pasos -->
1. Compara la columna del local con el nombre que leíste: eso dice qué filas sirven.
2. Quédate con esas filas en una tabla aparte.
3. Si quedó sin filas, muestra el aviso.
4. Si no, muestra las dos columnas y cuántas filas son.

<!-- ojo -->
Las filas conservan el número que tenían en el archivo.

<!-- pregunta -->
```quiz
question: Llega la entrada «Sur», que no aparece en el archivo. ¿Qué se muestra?
options:
  - "Ventas: 0"
  - Sin ventas en Sur
  - "Una tabla vacía y Ventas: 0"
answer: 1
explain: "Sin ventas no hay tabla ni conteo: solo el aviso."
```
