---
title: Marzo y abril
difficulty: media
minutes: 10
tags:
  - concat
  - groupby
summary: Apila dos archivos mensuales, marca el mes de cada fila y resume por mes y local.
hints:
  - Agrega una columna mes a cada tabla antes de juntarlas con pd.concat([...], ignore_index=True).
  - text: Para el resumen, agrupa por mes y local y suma el total.
    after: 2
tests:
  - files:
      marzo.csv: |
        fecha,local,total
        2026-03-30,Centro,152000
        2026-03-31,Centro,98000
        2026-03-31,Norte,61000
      abril.csv: |
        fecha,local,total
        2026-04-01,Centro,130500
        2026-04-02,Centro,171000
        2026-04-02,Norte,88000
    out: |
      Filas: 6
      mes    local
      abril  Centro    301500
             Norte      88000
      marzo  Centro    250000
             Norte      61000
      Name: total, dtype: int64
  - files:
      marzo.csv: |
        fecha,local,total
        2026-03-29,Sur,45000
      abril.csv: |
        fecha,local,total
        2026-04-05,Sur,52000
        2026-04-06,Sur,48000
    hidden: true
    out: |
      Filas: 3
      mes    local
      abril  Sur      100000
      marzo  Sur       45000
      Name: total, dtype: int64
check: tokens
---

`marzo.csv` y `abril.csv` tienen las mismas columnas. Júntalos en una sola tabla agregando una columna `mes` con el texto `marzo` o `abril`. Muestra cuántas filas quedaron y el total de cada mes en cada local.

```csv file=marzo.csv
fecha,local,total
2026-03-30,Centro,152000
2026-03-31,Centro,98000
2026-03-31,Norte,61000
```

```csv file=abril.csv
fecha,local,total
2026-04-01,Centro,130500
2026-04-02,Centro,171000
2026-04-02,Norte,88000
```

Con esos archivos, la salida es:

```output
Filas: 6
mes    local
abril  Centro    301500
       Norte      88000
marzo  Centro    250000
       Norte      61000
Name: total, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd

marzo = pd.read_csv("marzo.csv")
abril = pd.read_csv("abril.csv")

```

<!-- solucion -->
```python
import pandas as pd

marzo = pd.read_csv("marzo.csv")
abril = pd.read_csv("abril.csv")
marzo["mes"] = "marzo"
abril["mes"] = "abril"
todo = pd.concat([marzo, abril], ignore_index=True)
print("Filas:", len(todo))
print(todo.groupby(["mes", "local"])["total"].sum())
```

<!-- explicacion -->
Sin la columna `mes`, después de apilar no habría forma de saber de qué archivo venía cada fila. El resultado de `groupby` ordena los meses por orden alfabético, por eso `abril` aparece antes que `marzo`.

<!-- pasos -->
1. Agrega a cada tabla una columna con su mes, antes de juntarlas.
2. Pon una debajo de la otra.
3. Muestra cuántas filas quedaron.
4. Agrupa por mes y por local, y suma el total.

<!-- ojo -->
Al agrupar, los meses salen en orden alfabético, así que abril va antes que marzo.

<!-- pregunta -->
```quiz
question: Marzo tiene 4 filas y abril tiene 5. ¿Cuántas quedan al juntarlos?
options:
  - "5"
  - "9"
  - "20"
answer: 1
explain: Una tabla va debajo de la otra, y no se pierde ninguna fila.
```
