---
title: Filtrar y ordenar
minutes: 16
---

Filtrar un DataFrame funciona como con los arreglos de NumPy: una comparación entrega una máscara, y la máscara entre corchetes deja solo las filas que cumplen.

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

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
centro = ventas[ventas["local"] == "Centro"]
print(centro)
print("Filas:", len(centro))
```

## Varias condiciones

Las condiciones se combinan con `&` (y), `|` (o) y `~` (no), cada una entre paréntesis, igual que en NumPy:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas[(ventas["local"] == "Norte") & (ventas["unidades"] >= 5)])
print(ventas[~(ventas["producto"] == "pan")])
```

```pip
idea: Si la condición queda larga, guarda cada parte en una variable con un nombre claro, y después júntalas.
question: ¿Qué filas deja (local es Norte) | (unidades más de 10)?
options:
  - Las de Norte con más de 10 unidades
  - Todas las de Norte, y también las de otros locales con más de 10
  - Solo las que no son de Norte
answer: 1
explain: "La barra es «o»: basta con cumplir una de las dos."
```

Dos atajos ahorran comparaciones largas:

- `isin(lista)` revisa si el valor está en una lista.
- `between(a, b)` revisa si el valor está entre `a` y `b`, ambos incluidos.

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas[ventas["producto"].isin(["queso", "café"])])
print(ventas[ventas["precio"].between(1000, 4000)])
```

## Ordenar

`sort_values` ordena por una columna. Con `ascending=False`, de mayor a menor:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
print(ventas.sort_values("total", ascending=False))
```

Para ordenar por varias columnas pasa una lista. El orden de cada una va en otra lista: aquí, local de la A a la Z y, dentro de cada local, del total mayor al menor.

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
ventas["total"] = ventas["unidades"] * ventas["precio"]
ordenadas = ventas.sort_values(["local", "total"], ascending=[True, False])
print(ordenadas[["local", "producto", "total"]])
```

Si solo te interesan los primeros, `nlargest(n, columna)` y `nsmallest(n, columna)` entregan las `n` filas con los valores más altos o más bajos.

## El índice después de filtrar

Filtrar u ordenar no renumera las filas: cada una conserva su etiqueta original. Si quieres una numeración nueva desde 0, usa `reset_index(drop=True)`:

```python run
import pandas as pd

ventas = pd.read_csv("ventas.csv")
top = ventas.nlargest(3, "unidades")
print(top)
print(top.reset_index(drop=True))
```

Sin `drop=True`, el índice viejo se guarda como una columna nueva llamada `index`.

```pip
idea: Después de filtrar, la primera fila se pide con iloc[0]. Con loc[0] buscas la que se llamaba 0, que quizás ya no está.
```

```quiz
question: ¿Qué filas entrega ventas[ventas["unidades"].between(5, 8)]?
options:
  - Las de 5, 6, 7 y 8 unidades
  - Las de 6 y 7 unidades
  - Las de 5, 6 y 7 unidades
answer: 0
explain: between incluye los dos extremos, salvo que le digas otra cosa con inclusive.
```
