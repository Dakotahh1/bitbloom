---
title: Pruebas combinadas
difficulty: media
minutes: 12
tags:
  - estandarizar
  - sum
summary: Estandariza tres pruebas con unidades distintas y suma los puntajes de cada atleta.
hints:
  - Con las tres columnas de pruebas en una tabla, (t - t.mean()) / t.std() estandariza todas a la vez.
  - text: 'En la carrera, menos segundos es mejor: cámbiale el signo a su columna estandarizada antes de sumar con sum(axis=1).'
    after: 2
tests:
  - files:
      atletas.csv: |
        atleta,salto,carrera,lanzamiento
        Ana,5.62,12.4,38.5
        Bruno,6.10,11.9,35.2
        Carla,5.85,12.1,41.0
        Diego,6.32,12.8,33.6
        Elena,5.40,11.7,39.8
    out: |2
              salto  carrera  lanzamiento
      atleta
      Ana     -0.65    -0.51         0.28
      Bruno    0.66     0.65        -0.78
      Carla   -0.02     0.18         1.08
      Diego    1.26    -1.43        -1.29
      Elena   -1.25     1.11         0.70
      atleta
      Ana     -0.88
      Bruno    0.53
      Carla    1.25
      Diego   -1.46
      Elena    0.56
      dtype: float64
      Mejor atleta: Carla
  - files:
      atletas.csv: |
        atleta,salto,carrera,lanzamiento
        Isa,5.0,12.0,30.0
        Juan,6.0,13.0,40.0
        Karen,5.5,11.0,35.0
    hidden: true
    out: |2
              salto  carrera  lanzamiento
      atleta
      Isa      -1.0     -0.0         -1.0
      Juan      1.0     -1.0          1.0
      Karen     0.0      1.0          0.0
      atleta
      Isa     -2.0
      Juan     1.0
      Karen    1.0
      dtype: float64
      Mejor atleta: Juan
check: tokens
---

`atletas.csv` tiene las marcas de cinco atletas en tres pruebas: salto largo en metros, 100 metros en segundos y lanzamiento de bala en metros. Estandariza las tres pruebas con el puntaje z, de modo que en todas un número mayor sea mejor: en la carrera, menos segundos es mejor. Muestra la tabla estandarizada con dos decimales, el puntaje total de cada atleta como la suma de sus tres puntajes, también con dos decimales, y el mejor atleta.

```csv file=atletas.csv
atleta,salto,carrera,lanzamiento
Ana,5.62,12.4,38.5
Bruno,6.10,11.9,35.2
Carla,5.85,12.1,41.0
Diego,6.32,12.8,33.6
Elena,5.40,11.7,39.8
```

Con ese archivo:

```output
        salto  carrera  lanzamiento
atleta
Ana     -0.65    -0.51         0.28
Bruno    0.66     0.65        -0.78
Carla   -0.02     0.18         1.08
Diego    1.26    -1.43        -1.29
Elena   -1.25     1.11         0.70
atleta
Ana     -0.88
Bruno    0.53
Carla    1.25
Diego   -1.46
Elena    0.56
dtype: float64
Mejor atleta: Carla
```

<!-- plantilla -->
```python
import pandas as pd

atletas = pd.read_csv("atletas.csv", index_col="atleta")

```

<!-- solucion -->
```python
import pandas as pd

atletas = pd.read_csv("atletas.csv", index_col="atleta")
z = (atletas - atletas.mean()) / atletas.std()
z["carrera"] = -z["carrera"]
print(z.round(2))

total = z.sum(axis=1).round(2)
print(total)
print("Mejor atleta:", total.idxmax())
```

<!-- explicacion -->
Un metro en salto y un segundo en carrera no se pueden sumar. Después de estandarizar, cada prueba se mide en desviaciones sobre el promedio y se pueden juntar. El cambio de signo en la carrera hace que, como en las otras dos pruebas, un puntaje mayor sea mejor.

<!-- pasos -->
1. Estandariza las tres columnas de una vez.
2. En la carrera, menos segundos es mejor: dale vuelta el signo a esa columna.
3. Muestra la tabla con dos decimales.
4. Suma hacia el lado para tener el total de cada atleta.
5. Muestra los totales y el nombre del mayor.

<!-- ojo -->
Si dejas la carrera como está, premias a quien llega al final.

<!-- pregunta -->
```quiz
question: Alguien corrió más rápido que el promedio. En la tabla, ¿cómo es su puntaje en la carrera?
options:
  - Positivo
  - Negativo
  - Cero
answer: 0
explain: En todas las pruebas, un número mayor tiene que ser mejor.
```
