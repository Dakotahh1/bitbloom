---
title: La pendiente en escala logarítmica
difficulty: media
minutes: 18
tags:
  - experimentos
  - mínimos cuadrados
summary: Ajusta una recta a los logaritmos de tamaños y tiempos para estimar el exponente de un algoritmo y predecir.
hints:
  - Toma x = log n e y = log t para cada medición. La pendiente de mínimos cuadrados es la suma de (x − x̄)(y − ȳ) dividida por la suma de (x − x̄)².
  - text: El intercepto es ȳ − pendiente · x̄. La predicción para un tamaño N es exp(intercepto + pendiente · log N).
    after: 2
tests:
  - in: |-
      2
      5
      500 24.269
      1000 102.779
      2000 408.441
      4000 1568.649
      8000 6397.663
      4
      10000 20.730
      20000 41.433
      40000 77.162
      80000 154.686
    out: |
      Pendiente 2.00, exponente más cercano 2, para n = 16000 se esperan 25680.0 ms
      Pendiente 0.96, exponente más cercano 1, para n = 160000 se esperan 298.4 ms
  - in: |-
      1
      3
      10 1.0
      100 1000.0
      1000 1000000.0
    out: |
      Pendiente 3.00, exponente más cercano 3, para n = 2000 se esperan 8000000.0 ms
  - in: |-
      2
      6
      100 0.097
      150 0.339
      200 0.790
      300 2.728
      400 6.480
      600 20.662
      5
      1000 30.788
      2000 85.893
      4000 250.353
      8000 690.854
      16000 1936.127
    hidden: true
    out: |
      Pendiente 3.00, exponente más cercano 3, para n = 1200 se esperan 170.6 ms
      Pendiente 1.50, exponente más cercano 1, para n = 32000 se esperan 5498.0 ms
  - in: |-
      1
      4
      1000 30.147
      3000 272.611
      9000 2458.693
      27000 22257.056
    hidden: true
    out: |
      Pendiente 2.00, exponente más cercano 2, para n = 54000 se esperan 89201.6 ms
---

Si t(n) ≈ c · nᵏ, los puntos (log n, log t) quedan sobre una recta de pendiente k. Para cada grupo de mediciones, ajusta esa recta con mínimos cuadrados y muestra la pendiente con dos decimales, el entero más cercano a ella y el tiempo que predice la recta para el doble del mayor tamaño medido, con un decimal.

La primera línea trae cuántos grupos vienen. Cada grupo trae la cantidad de mediciones y después una línea por medición, con el tamaño y el tiempo en milisegundos. Con la entrada:

```
2
5
500 24.269
1000 102.779
2000 408.441
4000 1568.649
8000 6397.663
4
10000 20.730
20000 41.433
40000 77.162
80000 154.686
```

La salida es:

```output
Pendiente 2.00, exponente más cercano 2, para n = 16000 se esperan 25680.0 ms
Pendiente 0.96, exponente más cercano 1, para n = 160000 se esperan 298.4 ms
```

La base del logaritmo no cambia la pendiente; usa la que prefieras.

<!-- plantilla -->
```python
import math

g = int(input())
for _ in range(g):
    m = int(input())
    medidas = []
    for _ in range(m):
        n, t = input().split()
        medidas.append((int(n), float(t)))
```

<!-- solucion -->
```python
import math

g = int(input())
for _ in range(g):
    m = int(input())
    medidas = []
    for _ in range(m):
        n, t = input().split()
        medidas.append((int(n), float(t)))
    xs = [math.log(n) for n, _ in medidas]
    ys = [math.log(t) for _, t in medidas]
    mx, my = sum(xs) / m, sum(ys) / m
    pendiente = sum((x - mx) * (y - my) for x, y in zip(xs, ys)) / sum((x - mx) ** 2 for x in xs)
    intercepto = my - pendiente * mx
    nuevo = 2 * medidas[-1][0]
    prediccion = math.exp(intercepto + pendiente * math.log(nuevo))
    print(f"Pendiente {pendiente:.2f}, exponente más cercano {round(pendiente)}, para n = {nuevo} se esperan {prediccion:.1f} ms")
```

<!-- explicacion -->
Tomar logaritmos convierte una potencia en una recta: log t = log c + k · log n. Mínimos cuadrados elige la recta que mejor pasa entre los puntos, y su pendiente estima k usando todas las mediciones a la vez, no solo pares de tamaños consecutivos como el test de duplicación.

La predicción sirve para planificar: si un algoritmo cuadrático tarda 6 segundos con 8000 datos, con 16 000 va a tardar unos 25. Hay que usarla con cuidado lejos del rango medido, donde pueden aparecer efectos que las mediciones no mostraron, como quedarse sin memoria.

<!-- pasos -->
1. Toma el logaritmo de los tamaños y el de los tiempos.
2. Calcula el promedio de cada uno, y cuánto se aleja cada medición de ellos.
3. La pendiente es la suma de los productos de esas diferencias, dividida por la suma de los cuadrados de las de los tamaños.
4. La recta pasa por el punto de los dos promedios. Con eso sale su altura.
5. Para predecir, evalúa la recta en el logaritmo del nuevo tamaño y deshaz el logaritmo con la exponencial.

<!-- ojo -->
La predicción es para el doble del mayor tamaño medido.
