---
title: Llamadas por agente
difficulty: facil
minutes: 8
tags:
  - groupby
  - size
summary: Cuenta las llamadas de cada agente y suma sus minutos.
hints:
  - groupby("agente").size() cuenta las filas de cada agente.
  - text: 'Para los minutos, elige la columna después de agrupar: groupby("agente")["minutos"].sum().'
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
    out: |
      agente
      Rosa      5
      Sofía     3
      Tomás     3
      Víctor    1
      dtype: int64
      agente
      Rosa      27.5
      Sofía     20.4
      Tomás     35.7
      Víctor     5.4
      Name: minutos, dtype: float64
      Más llamadas: Rosa
  - files:
      llamadas.csv: |
        agente,minutos,resuelta
        Isa,3.0,si
        Juan,4.5,no
        Juan,2.5,si
    hidden: true
    out: |
      agente
      Isa     1
      Juan    2
      dtype: int64
      agente
      Isa     3.0
      Juan    7.0
      Name: minutos, dtype: float64
      Más llamadas: Juan
check: tokens
---

`llamadas.csv` tiene las llamadas que atendió un equipo de soporte: el agente, la duración en minutos y si el problema se resolvió. Muestra cuántas llamadas atendió cada agente y cuántos minutos sumó, con un decimal. Termina con el agente que atendió más llamadas.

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
agente
Rosa      5
Sofía     3
Tomás     3
Víctor    1
dtype: int64
agente
Rosa      27.5
Sofía     20.4
Tomás     35.7
Víctor     5.4
Name: minutos, dtype: float64
Más llamadas: Rosa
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
cuantas = llamadas.groupby("agente").size()
print(cuantas)
print(llamadas.groupby("agente")["minutos"].sum().round(1))
print("Más llamadas:", cuantas.idxmax())
```

<!-- explicacion -->
`size()` cuenta filas, sin mirar ninguna columna en particular. El resultado es una Series con un valor por agente, y su `idxmax` es la etiqueta del mayor, es decir, el nombre del agente.

<!-- pasos -->
1. Agrupa por agente y cuenta las filas de cada grupo.
2. Agrupa de nuevo y suma los minutos.
3. El que atendió más es la etiqueta del conteo más alto.

<!-- ojo -->
Quien atendió más llamadas no siempre es quien sumó más minutos.

<!-- pregunta -->
```quiz
question: Un agente atendió 2 llamadas, de 10 y de 5.5 minutos. ¿Qué sale junto a su nombre en la segunda lista?
options:
  - "2"
  - "7.8"
  - "15.5"
answer: 2
explain: Ahí van los minutos que sumó.
```
