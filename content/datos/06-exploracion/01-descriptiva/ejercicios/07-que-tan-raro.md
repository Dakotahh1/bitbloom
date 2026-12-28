---
title: Qué tan raro es un puntaje
difficulty: media
minutes: 10
tags:
  - puntaje z
  - std
summary: Calcula el puntaje z de un postulante y decide si es fuera de lo común.
hints:
  - El puntaje z es (x - promedio) / desviación estándar, con la std de pandas.
  - text: Para el valor absoluto de un número usa abs(z). Más de 2 en valor absoluto es fuera de lo común.
    after: 2
tests:
  - in: |
      815
    files:
      puntajes.csv: |
        postulante,puntaje
        1,712
        2,654
        3,780
        4,698
        5,731
        6,620
        7,745
        8,688
        9,702
        10,815
        11,665
        12,726
    out: |
      Promedio: 711.3
      Desviación: 53.8
      Puntaje z: 1.93
      Con más puntaje: 0
      Dentro de lo común
  - in: |
      700
    files:
      puntajes.csv: |
        postulante,puntaje
        1,712
        2,654
        3,780
        4,698
        5,731
        6,620
        7,745
        8,688
        9,702
        10,815
        11,665
        12,726
    hidden: true
    out: |
      Promedio: 711.3
      Desviación: 53.8
      Puntaje z: -0.21
      Con más puntaje: 7
      Dentro de lo común
  - in: |
      560
    files:
      puntajes.csv: |
        postulante,puntaje
        1,712
        2,654
        3,780
        4,698
        5,731
        6,620
        7,745
        8,688
        9,702
        10,815
        11,665
        12,726
    hidden: true
    out: |
      Promedio: 711.3
      Desviación: 53.8
      Puntaje z: -2.82
      Con más puntaje: 12
      Fuera de lo común
check: tokens
---

`puntajes.csv` tiene el puntaje de una prueba de admisión de cada postulante a una carrera. La entrada trae un puntaje. Muestra el promedio y la desviación estándar de los puntajes con un decimal, el puntaje z del puntaje de la entrada con dos decimales y cuántos postulantes tienen un puntaje mayor. Termina con `Fuera de lo común` si el puntaje z pasa de 2 en valor absoluto, o `Dentro de lo común` si no.

```csv file=puntajes.csv
postulante,puntaje
1,712
2,654
3,780
4,698
5,731
6,620
7,745
8,688
9,702
10,815
11,665
12,726
```

Con ese archivo y la entrada `815`:

```output
Promedio: 711.3
Desviación: 53.8
Puntaje z: 1.93
Con más puntaje: 0
Dentro de lo común
```

<!-- plantilla -->
```python
import pandas as pd

puntajes = pd.read_csv("puntajes.csv")
x = int(input())

```

<!-- solucion -->
```python
import pandas as pd

puntajes = pd.read_csv("puntajes.csv")
x = int(input())
p = puntajes["puntaje"]
print(f"Promedio: {p.mean():.1f}")
print(f"Desviación: {p.std():.1f}")
z = (x - p.mean()) / p.std()
print(f"Puntaje z: {z:.2f}")
print("Con más puntaje:", (p > x).sum())
if abs(z) > 2:
    print("Fuera de lo común")
else:
    print("Dentro de lo común")
```

<!-- explicacion -->
El puntaje z traduce el puntaje a "cuántas desviaciones sobre o bajo el promedio". Un 815 es el mejor del grupo y aun así queda bajo 2 desviaciones: con datos más o menos simétricos, pasar de 2 es raro, y nada en este grupo llega a tanto.

<!-- pasos -->
1. Calcula el promedio y la desviación de los puntajes, y muéstralos.
2. El puntaje z es a cuántas desviaciones del promedio está el puntaje que leíste.
3. Cuenta cuántos de la tabla son mayores que ese.
4. Mira si el puntaje z se aleja más de 2, hacia cualquiera de los dos lados.

<!-- ojo -->
Un puntaje muy bajo también está fuera de lo común.

<!-- pregunta -->
```quiz
question: El promedio es 700 y la desviación, 50. ¿Cuál es el puntaje z de 600?
options:
  - "2.00"
  - "-2.00"
  - "-100.00"
answer: 1
explain: Está 100 puntos más abajo, que son 2 desviaciones.
```
