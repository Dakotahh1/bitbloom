---
title: ¿Diferencia real o ruido?
difficulty: facil
minutes: 12
tags:
  - experimentos
  - estadística
summary: Resume las repeticiones de dos algoritmos con media y desviación, y decide si la diferencia es real.
hints:
  - La desviación estándar muestral es la raíz de la suma de (t − media)² dividida por r − 1. También puedes usar `statistics.mean` y `statistics.stdev`.
  - text: Los intervalos media ± 2 · desviación se traslapan si la distancia entre las medias es menor o igual que 2 · (desviación de A + desviación de B).
    after: 2
tests:
  - in: |-
      2
      1000
      12.1 11.8 12.4 12.0 12.2
      14.0 13.7 14.4 13.9 14.1
      2000
      25.3 24.1 26.8 24.9 25.5
      26.0 25.1 27.9 24.8 26.3
    out: |
      n = 1000: A 12.10 ± 0.22, B 14.02 ± 0.26, A es más rápido
      n = 2000: A 25.32 ± 0.99, B 26.02 ± 1.22, dentro del ruido
  - in: |-
      1
      500
      5.0 5.1 4.9
      4.0 4.1 3.9
    out: |
      n = 500: A 5.00 ± 0.10, B 4.00 ± 0.10, B es más rápido
  - in: |-
      3
      100
      1.10 1.30 0.90 1.50 1.20 1.00
      1.40 1.60 1.30 1.80 1.50 1.70
      200
      2.2 2.3 2.1
      2.9 3.0 3.1
      400
      9.0 7.0 11.0 8.0
      10.0 12.0 9.5 11.0
    hidden: true
    out: |
      n = 100: A 1.17 ± 0.22, B 1.55 ± 0.19, dentro del ruido
      n = 200: A 2.20 ± 0.10, B 3.00 ± 0.10, A es más rápido
      n = 400: A 8.75 ± 1.71, B 10.62 ± 1.11, dentro del ruido
  - in: |-
      1
      10
      0.5 0.7
      0.6 0.8
    hidden: true
    out: |
      n = 10: A 0.60 ± 0.14, B 0.70 ± 0.14, dentro del ruido
---

Para cada tamaño `n` se midieron dos algoritmos, A y B, el mismo número de veces. Muestra la media y la desviación estándar muestral de cada uno, con dos decimales, y decide:

- si los intervalos media ± 2 · desviación de A y de B se traslapan, la diferencia está `dentro del ruido`;
- si no, el de menor media `es más rápido`.

La primera línea trae cuántos tamaños vienen. Para cada uno hay una línea con `n`, otra con los tiempos de A y otra con los de B. Con la entrada:

```
2
1000
12.1 11.8 12.4 12.0 12.2
14.0 13.7 14.4 13.9 14.1
2000
25.3 24.1 26.8 24.9 25.5
26.0 25.1 27.9 24.8 26.3
```

La salida es:

```output
n = 1000: A 12.10 ± 0.22, B 14.02 ± 0.26, A es más rápido
n = 2000: A 25.32 ± 0.99, B 26.02 ± 1.22, dentro del ruido
```

Con n = 2000, B parece más lento, pero la diferencia es menor que la variación entre repeticiones.

<!-- plantilla -->
```python
import statistics

k = int(input())
for _ in range(k):
    n = int(input())
    a = list(map(float, input().split()))
    b = list(map(float, input().split()))
```

<!-- solucion -->
```python
import statistics

k = int(input())
for _ in range(k):
    n = int(input())
    a = list(map(float, input().split()))
    b = list(map(float, input().split()))
    ma, sa = statistics.mean(a), statistics.stdev(a)
    mb, sb = statistics.mean(b), statistics.stdev(b)
    if abs(ma - mb) <= 2 * (sa + sb):
        veredicto = "dentro del ruido"
    elif ma < mb:
        veredicto = "A es más rápido"
    else:
        veredicto = "B es más rápido"
    print(f"n = {n}: A {ma:.2f} ± {sa:.2f}, B {mb:.2f} ± {sb:.2f}, {veredicto}")
```

<!-- explicacion -->
Una diferencia entre medias solo significa algo si es grande comparada con la variación de cada algoritmo. Con n = 1000 los dos grupos de mediciones ni se acercan; con n = 2000 la diferencia de medias es menor que lo que varía cada algoritmo entre una repetición y otra, y declarar un ganador sería apresurado.

La regla de los intervalos de dos desviaciones es una aproximación sencilla. Un análisis más fino usaría una prueba estadística, pero la idea es la misma: no confundir el ruido con una diferencia real.

<!-- pasos -->
1. Calcula la media y la desviación estándar de cada algoritmo.
2. Cada intervalo va desde la media menos dos desviaciones hasta la media más dos desviaciones.
3. Se traslapan si la distancia entre las medias no pasa de la suma de los dos márgenes.
4. Si se traslapan, es ruido. Si no, gana el de menor media.

<!-- ojo -->
La desviación es la muestral, la que divide por n - 1.
