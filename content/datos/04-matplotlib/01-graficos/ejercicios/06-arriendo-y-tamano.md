---
title: Arriendo y tamaño
difficulty: media
minutes: 10
tags:
  - scatter
  - idxmin
summary: Grafica el arriendo según los metros cuadrados y busca el más conveniente.
hints:
  - Calcula una columna con el arriendo por metro cuadrado de cada departamento.
  - text: plt.scatter(x, y, alpha=0.7) dibuja un punto por departamento.
    after: 2
tests:
  - files:
      deptos.csv: |
        m2,arriendo
        35,320
        42,380
        50,410
        55,470
        63,520
        70,560
        78,640
        85,690
        95,760
        110,850
    figures: 1
    out: |
      Promedio por m²: 8.3
      Más conveniente: 110 m²
  - files:
      deptos.csv: |
        m2,arriendo
        40,400
        80,560
    hidden: true
    figures: 1
    out: |
      Promedio por m²: 8.5
      Más conveniente: 80 m²
check: tokens
---

`deptos.csv` tiene los metros cuadrados y el arriendo mensual, en miles de pesos, de varios departamentos. Muestra el arriendo promedio por metro cuadrado con un decimal y el tamaño del departamento con el arriendo por metro cuadrado más bajo. Después dibuja un gráfico de dispersión del arriendo según los metros cuadrados, con puntos semitransparentes, el título `Arriendo según tamaño` y `m²` y `Miles de pesos` como nombres de los ejes.

```csv file=deptos.csv
m2,arriendo
35,320
42,380
50,410
55,470
63,520
70,560
78,640
85,690
95,760
110,850
```

Con ese archivo:

```output
Promedio por m²: 8.3
Más conveniente: 110 m²
```

<!-- plantilla -->
```python
import pandas as pd
import matplotlib.pyplot as plt

deptos = pd.read_csv("deptos.csv")

```

<!-- solucion -->
```python
import pandas as pd
import matplotlib.pyplot as plt

deptos = pd.read_csv("deptos.csv")
deptos["por_m2"] = deptos["arriendo"] / deptos["m2"]
print(f"Promedio por m²: {deptos['por_m2'].mean():.1f}")
mejor = deptos["por_m2"].idxmin()
print("Más conveniente:", deptos.loc[mejor, "m2"], "m²")

plt.scatter(deptos["m2"], deptos["arriendo"], alpha=0.7)
plt.title("Arriendo según tamaño")
plt.xlabel("m²")
plt.ylabel("Miles de pesos")
plt.show()
```

<!-- explicacion -->
El gráfico muestra que el arriendo sube con el tamaño, pero menos que en proporción: el metro cuadrado sale más barato en los departamentos grandes. El cálculo por metro cuadrado lo confirma con un número.

<!-- pasos -->
1. Crea una columna con el arriendo dividido por los metros cuadrados.
2. Muestra su promedio con un decimal.
3. Busca en qué fila está el menor, y muestra los metros de esa fila.
4. Dibuja un punto por departamento, con los metros en el eje x y el arriendo en el eje y.
5. Haz los puntos semitransparentes, y agrega el título y los ejes.

<!-- ojo -->
Se pide el tamaño del más conveniente, y no su arriendo.

<!-- pregunta -->
```quiz
question: Uno de 40 m² cuesta 400, y uno de 100 m² cuesta 800. ¿Cuál es más conveniente por metro?
options:
  - El de 40
  - El de 100
  - Da lo mismo
answer: 1
explain: El primero sale a 10 por metro, y el segundo, a 8.
```
