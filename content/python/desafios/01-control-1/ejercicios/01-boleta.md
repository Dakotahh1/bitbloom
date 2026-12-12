---
title: Boleta del almacén
difficulty: facil
minutes: 5
tags:
  - input
  - aritmética
summary: Calcula el total a pagar a partir del precio y la cantidad.
tests:
  - in: |
      1990
      3
    out: |
      Total: 5970
  - in: |
      500
      1
    out: |
      Total: 500
  - in: |
      1250
      12
    out: |
      Total: 15000
    hidden: true
---

Don Luis anota el precio de un producto (en pesos, sin decimales) y cuántas unidades lleva el cliente. Lee los dos números, uno por línea, y muestra el total.

```output
Total: 5970
```

<!-- plantilla -->
```python
precio = int(input())

```

<!-- solucion -->
```python
precio = int(input())
cantidad = int(input())
print("Total:", precio * cantidad)
```

<!-- explicacion -->
`input` entrega texto, por eso cada dato se convierte con `int`. `print` separa sus argumentos con un espacio, así que `print("Total:", total)` muestra `Total: 5970`.
