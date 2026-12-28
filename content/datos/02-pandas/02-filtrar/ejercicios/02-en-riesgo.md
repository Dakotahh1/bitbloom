---
title: Estudiantes en riesgo
difficulty: media
minutes: 12
tags:
  - filtrar
  - sort_values
summary: Calcula promedios, filtra con dos condiciones y ordena el resultado.
hints:
  - Crea una columna promedio con (nota1 + nota2) / 2.
  - text: 'Un estudiante está en riesgo si se cumple cualquiera de las dos condiciones: únelas con | y pon cada una entre paréntesis.'
    after: 2
  - text: Ordena con sort_values("promedio") y redondea la columna con round(1) antes de mostrarla.
    after: 3
tests:
  - files:
      curso.csv: |
        rol,nombre,carrera,nota1,nota2,asistencia
        2101,Ana Rojas,Informática,5.5,6.1,0.92
        2102,Benjamín Soto,Industrial,4.1,3.7,0.80
        2103,Catalina Díaz,Informática,6.3,6.7,0.98
        2104,Diego Muñoz,Civil,3.8,4.4,0.60
        2105,Elena Pérez,Industrial,5.0,5.8,0.88
        2106,Felipe Vera,Civil,6.0,4.8,0.74
    out: |2
                nombre  promedio
      1  Benjamín Soto       3.9
      3    Diego Muñoz       4.1
      5    Felipe Vera       5.4
      En riesgo: 3 de 6
  - files:
      curso.csv: |
        rol,nombre,carrera,nota1,nota2,asistencia
        2201,Ignacia Lagos,Civil,6.6,7.0,0.95
        2202,Tomás Fuentes,Informática,5.2,5.8,0.90
    hidden: true
    out: |
      Empty DataFrame
      Columns: [nombre, promedio]
      Index: []
      En riesgo: 0 de 2
  - files:
      curso.csv: |
        rol,nombre,carrera,nota1,nota2,asistencia
        2301,Rocío Vidal,Industrial,3.1,2.9,0.50
        2302,Matías León,Civil,4.0,4.0,0.75
        2303,Josefa Araya,Informática,2.0,3.2,0.95
    hidden: true
    out: |2
               nombre  promedio
      2  Josefa Araya       2.6
      0   Rocío Vidal       3.0
      En riesgo: 2 de 3
check: tokens
---

Un estudiante de `curso.csv` está en riesgo si el promedio de sus dos notas es menor que 4.0 **o** si su asistencia es menor que 0.75. Muestra el nombre y el promedio de quienes están en riesgo, con el promedio redondeado a un decimal y ordenados del promedio más bajo al más alto. Después muestra cuántos son del total.

```csv file=curso.csv
rol,nombre,carrera,nota1,nota2,asistencia
2101,Ana Rojas,Informática,5.5,6.1,0.92
2102,Benjamín Soto,Industrial,4.1,3.7,0.80
2103,Catalina Díaz,Informática,6.3,6.7,0.98
2104,Diego Muñoz,Civil,3.8,4.4,0.60
2105,Elena Pérez,Industrial,5.0,5.8,0.88
2106,Felipe Vera,Civil,6.0,4.8,0.74
```

Con ese archivo, la salida es:

```output
          nombre  promedio
1  Benjamín Soto       3.9
3    Diego Muñoz       4.1
5    Felipe Vera       5.4
En riesgo: 3 de 6
```

Si nadie está en riesgo, muestra igual la tabla filtrada, que pandas imprime como `Empty DataFrame`, y la última línea dice `En riesgo: 0 de` seguido del total.

<!-- plantilla -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv")

```

<!-- solucion -->
```python
import pandas as pd

curso = pd.read_csv("curso.csv")
curso["promedio"] = ((curso["nota1"] + curso["nota2"]) / 2).round(1)
riesgo = curso[(curso["promedio"] < 4.0) | (curso["asistencia"] < 0.75)]
riesgo = riesgo.sort_values("promedio")
print(riesgo[["nombre", "promedio"]])
print("En riesgo:", len(riesgo), "de", len(curso))
```

<!-- explicacion -->
Felipe tiene un buen promedio, pero aparece por su asistencia: con `|` basta que se cumpla una condición. Matías, en uno de los casos ocultos, tiene exactamente 4.0 y 0.75, y no está en riesgo porque las dos comparaciones son estrictas.

<!-- pasos -->
1. Crea la columna del promedio, redondeada a un decimal.
2. Escribe las dos condiciones. Basta con que se cumpla una.
3. Filtra la tabla y ordénala por el promedio.
4. Muestra el nombre y el promedio.
5. Muestra cuántas filas quedaron y cuántas había al principio.

<!-- ojo -->
Si nadie está en riesgo, igual se muestra la tabla, aunque salga vacía.

<!-- pregunta -->
```quiz
question: Eva tiene promedio 6.2 y asistencia 0.70. ¿Está en riesgo?
options:
  - Sí
  - No, porque su promedio es bueno
  - Solo si baja sus notas
answer: 0
explain: Su asistencia es menor que 0.75, y con una de las dos condiciones alcanza.
```
