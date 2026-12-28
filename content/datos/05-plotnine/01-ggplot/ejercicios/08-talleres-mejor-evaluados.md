---
title: Talleres mejor evaluados
difficulty: dificil
minutes: 15
tags:
  - agg
  - geom_col
  - reset_index
summary: Resume las evaluaciones de cada taller, descarta los que tienen pocas y grafica el resto.
hints:
  - agg(promedio=("nota", "mean"), evaluaciones=("nota", "count")) arma el resumen en una sola tabla.
  - text: Filtra el resumen, redondea el promedio y usa reset_index() para que taller vuelva a ser una columna que plotnine pueda usar.
    after: 2
tests:
  - files:
      evaluaciones.csv: |
        taller,nota
        Cerámica,6.1
        Fotografía,5.4
        Cerámica,6.5
        Teatro,6.8
        Fotografía,5.9
        Cerámica,5.8
        Guitarra,4.9
        Fotografía,6.2
        Teatro,6.4
        Guitarra,5.5
        Fotografía,5.1
        Guitarra,5.2
        Cerámica,6.0
    figures: 1
    out: |2
             taller  promedio  evaluaciones
      0    Cerámica      6.10             4
      1  Fotografía      5.65             4
      2    Guitarra      5.20             3
  - files:
      evaluaciones.csv: |
        taller,nota
        Yoga,6.0
        Yoga,7.0
        Yoga,5.0
        Ajedrez,4.0
    hidden: true
    figures: 1
    out: |2
        taller  promedio  evaluaciones
      0   Yoga       6.0             3
check: tokens
---

`evaluaciones.csv` tiene la nota que le puso cada participante al taller que tomó. Arma una tabla con el promedio de cada taller, con dos decimales, y cuántas evaluaciones tiene. Deja solo los talleres con al menos 3 evaluaciones, ordénalos de mejor a peor promedio y muestra la tabla.

Después grafica con plotnine el promedio de esos talleres con barras de color `seagreen`, el título `Talleres mejor evaluados` y `Taller` y `Nota promedio` como nombres de los ejes.

```csv file=evaluaciones.csv
taller,nota
Cerámica,6.1
Fotografía,5.4
Cerámica,6.5
Teatro,6.8
Fotografía,5.9
Cerámica,5.8
Guitarra,4.9
Fotografía,6.2
Teatro,6.4
Guitarra,5.5
Fotografía,5.1
Guitarra,5.2
Cerámica,6.0
```

Con ese archivo:

```output
       taller  promedio  evaluaciones
0    Cerámica      6.10             4
1  Fotografía      5.65             4
2    Guitarra      5.20             3
```

<!-- plantilla -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs

evaluaciones = pd.read_csv("evaluaciones.csv")

```

<!-- solucion -->
```python
import pandas as pd
from plotnine import ggplot, aes, geom_col, labs

evaluaciones = pd.read_csv("evaluaciones.csv")
resumen = evaluaciones.groupby("taller").agg(
    promedio=("nota", "mean"),
    evaluaciones=("nota", "count"),
)
resumen = resumen[resumen["evaluaciones"] >= 3]
resumen["promedio"] = resumen["promedio"].round(2)
resumen = resumen.sort_values("promedio", ascending=False).reset_index()
print(resumen)

p = (
    ggplot(resumen, aes(x="taller", y="promedio"))
    + geom_col(fill="seagreen")
    + labs(title="Talleres mejor evaluados", x="Taller", y="Nota promedio")
)
p.show()
```

<!-- explicacion -->
Teatro tiene el mejor promedio, pero con solo dos evaluaciones: un tercer participante podría cambiarlo mucho. Por eso se filtra por cantidad antes de comparar. plotnine ordena las barras por nombre y no por el orden de la tabla.

<!-- pasos -->
1. Agrupa por taller y pide dos resúmenes con nombre: el promedio y cuántas evaluaciones tiene.
2. Deja los que tienen al menos 3 evaluaciones.
3. Redondea, ordena de mejor a peor y devuelve el taller a una columna. Muestra la tabla.
4. Dibuja barras con la altura ya calculada, del color que se pide.
5. Agrega el título y los nombres de los ejes, y muéstralo.

<!-- ojo -->
El gráfico lleva solo los talleres que quedaron en la tabla.

<!-- pregunta -->
```quiz
question: Un taller tiene solo dos notas, 7.0 y 6.8. ¿Aparece en la tabla?
options:
  - Sí, primero
  - "No"
  - Sí, pero al final
answer: 1
explain: Le falta una evaluación. Con tan pocas, el promedio dice poco.
```
