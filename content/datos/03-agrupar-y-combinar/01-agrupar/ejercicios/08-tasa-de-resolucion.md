---
title: Tasa de resolución
difficulty: dificil
minutes: 15
tags:
  - agg
  - filtrar
  - sort_values
summary: Calcula qué porcentaje de sus llamadas resolvió cada agente y arma un ranking.
hints:
  - Una columna con resuelta == "si" vale True o False. Su promedio por grupo es la proporción de llamadas resueltas.
  - text: Con agg y nombres arma la cuenta, el promedio de minutos y la tasa en una sola tabla. Filtra después los agentes con menos de 3 llamadas.
    after: 2
tests:
  - files:
      llamadas.csv: |
        agente,minutos,resuelta
        Rosa,6.5,si
        Tomás,12.0,no
        Rosa,4.2,si
        Sofía,8.8,si
        Tomás,9.5,si
        Rosa,7.1,no
        Sofía,5.0,si
        Rosa,3.9,si
        Tomás,14.2,no
        Sofía,6.6,no
        Víctor,5.4,si
        Rosa,5.8,si
    out: |2
              llamadas  minutos  tasa
      agente
      Rosa           5      5.5  80.0
      Sofía          3      6.8  66.7
      Tomás          3     11.9  33.3
  - files:
      llamadas.csv: |
        agente,minutos,resuelta
        Isa,3.0,si
        Isa,4.0,no
        Isa,5.0,si
        Juan,4.5,no
        Juan,2.5,si
        Juan,6.0,si
    hidden: true
    out: |2
              llamadas  minutos  tasa
      agente
      Isa            3      4.0  66.7
      Juan           3      4.3  66.7
check: tokens
---

Con las mismas llamadas, arma una tabla con una fila por agente y tres columnas: `llamadas`, cuántas atendió; `minutos`, su duración promedio con un decimal; y `tasa`, el porcentaje de llamadas resueltas, también con un decimal.

Deja solo a los agentes con al menos 3 llamadas, porque con menos la tasa no dice mucho. Ordena la tabla de mayor a menor tasa y, si dos empatan, por menos minutos promedio primero.

```csv file=llamadas.csv
agente,minutos,resuelta
Rosa,6.5,si
Tomás,12.0,no
Rosa,4.2,si
Sofía,8.8,si
Tomás,9.5,si
Rosa,7.1,no
Sofía,5.0,si
Rosa,3.9,si
Tomás,14.2,no
Sofía,6.6,no
Víctor,5.4,si
Rosa,5.8,si
```

Con ese archivo:

```output
        llamadas  minutos  tasa
agente
Rosa           5      5.5  80.0
Sofía          3      6.8  66.7
Tomás          3     11.9  33.3
```

<!-- plantilla -->
```python
import pandas as pd

llamadas = pd.read_csv("llamadas.csv")

```

<!-- solucion -->
```python
import pandas as pd

llamadas = pd.read_csv("llamadas.csv")
llamadas["ok"] = llamadas["resuelta"] == "si"
tabla = llamadas.groupby("agente").agg(
    llamadas=("minutos", "count"),
    minutos=("minutos", "mean"),
    tasa=("ok", "mean"),
)
tabla["minutos"] = tabla["minutos"].round(1)
tabla["tasa"] = (tabla["tasa"] * 100).round(1)

tabla = tabla[tabla["llamadas"] >= 3]
print(tabla.sort_values(["tasa", "minutos"], ascending=[False, True]))
```

<!-- explicacion -->
Al promediar una columna de `True` y `False`, cada `True` cuenta como 1 y cada `False` como 0, así que el promedio es la proporción de resueltas. El filtro va después de agrupar, sobre la tabla resumen: antes de agrupar todavía no se sabe cuántas llamadas tiene cada agente.

<!-- pasos -->
1. Crea una columna que diga, con verdadero o falso, si cada llamada se resolvió.
2. Agrupa por agente y pide tres resúmenes con nombre. El promedio de verdaderos y falsos es la proporción.
3. Redondea los minutos, y pasa la tasa a porcentaje con un decimal.
4. Deja a quienes tienen al menos 3 llamadas.
5. Ordena por tasa, de mayor a menor. En los empates, primero va quien tiene menos minutos.

<!-- ojo -->
El filtro mira cuántas llamadas tiene cada agente, así que va después de agrupar.

<!-- pregunta -->
```quiz
question: Un agente resolvió 3 de sus 4 llamadas. ¿Cuál es su tasa?
options:
  - "3.0"
  - "0.8"
  - "75.0"
answer: 2
explain: "Se pide como porcentaje: 3 de 4 son el 75 %."
```
