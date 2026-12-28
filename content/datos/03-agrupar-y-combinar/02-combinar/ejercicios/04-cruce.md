---
title: Notas y asistencia
difficulty: dificil
minutes: 15
tags:
  - merge
  - outer
  - indicator
summary: Cruza dos listas de estudiantes y encuentra quién falta en cada una.
hints:
  - Un merge con how="outer" conserva a todos, estén en una lista o en las dos.
  - text: Con indicator=True aparece la columna _merge, que vale both, left_only o right_only.
    after: 2
  - text: Filtra por cada valor de _merge y convierte los roles en lista con list().
    after: 3
tests:
  - files:
      notas.csv: |
        rol,nota
        2101,5.8
        2102,3.9
        2103,6.5
        2105,5.4
      asistencia.csv: |
        rol,asistencia
        2101,0.92
        2103,0.98
        2104,0.60
        2105,0.88
    out: |
      En las dos: 3
      Solo nota: [2102]
      Solo asistencia: [2104]
  - files:
      notas.csv: |
        rol,nota
        2201,6.6
      asistencia.csv: |
        rol,asistencia
        2201,0.95
    hidden: true
    out: |
      En las dos: 1
      Solo nota: []
      Solo asistencia: []
---

Dos sistemas llevan datos del mismo curso: `notas.csv` y `asistencia.csv`. Cruza las listas por rol y muestra cuántos estudiantes aparecen en las dos, los roles de quienes solo tienen nota y los de quienes solo tienen asistencia.

```csv file=notas.csv
rol,nota
2101,5.8
2102,3.9
2103,6.5
2105,5.4
```

```csv file=asistencia.csv
rol,asistencia
2101,0.92
2103,0.98
2104,0.60
2105,0.88
```

Con esos archivos, la salida es:

```output
En las dos: 3
Solo nota: [2102]
Solo asistencia: [2104]
```

<!-- plantilla -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")
asistencia = pd.read_csv("asistencia.csv")

```

<!-- solucion -->
```python
import pandas as pd

notas = pd.read_csv("notas.csv")
asistencia = pd.read_csv("asistencia.csv")
cruce = notas.merge(asistencia, on="rol", how="outer", indicator=True)

print("En las dos:", (cruce["_merge"] == "both").sum())
print("Solo nota:", list(cruce.loc[cruce["_merge"] == "left_only", "rol"]))
print("Solo asistencia:", list(cruce.loc[cruce["_merge"] == "right_only", "rol"]))
```

<!-- explicacion -->
`outer` es el único `how` que no pierde a nadie, e `indicator=True` dice de dónde salió cada fila. Así revisas en un paso si dos fuentes de datos están completas antes de analizarlas juntas.

<!-- pasos -->
1. Une las dos listas por rol, conservando a todos, tengan pareja o no.
2. Pide que la unión anote de dónde vino cada fila.
3. Cuenta las que vienen de las dos.
4. Muestra los roles de las que vienen solo de la primera, y después los de las que vienen solo de la segunda.

<!-- ojo -->
Las dos últimas líneas muestran roles, y no notas ni asistencias.

<!-- pregunta -->
```quiz
question: El rol 2110 está en asistencia.csv y no en notas.csv. ¿En qué línea aparece?
options:
  - En las dos
  - Solo nota
  - Solo asistencia
answer: 2
explain: Tiene asistencia, y le falta la nota.
```
