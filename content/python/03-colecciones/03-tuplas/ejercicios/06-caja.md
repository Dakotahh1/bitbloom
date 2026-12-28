---
title: El rectángulo que los encierra
difficulty: media
minutes: 10
tags:
  - tuplas
  - desempaquetar
summary: Encuentra el rectángulo más pequeño, con lados paralelos a los ejes, que contiene un grupo de puntos.
hints:
  - Guarda cada punto como una tupla (x, y) en una lista.
  - text: El rectángulo va desde el menor x hasta el mayor x, y desde el menor y hasta el mayor y.
    after: 2
  - text: Recorre los puntos con for x, y in puntos para desempaquetar cada tupla en la misma línea del ciclo.
    after: 3
tests:
  - in: |-
      4
      1 2
      4 6
      -1 0
      3 3
    out: |
      Esquina inferior izquierda: (-1, 0)
      Esquina superior derecha: (4, 6)
      Área: 30
  - in: |-
      1
      5 5
    out: |
      Esquina inferior izquierda: (5, 5)
      Esquina superior derecha: (5, 5)
      Área: 0
  - in: |-
      3
      0 0
      10 0
      5 0
    hidden: true
    out: |
      Esquina inferior izquierda: (0, 0)
      Esquina superior derecha: (10, 0)
      Área: 0
  - in: |-
      3
      -3 -3
      -1 -7
      -6 2
    hidden: true
    out: |
      Esquina inferior izquierda: (-6, -7)
      Esquina superior derecha: (-1, 2)
      Área: 45
---

Lee la cantidad de puntos `n` (al menos 1) y sus coordenadas enteras, un punto por línea. Muestra las esquinas inferior izquierda y superior derecha del rectángulo más pequeño, con lados paralelos a los ejes, que contiene todos los puntos, y su área.

Con la entrada:

```
4
1 2
4 6
-1 0
3 3
```

La salida es:

```output
Esquina inferior izquierda: (-1, 0)
Esquina superior derecha: (4, 6)
Área: 30
```

<!-- plantilla -->
```python
n = int(input())
puntos = []
```

<!-- solucion -->
```python
n = int(input())
puntos = []
for i in range(n):
    x, y = input().split()
    puntos.append((int(x), int(y)))

xmin, ymin = puntos[0]
xmax, ymax = puntos[0]
for x, y in puntos:
    xmin = min(xmin, x)
    xmax = max(xmax, x)
    ymin = min(ymin, y)
    ymax = max(ymax, y)

print(f"Esquina inferior izquierda: {(xmin, ymin)}")
print(f"Esquina superior derecha: {(xmax, ymax)}")
print(f"Área: {(xmax - xmin) * (ymax - ymin)}")
```

<!-- explicacion -->
Los límites parten en el primer punto y se amplían con cada uno de los demás. El menor x y el menor y no tienen por qué ser del mismo punto: la esquina inferior izquierda puede no ser ninguno de los puntos leídos. Dentro de la f-string, `{(xmin, ymin)}` arma una tupla y la muestra con sus paréntesis y su coma.

<!-- pasos -->
1. Lee los puntos como tuplas de dos enteros.
2. Busca la menor y la mayor x, y la menor y la mayor y.
3. Una esquina lleva las dos menores y la otra, las dos mayores.
4. El área es el ancho por el alto.

<!-- ojo -->
Las coordenadas pueden ser negativas: no partas de 0 al buscar la menor ni la mayor.
