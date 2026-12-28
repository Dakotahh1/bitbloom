---
title: De cero a uno
difficulty: facil
minutes: 8
tags:
  - minmax
  - sort_values
summary: Lleva los puntajes de un concurso a una escala de 0 a 1.
hints:
  - El escalamiento es (puntaje - mínimo) / (máximo - mínimo).
  - text: Agrega la columna, redondéala con round(2) y ordena con sort_values(ascending=False).
    after: 2
tests:
  - files:
      concurso.csv: |
        participante,puntaje
        Ana,72
        Beto,95
        Caro,58
        Dani,81
        Eli,64
    out: |2
        participante  puntaje  escalado
      1         Beto       95      1.00
      3         Dani       81      0.62
      0          Ana       72      0.38
      4          Eli       64      0.16
      2         Caro       58      0.00
  - files:
      concurso.csv: |
        participante,puntaje
        Fer,10
        Gina,30
        Hans,20
        Ivo,50
    hidden: true
    out: |2
        participante  puntaje  escalado
      3          Ivo       50      1.00
      1         Gina       30      0.50
      2         Hans       20      0.25
      0          Fer       10      0.00
check: tokens
---

`concurso.csv` tiene el puntaje de cada participante. Agrega una columna `escalado` con el puntaje llevado a una escala de 0 a 1 con el método mín-máx, redondeada a dos decimales, y muestra la tabla ordenada de mayor a menor. Los puntajes nunca son todos iguales.

```csv file=concurso.csv
participante,puntaje
Ana,72
Beto,95
Caro,58
Dani,81
Eli,64
```

Con ese archivo:

```output
  participante  puntaje  escalado
1         Beto       95      1.00
3         Dani       81      0.62
0          Ana       72      0.38
4          Eli       64      0.16
2         Caro       58      0.00
```

<!-- plantilla -->
```python
import pandas as pd

concurso = pd.read_csv("concurso.csv")

```

<!-- solucion -->
```python
import pandas as pd

concurso = pd.read_csv("concurso.csv")
p = concurso["puntaje"]
concurso["escalado"] = ((p - p.min()) / (p.max() - p.min())).round(2)
print(concurso.sort_values("escalado", ascending=False))
```

<!-- explicacion -->
El mejor puntaje queda en 1 y el peor en 0, y el resto se reparte en proporción. Si todos los puntajes fueran iguales, el máximo menos el mínimo daría 0 y la división no tendría sentido; por eso el enunciado lo descarta.

<!-- pasos -->
1. Toma la columna del puntaje, y busca su menor y su mayor.
2. Réstale el menor a todos y divide por la distancia entre los dos.
3. Redondea y guarda la columna nueva.
4. Muestra la tabla ordenada de mayor a menor.

<!-- ojo -->
El puntaje original también se muestra.

<!-- pregunta -->
```quiz
question: El menor es 50 y el mayor, 90. ¿En cuánto queda un 70?
options:
  - "0.70"
  - "0.50"
  - "0.78"
answer: 1
explain: Está justo en la mitad entre los dos.
```
