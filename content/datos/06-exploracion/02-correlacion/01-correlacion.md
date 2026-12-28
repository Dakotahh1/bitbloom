---
title: Medir relaciones
minutes: 18
---

Un gráfico de dispersión muestra si dos variables se mueven juntas. El **coeficiente de correlación** pone esa idea en un número.

```csv file=curso.csv
nombre,seccion,horas,nota,asistencia
Ana,A,6,5.8,0.92
Benja,A,2,3.9,0.80
Cata,A,8,6.5,0.98
Diego,A,3,4.1,0.60
Elena,B,5,5.4,0.88
Felipe,B,4,5.2,0.74
Gabi,B,7,6.1,0.95
Hugo,B,1,3.4,0.70
Isa,C,5,4.9,0.85
Juan,C,9,6.8,0.99
Karen,C,3,4.4,0.77
Lucas,C,6,5.6,0.90
```

## Correlación de Pearson

La correlación de Pearson, `r`, va de -1 a 1:

- cerca de **1**: cuando una variable sube, la otra también, casi en línea recta;
- cerca de **-1**: cuando una sube, la otra baja;
- cerca de **0**: no hay una relación lineal.

`corr()` calcula la correlación entre cada par de columnas numéricas y entrega una matriz:

```python run
import pandas as pd

curso = pd.read_csv("curso.csv")
print(curso[["horas", "nota", "asistencia"]].corr().round(2))
```

La diagonal siempre vale 1, porque cada variable está perfectamente relacionada consigo misma, y la matriz es simétrica: la correlación de horas con nota es la misma que la de nota con horas. Para una sola pareja, `curso["horas"].corr(curso["nota"])`.

```pip
idea: El signo dice hacia dónde va la relación, y el tamaño, qué tan fuerte es. Un -0.9 es más fuerte que un 0.5.
question: ¿Cuál de estas es la relación más débil?
options:
  - "-0.8"
  - "0.1"
  - "0.5"
answer: 1
explain: Es la que está más cerca de cero.
```

Una guía común para leer la fuerza: menos de 0,3 en valor absoluto es una relación débil, entre 0,3 y 0,7 es moderada, y más de 0,7 es fuerte. Es solo una convención: en algunas áreas, 0,3 ya es una relación importante.

## Solo mide relaciones lineales

Pearson mide qué tan bien se ajustan los puntos a una **recta**. Una relación perfecta, pero curva, puede dar cero:

```python run
import pandas as pd

x = pd.Series([-3, -2, -1, 0, 1, 2, 3])
y = x ** 2
print("Pearson:", round(x.corr(y), 2))
```

`y` depende por completo de `x`, pero no de forma lineal. Por eso nunca hay que mirar solo el número: grafica la dispersión.

## Correlación de Spearman

La correlación de Spearman no usa los valores, sino su **orden**: compara el lugar que ocupa cada dato en cada variable. Mide si la relación es **monótona** (si cuando una sube la otra siempre sube, aunque no en línea recta) y se deja influir menos por los valores atípicos:

```python run
import pandas as pd

ingreso = pd.Series([400, 500, 650, 700, 900, 5000])
gasto = pd.Series([380, 450, 560, 590, 720, 900])
print("Pearson:", round(ingreso.corr(gasto), 2))
print("Spearman:", round(ingreso.corr(gasto, method="spearman"), 2))
print("Pearson de los rangos:", round(ingreso.rank().corr(gasto.rank()), 2))
```

Las dos Series ordenan igual a las personas: quien gana más, gasta más. Spearman lo refleja con un 1, mientras que el ingreso de 5000 aleja los puntos de una recta y baja el Pearson. La última línea muestra qué calcula Spearman: la correlación de Pearson de los **rangos**, el lugar que ocupa cada dato al ordenarlos, que entrega `rank()`. También sirve para variables ordinales, como un nivel de satisfacción de 1 a 5.

## Correlación no es causalidad

Que dos variables estén correlacionadas no quiere decir que una cause la otra. En verano suben a la vez la venta de helados y las consultas por insolación, y no es que los helados produzcan insolación: las dos dependen del calor. A eso se le llama **variable de confusión**.

En los datos del curso, las horas de estudio y la nota están muy correlacionadas, y es razonable pensar que estudiar ayuda. Pero también podría ser que a quien le va bien le guste estudiar más. Para hablar de causas se necesita un experimento o un análisis diseñado para eso, no solo una correlación.

```pip
idea: Con una correlación puedes decir «se mueven juntas». Para decir «esto causa aquello» hace falta mucho más.
question: Las ciudades con más bomberos tienen más incendios. ¿Qué es lo más probable?
options:
  - Que los bomberos causen incendios
  - Que las ciudades grandes tengan más de las dos cosas
  - Que los datos estén malos
answer: 1
explain: El tamaño de la ciudad mueve a las dos.
```

```quiz
question: Entre dos variables, Pearson da 0,05. ¿Qué puedes concluir?
options:
  - Que no hay una relación lineal, aunque podría haber otra
  - Que las variables son independientes
  - Que una no causa a la otra
answer: 0
explain: Pearson solo detecta relaciones lineales. Una relación curva fuerte puede dar cerca de cero, por eso hay que graficar los datos.
```
