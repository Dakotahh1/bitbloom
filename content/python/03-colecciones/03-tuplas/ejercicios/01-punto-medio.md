---
title: Punto medio y distancia
difficulty: facil
minutes: 8
tags:
  - tuplas
  - desempaquetado
summary: Guarda dos puntos como tuplas y calcula su punto medio y la distancia entre ellos.
hints:
  - Lee las cuatro coordenadas y arma dos tuplas, una por punto.
  - text: Desempaqueta cada tupla en dos variables. La distancia es la raíz de (x2 - x1)² + (y2 - y1)²; puedes usar ** 0.5 para la raíz.
    after: 2
tests:
  - in: |-
      0
      0
      3
      4
    out: |
      Punto medio: (1.5, 2.0)
      Distancia: 5.00
  - in: |-
      1.5
      -2
      1.5
      6
    out: |
      Punto medio: (1.5, 2.0)
      Distancia: 8.00
  - in: |-
      -3
      -3
      2
      9
    hidden: true
    out: |
      Punto medio: (-0.5, 3.0)
      Distancia: 13.00
---

Lee las coordenadas de dos puntos en el plano: `x1`, `y1`, `x2`, `y2`, cada una en una línea (pueden tener decimales). Guarda cada punto como una tupla `(x, y)`.

Muestra el punto medio con un decimal en cada coordenada y la distancia entre los puntos con dos decimales.

Con la entrada:

```
0
0
3
4
```

La salida es:

```output
Punto medio: (1.5, 2.0)
Distancia: 5.00
```

<!-- plantilla -->
```python
p = (float(input()), float(input()))
q = (float(input()), float(input()))

```

<!-- solucion -->
```python
p = (float(input()), float(input()))
q = (float(input()), float(input()))

x1, y1 = p
x2, y2 = q
medio = ((x1 + x2) / 2, (y1 + y2) / 2)
distancia = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5

print(f"Punto medio: ({medio[0]:.1f}, {medio[1]:.1f})")
print(f"Distancia: {distancia:.2f}")
```

<!-- explicacion -->
Cada punto es un dato con dos partes que van juntas, el caso típico para una tupla. Desempaquetar con `x1, y1 = p` hace que las fórmulas se lean igual que en matemáticas. Elevar a 0.5 es lo mismo que sacar la raíz cuadrada.

<!-- pasos -->
1. Separa cada tupla en su x y su y.
2. El punto medio tiene el promedio de las dos x y el de las dos y.
3. La distancia es la raíz de la suma de los cuadrados de las diferencias.
4. Muestra los resultados con los decimales que se piden.

<!-- ojo -->
Las coordenadas pueden ser negativas o tener decimales.
