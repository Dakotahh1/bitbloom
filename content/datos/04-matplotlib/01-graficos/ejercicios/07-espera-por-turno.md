---
title: Espera por turno
difficulty: media
minutes: 10
tags:
  - boxplot
  - filtrar
summary: Compara los minutos de espera de la mañana y la tarde con un diagrama de caja.
hints:
  - Separa los minutos de cada turno con un filtro, por ejemplo espera[espera["turno"] == "mañana"]["minutos"].
  - text: plt.boxplot recibe una lista con los dos grupos, y tick_labels pone el nombre de cada caja.
    after: 2
tests:
  - files:
      espera.csv: |
        turno,minutos
        mañana,5
        mañana,8
        tarde,10
        mañana,12
        tarde,14
        mañana,7
        tarde,22
        mañana,6
        tarde,9
        mañana,9
        tarde,18
        mañana,15
        tarde,12
        mañana,4
        tarde,25
        tarde,11
    figures: 1
    out: |
      Mediana en la mañana: 7.5
      Mediana en la tarde: 13.0
  - files:
      espera.csv: |
        turno,minutos
        mañana,3
        mañana,5
        tarde,8
        tarde,10
        tarde,12
    hidden: true
    figures: 1
    out: |
      Mediana en la mañana: 4.0
      Mediana en la tarde: 10.0
check: tokens
---

`espera.csv` tiene los minutos que esperó cada cliente de un banco, según el turno en que llegó. Muestra la mediana de la espera de cada turno, con un decimal. Después dibuja un diagrama de caja con los dos turnos lado a lado, con las etiquetas `Mañana` y `Tarde`, el título `Minutos de espera` y `Minutos` como nombre del eje y.

```csv file=espera.csv
turno,minutos
mañana,5
mañana,8
tarde,10
mañana,12
tarde,14
mañana,7
tarde,22
mañana,6
tarde,9
mañana,9
tarde,18
mañana,15
tarde,12
mañana,4
tarde,25
tarde,11
```

Con ese archivo:

```output
Mediana en la mañana: 7.5
Mediana en la tarde: 13.0
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

espera = pd.read_csv("espera.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

espera = pd.read_csv("espera.csv")
manana = espera[espera["turno"] == "mañana"]["minutos"]
tarde = espera[espera["turno"] == "tarde"]["minutos"]
print(f"Mediana en la mañana: {manana.median():.1f}")
print(f"Mediana en la tarde: {tarde.median():.1f}")

plt.boxplot([manana, tarde], tick_labels=["Mañana", "Tarde"])
plt.title("Minutos de espera")
plt.ylabel("Minutos")
plt.show()
```

<!-- explicacion -->
La línea del medio de cada caja es la mediana, la misma que se muestra con números. La caja abarca la mitad central de los datos, así que también se ve que en la tarde las esperas no solo son más largas, sino también más dispares.

<!-- pasos -->
1. Filtra los minutos de la mañana y, aparte, los de la tarde.
2. Muestra la mediana de cada grupo.
3. Dibuja las dos cajas en el mismo gráfico, con una lista de los dos grupos.
4. Ponles sus etiquetas, el título y el nombre del eje y.

<!-- ojo -->
En el archivo los turnos van con minúscula, y en el gráfico, con mayúscula.

<!-- pregunta -->
```quiz
question: En un turno esperaron 4, 6 y 20 minutos. ¿Cuál es la mediana?
options:
  - "10.0"
  - "6.0"
  - "20.0"
answer: 1
explain: Es el valor del medio. El promedio sería 10.
```
