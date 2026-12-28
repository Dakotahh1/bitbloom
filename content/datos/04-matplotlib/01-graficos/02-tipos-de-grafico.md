---
title: Elegir el gráfico
minutes: 16
---

Cada gráfico responde mejor a un tipo de pregunta:

| Pregunta | Gráfico | En pyplot |
| --- | --- | --- |
| ¿Cómo cambia algo en el tiempo? | líneas | `plt.plot` |
| ¿Cuál categoría es mayor? | barras | `plt.bar`, `plt.barh` |
| ¿Cómo se reparten los valores de una variable? | histograma, caja | `plt.hist`, `plt.boxplot` |
| ¿Se relacionan dos variables? | dispersión | `plt.scatter` |

Ya viste líneas y barras. Esta lección muestra los otros dos tipos.

```pip
idea: Escribe primero la pregunta que quieres responder. El gráfico sale de ahí, y no al revés.
question: Quieres ver si las personas más altas calzan un número mayor. ¿Qué gráfico usas?
options:
  - Un histograma
  - Barras
  - Dispersión
answer: 2
explain: "Son dos variables por persona: la altura y el número de calzado."
```

## Histogramas: cómo se reparten los datos

Un histograma divide el rango de los datos en tramos, llamados **bins**, y dibuja una barra por tramo con cuántos datos caen en él. Muestra dónde se concentran los valores, si son simétricos y si hay valores sueltos lejos del resto.

```python run
import matplotlib.pyplot as plt

notas = [5.5, 6.1, 4.8, 3.9, 6.6, 5.0, 4.4, 5.8, 6.9, 2.8,
         5.2, 4.9, 6.3, 5.7, 4.1, 3.6, 5.5, 6.0, 4.7, 5.3]

plt.hist(notas, bins=6, color="tab:purple", edgecolor="white")
plt.title("Notas del certamen")
plt.xlabel("Nota")
plt.ylabel("Estudiantes")
plt.show()
```

La cantidad de tramos cambia lo que ves: con muy pocos se pierden detalles y con demasiados el gráfico se llena de huecos. Prueba `bins=3` y `bins=15` en el ejemplo.

## Cajas: el resumen de cinco números

Un **diagrama de caja** dibuja los cuartiles: la caja va del primer al tercer cuartil, la línea del medio es la mediana y los "bigotes" llegan hasta los datos que no se alejan demasiado. Los puntos sueltos fuera de los bigotes son posibles valores atípicos. Es muy útil para comparar grupos:

```python run
import matplotlib.pyplot as plt

seccion_a = [5.5, 6.1, 4.8, 3.9, 6.6, 5.0, 4.4, 5.8, 6.9, 5.2]
seccion_b = [4.9, 6.3, 5.7, 4.1, 3.6, 5.5, 6.0, 4.7, 5.3, 1.5]

plt.boxplot([seccion_a, seccion_b], tick_labels=["Sección A", "Sección B"])
plt.title("Notas por sección")
plt.ylabel("Nota")
plt.show()
```

El 1.5 de la sección B queda como un punto aparte: está tan lejos del resto que el gráfico lo marca.

```pip
idea: "Un punto lejos del resto no siempre es un error. Búscalo en los datos antes de borrarlo: puede ser lo más interesante."
```

## Dispersión: la relación entre dos variables

Un gráfico de dispersión pone un punto por cada caso, con una variable en cada eje. Sirve para ver si cuando una crece la otra también, si baja o si no hay relación:

```python run
import matplotlib.pyplot as plt

horas = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7, 8, 9]
nota = [3.1, 3.9, 3.4, 4.4, 4.9, 4.2, 5.0, 5.8, 5.1, 6.2, 6.0, 6.7]

plt.scatter(horas, nota, s=60, alpha=0.7)
plt.title("Horas de estudio y nota")
plt.xlabel("Horas de estudio a la semana")
plt.ylabel("Nota")
plt.show()
```

`s` es el tamaño de los puntos y `alpha` su transparencia: con valores bajos, los puntos que se superponen se notan más oscuros.

## Guardar el gráfico

`plt.savefig("archivo.png")` guarda el gráfico como imagen, lista para un informe. Llámalo **antes** de `plt.show()`, porque después de mostrarlo el gráfico se cierra. Aquí la imagen aparece junto a los archivos que crea el programa:

```python run
import matplotlib.pyplot as plt

plt.bar(["pan", "leche", "queso"], [27, 12, 5])
plt.title("Unidades vendidas")
plt.savefig("unidades.png", dpi=120, bbox_inches="tight")
```

`dpi` fija la resolución y `bbox_inches="tight"` recorta los bordes que sobran.

```quiz
question: Quieres saber si las notas de un curso se concentran en torno a un valor o están repartidas. ¿Qué gráfico usas?
options:
  - Un histograma
  - Un gráfico de dispersión
  - Un gráfico de líneas
answer: 0
explain: El histograma muestra cómo se reparten los valores de una sola variable. La dispersión necesita dos variables, y las líneas, un orden como el tiempo.
```
