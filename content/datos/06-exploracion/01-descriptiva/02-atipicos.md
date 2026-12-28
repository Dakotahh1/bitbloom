---
title: Valores atípicos
minutes: 15
---

Un **valor atípico** (en inglés, *outlier*) es un dato que queda muy lejos del resto. Puede ser un error, como un sueldo con un cero de más, o un dato real y valioso, como el sueldo de la gerenta. Lo primero es encontrarlo; decidir qué hacer viene después.

```csv file=sueldos.csv
nombre,cargo,sueldo
Andrea,vendedora,620000
Bruno,vendedor,650000
Carla,bodega,580000
Daniel,administrativo,790000
Eva,vendedora,640000
Fabián,bodega,600000
Gloria,gerenta,4800000
```

## La regla del rango intercuartílico

La regla más usada, propuesta por el estadístico John Tukey, marca como atípico todo lo que esté a más de 1,5 rangos intercuartílicos de la caja:

- bajo `Q1 - 1.5 × IQR`, o
- sobre `Q3 + 1.5 × IQR`.

Es la misma regla que usan los diagramas de caja para dibujar los puntos sueltos.

```python run
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
s = sueldos["sueldo"]
q1 = s.quantile(0.25)
q3 = s.quantile(0.75)
iqr = q3 - q1
bajo = q1 - 1.5 * iqr
alto = q3 + 1.5 * iqr
print("Límites:", bajo, alto)
print(sueldos[(s < bajo) | (s > alto)])
```

Como usa cuartiles, la regla funciona aunque los datos no sean simétricos y no se deja engañar por el propio valor atípico.

```pip
idea: "La regla solo señala dónde mirar. No dice que el dato esté malo: eso lo decides tú, sabiendo de dónde viene."
question: La regla marca la boleta más grande del mes. ¿Qué haces primero?
options:
  - Borrarla
  - Revisar si es real
  - Cambiarla por el promedio
answer: 1
explain: Puede ser la mejor venta del mes.
```

## La regla del puntaje z

Otra regla mide cuántas desviaciones estándar se aleja cada dato del promedio, su **puntaje z**, y marca los que pasan de 3:

```python run
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
s = sueldos["sueldo"]
z = (s - s.mean()) / s.std()
print(z.round(2))
```

Aquí ningún puntaje llega a 3, aunque el sueldo de la gerenta es claramente atípico. Pasa por dos motivos: el valor atípico infla el promedio y la desviación que se usan para medirlo, y con pocos datos ningún puntaje z puede ser muy grande (con 7 datos, el máximo posible es 2,27). La regla del puntaje z sirve para muestras grandes con datos más o menos simétricos; si dudas, usa la del rango intercuartílico.

## Qué hacer con un valor atípico

No hay una respuesta única, pero sí un orden:

1. **Revisa si es un error.** Un sueldo de 48.000.000 donde todos ganan menos de un millón probablemente tiene un cero de más. Si puedes confirmarlo, corrígelo.
2. **Si es real, no lo borres solo por ser raro.** Muchas veces es lo más interesante de los datos. Usa medidas que no se dejen arrastrar, como la mediana y el rango intercuartílico, o analiza ese caso por separado.
3. **Cuenta lo que hiciste.** Si excluyes datos, el informe debe decirlo y explicar por qué.

```quiz
question: Q1 = 40, Q3 = 60. Según la regla del rango intercuartílico, ¿desde qué valor un dato es atípico por arriba?
options:
  - "Más de 90"
  - "Más de 75"
  - "Más de 60"
  - "Más de 120"
answer: 0
explain: El IQR es 60 - 40 = 20. El límite superior es Q3 + 1.5 × 20 = 60 + 30 = 90.
```
