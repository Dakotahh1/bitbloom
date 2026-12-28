---
title: Encuesta desordenada
difficulty: dificil
minutes: 15
tags:
  - drop_duplicates
  - to_numeric
  - fillna
  - str
summary: Limpia una encuesta con filas repetidas, edades escritas como texto y notas que faltan.
hints:
  - drop_duplicates() sin argumentos quita las filas idénticas. Hazlo primero, para que los repetidos no cuenten en los promedios.
  - text: pd.to_numeric(..., errors="coerce") deja como NaN las edades que no son números. Para la nota, fillna con la mediana y astype(int).
    after: 2
tests:
  - files:
      encuesta.csv: |
        id,edad,comuna,nota
        1,34,Viña del Mar,6
        2,s/i, valparaíso,5
        3,27,VIÑA DEL MAR,
        4,45,Quilpué,7
        2,s/i, valparaíso,5
        5,52,valparaíso ,4
        6,,Viña del mar,6
        7,38,viña del mar,
    out: |
      Respuestas: 7
      Edades sin dato: 2
      Edad promedio: 39.2
      Nota promedio: 5.7
      comuna
      Viña Del Mar    4
      Valparaíso      2
      Quilpué         1
      Name: count, dtype: int64
  - files:
      encuesta.csv: |
        id,edad,comuna,nota
        1,20,limache,5
        2,30, Limache,
        3,s/i,Olmué,3
    hidden: true
    out: |
      Respuestas: 3
      Edades sin dato: 1
      Edad promedio: 25.0
      Nota promedio: 4.0
      comuna
      Limache    2
      Olmué      1
      Name: count, dtype: int64
check: tokens
---

`encuesta.csv` llegó desordenada: hay una respuesta repetida, edades escritas como `s/i` o vacías, comunas escritas de varias formas y notas que faltan. Límpiala en este orden:

1. Quita las filas repetidas.
2. Convierte la edad a número; lo que no sea un número queda como faltante.
3. Rellena las notas que faltan con la mediana de las notas y déjalas como enteros.
4. Normaliza las comunas con `strip` y `title`.

Muestra cuántas respuestas quedan, cuántas edades faltan, la edad promedio y la nota promedio, ambas con un decimal. Termina con cuántas respuestas hay de cada comuna.

```csv file=encuesta.csv
id,edad,comuna,nota
1,34,Viña del Mar,6
2,s/i, valparaíso,5
3,27,VIÑA DEL MAR,
4,45,Quilpué,7
2,s/i, valparaíso,5
5,52,valparaíso ,4
6,,Viña del mar,6
7,38,viña del mar,
```

Con ese archivo:

```output
Respuestas: 7
Edades sin dato: 2
Edad promedio: 39.2
Nota promedio: 5.7
comuna
Viña Del Mar    4
Valparaíso      2
Quilpué         1
Name: count, dtype: int64
```

<!-- plantilla -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")

```

<!-- solucion -->
```python
import pandas as pd

encuesta = pd.read_csv("encuesta.csv")
encuesta = encuesta.drop_duplicates()
encuesta["edad"] = pd.to_numeric(encuesta["edad"], errors="coerce")
encuesta["nota"] = encuesta["nota"].fillna(encuesta["nota"].median()).astype(int)
encuesta["comuna"] = encuesta["comuna"].str.strip().str.title()

print("Respuestas:", len(encuesta))
print("Edades sin dato:", encuesta["edad"].isna().sum())
print(f"Edad promedio: {encuesta['edad'].mean():.1f}")
print(f"Nota promedio: {encuesta['nota'].mean():.1f}")
print(encuesta["comuna"].value_counts())
```

<!-- explicacion -->
Si la fila repetida no se quitara primero, la respuesta 2 contaría dos veces en la mediana de las notas y en los conteos por comuna. La mediana se calcula con las notas que sí están, porque `median` ignora los faltantes.

<!-- pasos -->
1. Elimina las filas idénticas, comparando todas las columnas.
2. Convierte la edad a números: lo que no sirva queda como dato que falta.
3. Saca la mediana de las notas, rellena con ella y pásalas a enteros.
4. Limpia las comunas: sin espacios en los bordes y con mayúscula al principio de cada palabra.
5. Muestra los conteos y los promedios, en el orden que se pide.

<!-- ojo -->
El orden importa: la mediana se calcula con las filas que quedaron.

<!-- pregunta -->
```quiz
question: Las edades son 30, 40 y «s/i». ¿Qué edad promedio se muestra?
options:
  - "23.3"
  - "35.0"
  - "70.0"
answer: 1
explain: "La que falta no entra en la cuenta: son 70 entre 2."
```
