---
title: Espera y satisfacción
difficulty: media
minutes: 12
tags:
  - spearman
  - corr
summary: Mide con Spearman la relación entre el tiempo de espera y una nota de 1 a 5.
hints:
  - encuesta["espera"].corr(encuesta["satisfaccion"], method="spearman") calcula la de Spearman.
  - text: Para la fuerza usa el valor absoluto de la correlación, sin redondear.
    after: 2
tests:
  - files:
      encuesta.csv: |
        cliente,espera,satisfaccion
        1,5,5
        2,12,4
        3,8,5
        4,25,2
        5,15,3
        6,40,1
        7,10,4
        8,18,3
        9,30,2
        10,90,1
    out: |
      Pearson: -0.79
      Spearman: -0.98
      Relación: fuerte
  - files:
      encuesta.csv: |
        cliente,espera,satisfaccion
        1,10,3
        2,20,4
        3,30,2
        4,40,5
        5,50,3
        6,60,4
    hidden: true
    out: |
      Pearson: 0.25
      Spearman: 0.26
      Relación: débil
  - files:
      encuesta.csv: |
        cliente,espera,satisfaccion
        1,5,4
        2,10,5
        3,15,3
        4,20,4
        5,25,2
        6,30,3
        7,35,1
    hidden: true
    out: |
      Pearson: -0.80
      Spearman: -0.80
      Relación: fuerte
---

`encuesta.csv` tiene cuántos minutos esperó cada cliente de un servicio técnico y la satisfacción que declaró, de 1 a 5. Como la satisfacción es una escala con orden y las esperas tienen un valor muy alto, conviene la correlación de Spearman.

Muestra las correlaciones de Pearson y de Spearman entre la espera y la satisfacción, con dos decimales. Después clasifica la de Spearman según su valor absoluto: `débil` si es menor que 0.3, `moderada` si es menor que 0.7 y `fuerte` en otro caso.

```csv file=encuesta.csv
cliente,espera,satisfaccion
1,5,5
2,12,4
3,8,5
4,25,2
5,15,3
6,40,1
7,10,4
8,18,3
9,30,2
10,90,1
```

Con ese archivo:

```output
Pearson: -0.79
Spearman: -0.98
Relación: fuerte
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
pearson = encuesta["espera"].corr(encuesta["satisfaccion"])
spearman = encuesta["espera"].corr(encuesta["satisfaccion"], method="spearman")
print(f"Pearson: {pearson:.2f}")
print(f"Spearman: {spearman:.2f}")

if abs(spearman) < 0.3:
    fuerza = "débil"
elif abs(spearman) < 0.7:
    fuerza = "moderada"
else:
    fuerza = "fuerte"
print("Relación:", fuerza)
```

<!-- explicacion -->
La espera de 90 minutos aleja los puntos de una recta y baja la correlación de Pearson, pero no cambia el orden: sigue siendo la espera más larga con la peor nota. Spearman, que solo mira el orden, muestra una relación casi perfecta.

<!-- pasos -->
1. Calcula las dos correlaciones entre la espera y la satisfacción, y muéstralas.
2. Toma la de Spearman, sin su signo.
3. Compárala con 0.3 y después con 0.7.

<!-- ojo -->
La relación se clasifica con la de Spearman, y no con la de Pearson.

<!-- pregunta -->
```quiz
question: La correlación es -0.45. ¿Cómo es la relación?
options:
  - débil
  - moderada
  - fuerte
answer: 1
explain: Sin el signo es 0.45, que está entre 0.3 y 0.7.
```
