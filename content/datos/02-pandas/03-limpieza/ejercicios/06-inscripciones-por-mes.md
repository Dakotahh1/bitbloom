---
title: Inscripciones por mes
difficulty: media
minutes: 10
tags:
  - to_datetime
  - dt
summary: Convierte fechas y cuenta las inscripciones de cada mes.
hints:
  - pd.to_datetime convierte la columna. Después, min() y max() dan la primera y la última fecha.
  - text: La resta de dos fechas es el plazo entre ellas, y .dt.month entrega el mes de cada fecha.
    after: 2
tests:
  - files:
      inscripciones.csv: |
        nombre,fecha
        Ana,2026-03-04
        Bruno,2026-03-18
        Carla,2026-04-02
        Diego,2026-03-25
        Elena,2026-05-11
        Fabián,2026-04-20
        Gloria,2026-03-30
    out: |
      Primera: 2026-03-04 00:00:00
      Última: 2026-05-11 00:00:00
      Plazo: 68 days 00:00:00
      fecha
      3    4
      4    2
      5    1
      Name: count, dtype: int64
      Mes con más inscripciones: 3
  - files:
      inscripciones.csv: |
        nombre,fecha
        Isa,2026-08-01
        Juan,2026-08-03
        Karen,2026-09-15
    hidden: true
    out: |
      Primera: 2026-08-01 00:00:00
      Última: 2026-09-15 00:00:00
      Plazo: 45 days 00:00:00
      fecha
      8    2
      9    1
      Name: count, dtype: int64
      Mes con más inscripciones: 8
check: tokens
---

`inscripciones.csv` tiene la fecha en que se inscribió cada persona en un taller. Convierte la fecha y muestra la primera inscripción, la última y el plazo entre ellas. Después muestra cuántas inscripciones hubo en cada mes, del mes con más al mes con menos, y el número del mes con más.

```csv file=inscripciones.csv
nombre,fecha
Ana,2026-03-04
Bruno,2026-03-18
Carla,2026-04-02
Diego,2026-03-25
Elena,2026-05-11
Fabián,2026-04-20
Gloria,2026-03-30
```

Con ese archivo:

```output
Primera: 2026-03-04 00:00:00
Última: 2026-05-11 00:00:00
Plazo: 68 days 00:00:00
fecha
3    4
4    2
5    1
Name: count, dtype: int64
Mes con más inscripciones: 3
```

<!-- plantilla -->
```python
import pandas as pd

inscripciones = pd.read_csv("inscripciones.csv")

```

<!-- solucion -->
```python
import pandas as pd

inscripciones = pd.read_csv("inscripciones.csv")
fechas = pd.to_datetime(inscripciones["fecha"])
print("Primera:", fechas.min())
print("Última:", fechas.max())
print("Plazo:", fechas.max() - fechas.min())

por_mes = fechas.dt.month.value_counts()
print(por_mes)
print("Mes con más inscripciones:", por_mes.idxmax())
```

<!-- explicacion -->
Mientras la fecha es texto, `max()` compara letra por letra y restar dos fechas da error. Convertida, pandas entiende que son días del calendario: la resta da el plazo y `.dt.month` saca el mes de cada una.

<!-- pasos -->
1. Convierte la columna de texto en fechas.
2. Con las fechas puedes pedir la menor, la mayor y restarlas.
3. Saca el número del mes de cada una.
4. Cuenta cuántas veces aparece cada mes: ya sale del que tiene más al que tiene menos.
5. El mes con más es la etiqueta del conteo más alto.

<!-- ojo -->
Las fechas y el plazo se muestran tal como los entrega pandas, con la hora.

<!-- pregunta -->
```quiz
question: Las fechas son 2026-04-10, 2026-03-28 y 2026-04-02. ¿Cuál es la primera inscripción?
options:
  - "2026-04-10"
  - "2026-03-28"
  - "2026-04-02"
answer: 1
explain: La primera es la más antigua, y no la que está primero en el archivo.
```
