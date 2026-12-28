---
title: Estado de las tareas
difficulty: media
minutes: 10
tags:
  - loc
  - condiciones
  - sort_values
summary: Marca cada tarea como a tiempo, urgente o atrasada según los días que le quedan.
hints:
  - Crea la columna con "a tiempo" para todas y cambia después las que cumplen cada condición con loc.
  - text: 'Cambia primero las urgentes y después las atrasadas: una tarea atrasada también tiene menos de 3 días.'
    after: 2
tests:
  - files:
      tareas.csv: |
        tarea,responsable,dias
        Informe,Ana,5
        Presupuesto,Bruno,-2
        Afiche,Carla,1
        Encuesta,Diego,0
        Planilla,Elena,9
        Charla,Fabián,2
        Inventario,Gloria,4
        Sitio web,Hugo,12
    out: |2
               tarea  dias    estado
      1  Presupuesto    -2  atrasada
      3     Encuesta     0   urgente
      2       Afiche     1   urgente
      5       Charla     2   urgente
      6   Inventario     4  a tiempo
      0      Informe     5  a tiempo
      4     Planilla     9  a tiempo
      7    Sitio web    12  a tiempo
      estado
      a tiempo    4
      urgente     3
      atrasada    1
      Name: count, dtype: int64
  - files:
      tareas.csv: |
        tarea,responsable,dias
        A,Isa,-5
        B,Juan,3
        C,Karen,-1
    hidden: true
    out: |2
        tarea  dias    estado
      0     A    -5  atrasada
      2     C    -1  atrasada
      1     B     3  a tiempo
      estado
      atrasada    2
      a tiempo    1
      Name: count, dtype: int64
check: tokens
---

`tareas.csv` tiene las tareas de un equipo y los días que quedan para su plazo; un número negativo significa que el plazo ya pasó. Agrega una columna `estado`: `atrasada` si le quedan menos de 0 días, `urgente` si le quedan de 0 a 2, y `a tiempo` en otro caso. Muestra la tarea, los días y el estado, de la que tiene menos días a la que tiene más, y después cuántas tareas hay en cada estado.

```csv file=tareas.csv
tarea,responsable,dias
Informe,Ana,5
Presupuesto,Bruno,-2
Afiche,Carla,1
Encuesta,Diego,0
Planilla,Elena,9
Charla,Fabián,2
Inventario,Gloria,4
Sitio web,Hugo,12
```

Con ese archivo:

```output
         tarea  dias    estado
1  Presupuesto    -2  atrasada
3     Encuesta     0   urgente
2       Afiche     1   urgente
5       Charla     2   urgente
6   Inventario     4  a tiempo
0      Informe     5  a tiempo
4     Planilla     9  a tiempo
7    Sitio web    12  a tiempo
estado
a tiempo    4
urgente     3
atrasada    1
Name: count, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd

tareas = pd.read_csv("tareas.csv")

```

<!-- solucion -->
```python
import pandas as pd

tareas = pd.read_csv("tareas.csv")
tareas["estado"] = "a tiempo"
tareas.loc[tareas["dias"] < 3, "estado"] = "urgente"
tareas.loc[tareas["dias"] < 0, "estado"] = "atrasada"

print(tareas.sort_values("dias")[["tarea", "dias", "estado"]])
print(tareas["estado"].value_counts())
```

<!-- explicacion -->
El orden de las asignaciones importa: la segunda pisa a la primera en las filas que cumplen las dos condiciones. También se puede escribir la condición completa de las urgentes, `(tareas["dias"] >= 0) & (tareas["dias"] < 3)`, y entonces el orden da igual.

<!-- pasos -->
1. Crea la columna del estado con el mismo valor para todas: a tiempo.
2. Cambia a urgente las que tienen pocos días.
3. Cambia a atrasada las que ya se pasaron. El orden importa, porque manda el último cambio.
4. Ordena por los días y muestra las tres columnas.
5. Cuenta cuántas tareas hay en cada estado.

<!-- ojo -->
La persona responsable no se muestra.

<!-- pregunta -->
```quiz
question: Una tarea vence hoy, así que le quedan 0 días. ¿Qué estado lleva?
options:
  - atrasada
  - urgente
  - a tiempo
answer: 1
explain: Atrasada es con menos de 0. Desde 0 hasta 2 es urgente.
```
