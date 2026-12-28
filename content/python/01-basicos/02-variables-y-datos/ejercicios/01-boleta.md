---
title: Boleta con IVA
difficulty: facil
minutes: 6
tags:
  - input
  - f-strings
summary: Calcula el neto, el IVA y el total de una compra a partir del precio y la cantidad.
hints:
  - Convierte el precio y la cantidad con int(). El neto es precio * cantidad.
  - text: El IVA es el 19% del neto. Para mostrarlo sin decimales usa {iva:.0f} dentro de la f-string.
    after: 2
tests:
  - in: |-
      1000
      3
    out: |
      Neto: 3000
      IVA: 570
      Total: 3570
  - in: |-
      2490
      1
    out: |
      Neto: 2490
      IVA: 473
      Total: 2963
  - in: |-
      350
      12
    hidden: true
    out: |
      Neto: 4200
      IVA: 798
      Total: 4998
  - in: |-
      15990
      2
    hidden: true
    out: |
      Neto: 31980
      IVA: 6076
      Total: 38056
---

Lee el precio unitario de un producto y la cantidad comprada, ambos enteros y cada uno en una línea. Muestra el neto (precio por cantidad), el IVA (19% del neto) y el total (neto más IVA). El IVA y el total se muestran sin decimales.

Con la entrada:

```
1000
3
```

La salida es:

```output
Neto: 3000
IVA: 570
Total: 3570
```

<!-- plantilla -->
```python
precio = int(input())
cantidad = int(input())

```

<!-- solucion -->
```python
precio = int(input())
cantidad = int(input())

neto = precio * cantidad
iva = neto * 0.19
total = neto + iva

print(f"Neto: {neto}")
print(f"IVA: {iva:.0f}")
print(f"Total: {total:.0f}")
```

<!-- explicacion -->
El neto es un entero porque viene de multiplicar dos enteros. Al multiplicarlo por `0.19`, el IVA pasa a ser `float`, y por eso se muestra con `:.0f`, que redondea y no muestra decimales.

<!-- pasos -->
1. Lee el precio y la cantidad como enteros.
2. Multiplícalos para obtener el neto.
3. El IVA es el 19% del neto, y el total es la suma de los dos.
4. Muestra cada valor con su nombre, sin decimales en los dos últimos.

<!-- ojo -->
El 19% se calcula sobre el neto, no sobre el precio de una unidad.
