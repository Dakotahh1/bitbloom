---
title: Calidad del aire
difficulty: media
minutes: 20
tags:
  - dos dimensiones
  - máscaras
  - axis
summary: Cuenta los días con mala calidad del aire en tres estaciones de monitoreo.
tests:
  - in: |
      7
      42 55 61 38 70 49 52
      35 48 58 41 66 52 47
      51 60 72 44 81 58 63
    out: |
      Centro: 4 días malos, promedio 52.4
      Puerto: 3 días malos, promedio 49.6
      Cerro: 6 días malos, promedio 61.3
      Más días malos: Cerro
      Malos en las tres: [3, 5]
  - in: |
      3
      10 20 30
      15 25 35
      12 22 32
    hidden: true
    out: |
      Centro: 0 días malos, promedio 20.0
      Puerto: 0 días malos, promedio 25.0
      Cerro: 0 días malos, promedio 22.0
      Más días malos: Centro
      Malos en las tres: []
  - in: |
      5
      60 61 40 70 50
      55 52 48 90 51
      70 49 52 65 30
    hidden: true
    out: |
      Centro: 3 días malos, promedio 56.2
      Puerto: 4 días malos, promedio 59.2
      Cerro: 3 días malos, promedio 53.2
      Más días malos: Puerto
      Malos en las tres: [1, 4]
---

Tres estaciones, Centro, Puerto y Cerro, miden el material particulado fino del aire una vez al día. La primera línea de la entrada trae la cantidad de días medidos, y las tres siguientes las mediciones de cada estación, en ese orden. Un día es **malo** si la medición pasa de 50.

Para cada estación, muestra cuántos días malos tuvo y su promedio con un decimal. Después muestra la estación con más días malos (si hay empate, la primera) y, como lista, los días que fueron malos en las tres estaciones a la vez, contando desde 1.

Con la entrada:

```
7
42 55 61 38 70 49 52
35 48 58 41 66 52 47
51 60 72 44 81 58 63
```

```output
Centro: 4 días malos, promedio 52.4
Puerto: 3 días malos, promedio 49.6
Cerro: 6 días malos, promedio 61.3
Más días malos: Cerro
Malos en las tres: [3, 5]
```

<!-- plantilla -->
```python
import numpy as np

n = int(input())
aire = np.array([input().split() for _ in range(3)], dtype=float)
estaciones = np.array(["Centro", "Puerto", "Cerro"])

```

<!-- solucion -->
```python
import numpy as np

n = int(input())
aire = np.array([input().split() for _ in range(3)], dtype=float)
estaciones = np.array(["Centro", "Puerto", "Cerro"])

malos = aire > 50
por_estacion = malos.sum(axis=1)
promedios = aire.mean(axis=1)
for i in range(3):
    print(f"{estaciones[i]}: {por_estacion[i]} días malos, promedio {promedios[i]:.1f}")
print("Más días malos:", estaciones[por_estacion.argmax()])

dias = np.arange(1, n + 1)
en_las_tres = malos.sum(axis=0) == 3
print("Malos en las tres:", dias[en_las_tres].tolist())
```

<!-- explicacion -->
La máscara `aire > 50` tiene la misma forma que la tabla. Sumada con `axis=1` cuenta los días malos de cada estación; sumada con `axis=0` cuenta, para cada día, en cuántas estaciones fue malo, y un 3 significa que lo fue en todas.
