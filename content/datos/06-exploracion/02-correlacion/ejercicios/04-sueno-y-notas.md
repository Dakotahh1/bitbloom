---
title: Sueño y notas
difficulty: facil
minutes: 8
tags:
  - corr
summary: Mide la correlación entre horas de sueño y nota, y describe su fuerza.
hints:
  - La correlación entre dos columnas es columna1.corr(columna2).
  - text: Para la fuerza compara abs(r) con 0.3 y 0.7; para el sentido, mira si r es positivo o negativo.
    after: 2
tests:
  - files:
      sueno.csv: |
        estudiante,horas_sueno,nota
        1,5.0,4.4
        2,6.5,5.2
        3,7.0,5.0
        4,8.0,5.1
        5,4.5,4.9
        6,7.5,6.4
        7,6.0,4.3
        8,8.5,5.8
        9,5.5,6.2
        10,7.0,6.0
    out: |
      Correlación: 0.43
      Relación moderada y positiva
  - files:
      sueno.csv: |
        estudiante,horas_sueno,nota
        1,5,6.0
        2,6,5.0
        3,7,4.0
        4,8,3.0
    hidden: true
    out: |
      Correlación: -1.00
      Relación fuerte y negativa
check: tokens
---

`sueno.csv` tiene cuántas horas durmió cada estudiante la noche antes de un certamen y su nota. Muestra la correlación de Pearson entre las horas y la nota con dos decimales. Después describe la relación con la guía de la lección: `débil` si la correlación es menor que 0.3 en valor absoluto, `fuerte` si es mayor que 0.7 y `moderada` en otro caso; y `positiva` o `negativa` según su signo.

```csv file=sueno.csv
estudiante,horas_sueno,nota
1,5.0,4.4
2,6.5,5.2
3,7.0,5.0
4,8.0,5.1
5,4.5,4.9
6,7.5,6.4
7,6.0,4.3
8,8.5,5.8
9,5.5,6.2
10,7.0,6.0
```

Con ese archivo:

```output
Correlación: 0.43
Relación moderada y positiva
```

<!-- plantilla -->
```python
import pandas as pd

sueno = pd.read_csv("sueno.csv")

```

<!-- solucion -->
```python
import pandas as pd

sueno = pd.read_csv("sueno.csv")
r = sueno["horas_sueno"].corr(sueno["nota"])
print(f"Correlación: {r:.2f}")

if abs(r) < 0.3:
    fuerza = "débil"
elif abs(r) > 0.7:
    fuerza = "fuerte"
else:
    fuerza = "moderada"
sentido = "positiva" if r > 0 else "negativa"
print(f"Relación {fuerza} y {sentido}")
```

<!-- explicacion -->
La correlación tiene dos datos en uno: el signo dice el sentido de la relación y el valor absoluto su fuerza. Aquí dormir más va con mejores notas, pero la relación es moderada: hay estudiantes que durmieron poco y les fue bien, y al revés.

<!-- pasos -->
1. Calcula la correlación entre las horas y la nota, y muéstrala.
2. Decide la fuerza, sin mirar el signo.
3. Decide si es positiva o negativa, según el signo.
4. Muestra las dos palabras en la misma frase.

<!-- ojo -->
Justo 0.3 y justo 0.7 cuentan como «moderada».

<!-- pregunta -->
```quiz
question: La correlación es -0.85. ¿Qué frase se muestra?
options:
  - Relación fuerte y positiva
  - Relación fuerte y negativa
  - Relación débil y negativa
answer: 1
explain: "0.85 pasa de 0.7, y el signo es negativo."
```
