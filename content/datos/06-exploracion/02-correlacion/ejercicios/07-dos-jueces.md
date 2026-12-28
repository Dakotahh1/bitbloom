---
title: Dos jueces
difficulty: media
minutes: 10
tags:
  - rank
  - spearman
summary: Compara el orden en que dos jueces ubicaron a los participantes.
hints:
  - 'rank() reemplaza cada puntaje por su lugar, de menor a mayor: el puntaje más bajo queda con 1.'
  - text: La correlación de Spearman entre los dos jueces es la de Pearson entre sus rangos.
    after: 2
tests:
  - files:
      jueces.csv: |
        participante,juez_a,juez_b
        Ana,8.5,7.9
        Bruno,6.2,6.8
        Carla,9.1,8.8
        Diego,7.4,7.0
        Elena,5.8,6.1
        Fabián,7.9,8.2
        Gloria,6.9,6.5
    out: |2
        participante  juez_a  juez_b  rango_a  rango_b
      0          Ana     8.5     7.9      6.0      5.0
      1        Bruno     6.2     6.8      2.0      3.0
      2        Carla     9.1     8.8      7.0      7.0
      3        Diego     7.4     7.0      4.0      4.0
      4        Elena     5.8     6.1      1.0      1.0
      5       Fabián     7.9     8.2      5.0      6.0
      6       Gloria     6.9     6.5      3.0      2.0
      Spearman: 0.93
      Coinciden en el ganador: Carla
  - files:
      jueces.csv: |
        participante,juez_a,juez_b
        Isa,5.0,9.0
        Juan,6.0,8.0
        Karen,7.0,7.0
    hidden: true
    out: |2
        participante  juez_a  juez_b  rango_a  rango_b
      0          Isa     5.0     9.0      1.0      3.0
      1         Juan     6.0     8.0      2.0      2.0
      2        Karen     7.0     7.0      3.0      1.0
      Spearman: -1.00
      No coinciden en el ganador
check: tokens
---

En un concurso, dos jueces le pusieron puntaje a cada participante. `jueces.csv` tiene los dos puntajes. Agrega a la tabla el rango de cada participante según cada juez, con `rank()`, y muéstrala. Después muestra la correlación de Spearman entre los dos jueces con dos decimales y si coinciden en el ganador, el participante con el puntaje más alto. Si no coinciden, la última línea es `No coinciden en el ganador`.

```csv file=jueces.csv
participante,juez_a,juez_b
Ana,8.5,7.9
Bruno,6.2,6.8
Carla,9.1,8.8
Diego,7.4,7.0
Elena,5.8,6.1
Fabián,7.9,8.2
Gloria,6.9,6.5
```

Con ese archivo:

```output
  participante  juez_a  juez_b  rango_a  rango_b
0          Ana     8.5     7.9      6.0      5.0
1        Bruno     6.2     6.8      2.0      3.0
2        Carla     9.1     8.8      7.0      7.0
3        Diego     7.4     7.0      4.0      4.0
4        Elena     5.8     6.1      1.0      1.0
5       Fabián     7.9     8.2      5.0      6.0
6       Gloria     6.9     6.5      3.0      2.0
Spearman: 0.93
Coinciden en el ganador: Carla
```

<!-- plantilla -->
```python
import pandas as pd

jueces = pd.read_csv("jueces.csv")

```

<!-- solucion -->
```python
import pandas as pd

jueces = pd.read_csv("jueces.csv")
jueces["rango_a"] = jueces["juez_a"].rank()
jueces["rango_b"] = jueces["juez_b"].rank()
print(jueces)

r = jueces["juez_a"].corr(jueces["juez_b"], method="spearman")
print(f"Spearman: {r:.2f}")
ganador_a = jueces.loc[jueces["juez_a"].idxmax(), "participante"]
ganador_b = jueces.loc[jueces["juez_b"].idxmax(), "participante"]
if ganador_a == ganador_b:
    print("Coinciden en el ganador:", ganador_a)
else:
    print("No coinciden en el ganador")
```

<!-- explicacion -->
Los jueces usan la escala de forma distinta: uno puede ser más estricto que el otro. Lo que importa en un concurso es el orden, y eso es justo lo que compara Spearman. Que la correlación sea alta no asegura el mismo podio, así que el ganador se revisa aparte.

<!-- pasos -->
1. Crea dos columnas con el lugar de cada participante según cada juez, y muestra la tabla.
2. Calcula la correlación de Spearman entre los dos puntajes.
3. Busca quién tiene el puntaje más alto con cada juez.
4. Compara los dos nombres y muestra el mensaje que corresponde.

<!-- ojo -->
El rango no es el puesto en el concurso: se cuenta desde el puntaje más bajo.

<!-- pregunta -->
```quiz
question: Un juez puso 8.0, 9.5 y 6.0. ¿Qué rango tiene el 8.0?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: El 6.0 es el 1 y el 9.5 es el 3.
```
