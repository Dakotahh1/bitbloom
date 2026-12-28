---
title: Pasos y minutos activos
difficulty: media
minutes: 10
tags:
  - plot
  - scatter
  - pandas
summary: Grafica una relación con el método plot de pandas y encuentra el día más activo.
hints:
  - datos.plot(kind="scatter", x="pasos", y="minutos") dibuja la dispersión.
  - text: Para el día más activo, usa idxmax() sobre la columna minutos y loc para sacar el nombre del día.
    after: 2
tests:
  - files:
      actividad.csv: |
        dia,pasos,minutos
        lun,8200,62
        mar,10450,75
        mié,6300,41
        jue,12010,90
        vie,9800,70
        sáb,4100,30
        dom,15020,118
    figures: 1
    out: |
      Día más activo: dom
      Promedio de pasos: 9411
  - files:
      actividad.csv: |
        dia,pasos,minutos
        lun,3000,20
        mar,3500,25
    hidden: true
    figures: 1
    out: |
      Día más activo: mar
      Promedio de pasos: 3250
---

`actividad.csv` tiene los pasos y los minutos de actividad de cada día de una semana. Usa el método `plot` del DataFrame para dibujar un gráfico de dispersión con los pasos en el eje x y los minutos en el eje y, con un título, y muéstralo. Después muestra el día con más minutos y el promedio de pasos, sin decimales.

```csv file=actividad.csv
dia,pasos,minutos
lun,8200,62
mar,10450,75
mié,6300,41
jue,12010,90
vie,9800,70
sáb,4100,30
dom,15020,118
```

Con ese archivo, el texto que muestra el programa es:

```output
Día más activo: dom
Promedio de pasos: 9411
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

datos = pd.read_csv("actividad.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

datos = pd.read_csv("actividad.csv")
datos.plot(kind="scatter", x="pasos", y="minutos", title="Pasos y minutos activos")
plt.show()

mas_activo = datos.loc[datos["minutos"].idxmax(), "dia"]
print("Día más activo:", mas_activo)
print(f"Promedio de pasos: {datos['pasos'].mean():.0f}")
```

<!-- explicacion -->
`idxmax` entrega la etiqueta de la fila con más minutos, y `loc` la usa para sacar el día. La dispersión deja ver de un vistazo que los pasos y los minutos suben juntos.

<!-- pasos -->
1. Pide a la tabla un gráfico de dispersión: di qué columna va en cada eje y ponle un título.
2. Muéstralo.
3. Busca la fila con más minutos y toma de ella el día.
4. Saca el promedio de los pasos y muéstralo sin decimales.

<!-- ojo -->
El día más activo es el que tiene más minutos, y no el que tiene más pasos.

<!-- pregunta -->
```quiz
question: ¿Cuántos puntos tiene el gráfico?
options:
  - "2"
  - "7"
  - "14"
answer: 1
explain: Uno por día, con sus pasos y sus minutos.
```
