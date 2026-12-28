---
title: Centro y dispersión
minutes: 18
---

Antes de buscar relaciones o armar un modelo, hay que conocer cada variable por separado: dónde está su centro y qué tan repartidos están sus valores. A este primer paso se le llama **análisis exploratorio de datos**, y casi todo análisis serio empieza así.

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

## Promedio y mediana

El **promedio** (o media) suma todo y divide por la cantidad. La **mediana** es el valor del centro cuando los datos se ordenan. Con datos parejos dan parecido; con valores extremos, no:

```python run
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
s = sueldos["sueldo"]
print("Promedio:", round(s.mean()))
print("Mediana:", s.median())
```

El sueldo de la gerenta arrastra el promedio hacia arriba: casi nadie en la empresa gana lo que dice el promedio. La mediana no se mueve aunque ese sueldo fuera diez veces mayor. Por eso los sueldos, los precios de las casas y otros datos con valores muy altos se suelen resumir con la mediana.

```pip
idea: Muestra siempre los dos números. Si el promedio y la mediana están lejos, hay algo en los datos que vale la pena mirar.
question: Los datos son 10, 2 y 3. ¿Cuál es la mediana?
options:
  - "2"
  - "3"
  - "5"
answer: 1
explain: "Primero se ordenan: 2, 3 y 10. El promedio es 5."
```

Cuando el promedio es bastante mayor que la mediana, la distribución tiene una **cola hacia la derecha**: unos pocos valores muy altos. `s.skew()` mide esa asimetría: es positiva con cola a la derecha y negativa con cola a la izquierda.

## La moda

Para variables con categorías no hay promedio, pero sí **moda**: el valor más frecuente. `mode()` entrega una Series, porque puede haber empate:

```python run
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
print(sueldos["cargo"].mode())
```

## Dispersión

Dos cursos pueden tener el mismo promedio y ser muy distintos:

```python run
import pandas as pd

curso_a = pd.Series([4.8, 5.0, 5.1, 5.2, 4.9, 5.0])
curso_b = pd.Series([2.5, 6.9, 4.0, 7.0, 3.1, 6.5])
print("A:", curso_a.mean(), "desviación", round(curso_a.std(), 2))
print("B:", curso_b.mean(), "desviación", round(curso_b.std(), 2))
```

La **desviación estándar** mide cuánto se alejan los datos de su promedio, en las mismas unidades que los datos. Las medidas de dispersión más usadas son:

| Medida | En pandas | Qué es |
| --- | --- | --- |
| rango | `s.max() - s.min()` | la distancia entre los extremos; un solo valor raro lo cambia |
| varianza | `s.var()` | el promedio de las distancias al cuadrado al promedio |
| desviación estándar | `s.std()` | la raíz de la varianza, en las unidades de los datos |
| coeficiente de variación | `s.std() / s.mean()` | la desviación en proporción del promedio, para comparar variables de distinta escala |

pandas calcula la varianza y la desviación **muestrales**: divide por `n - 1` y no por `n`, porque los datos suelen ser una muestra de algo más grande.

```pip
idea: El promedio solo cuenta la mitad de la historia. Con la desviación al lado sabes si casi todos están cerca o si hay de todo.
question: Dos cursos tienen promedio 5.0, con desviación 0.2 y 2.0. ¿En cuál es más fácil adivinar una nota?
options:
  - En el de 0.2
  - En el de 2.0
  - Da lo mismo
answer: 0
explain: Ahí casi todas están muy cerca del 5.
```

## Cuartiles

Los **cuartiles** cortan los datos ordenados en cuatro partes con la misma cantidad de datos. `quantile` calcula cualquier corte:

```python run
import pandas as pd

sueldos = pd.read_csv("sueldos.csv")
s = sueldos["sueldo"]
print(s.quantile([0.25, 0.5, 0.75]))
q1 = s.quantile(0.25)
q3 = s.quantile(0.75)
print("Rango intercuartílico:", q3 - q1)
```

El segundo cuartil es la mediana. La distancia entre el primero y el tercero, el **rango intercuartílico** (IQR, por su sigla en inglés), contiene la mitad central de los datos y, como la mediana, no se deja arrastrar por los extremos. Es justo lo que dibuja la caja de un diagrama de caja.

Cuando la posición del cuartil cae entre dos datos, pandas interpola entre ellos. Por eso un cuartil puede ser un valor que no está en la tabla.

```quiz
question: En un barrio, el promedio del precio de las casas es mucho mayor que la mediana. ¿Qué indica?
options:
  - Que hay unas pocas casas mucho más caras que el resto
  - Que la mayoría de las casas son caras
  - Que hay un error en los datos
answer: 0
explain: Unos pocos valores muy altos suben el promedio, pero no mueven la mediana. Es una distribución con cola hacia la derecha.
```
