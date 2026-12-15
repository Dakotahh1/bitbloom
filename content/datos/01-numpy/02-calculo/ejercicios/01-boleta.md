---
title: La boleta
difficulty: facil
minutes: 6
tags:
  - operaciones
  - sum
summary: Multiplica cantidades por precios y suma la boleta.
hints:
  - Lee cada línea en su propio arreglo. Al multiplicarlos, cada cantidad se multiplica por el precio de su misma posición.
tests:
  - in: |-
      2 1 3
      1200 4590 990
    out: |
      Subtotales: [2400 4590 2970]
      Total: 9960
  - in: |-
      1
      15990
    out: |
      Subtotales: [15990]
      Total: 15990
  - in: |-
      10 0 4 2
      350 1990 2490 790
    hidden: true
    out: |
      Subtotales: [3500    0 9960 1580]
      Total: 15040
---

La primera línea de la entrada trae cuántas unidades se compraron de cada producto y la segunda, el precio unitario de cada uno, en el mismo orden. Muestra el subtotal de cada producto y el total de la boleta.

Con esta entrada:

```text
2 1 3
1200 4590 990
```

la salida es:

```output
Subtotales: [2400 4590 2970]
Total: 9960
```

<!-- plantilla -->
```python
import numpy as np

cantidades = np.array(input().split(), dtype=int)
precios = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

cantidades = np.array(input().split(), dtype=int)
precios = np.array(input().split(), dtype=int)

subtotales = cantidades * precios
print("Subtotales:", subtotales)
print("Total:", subtotales.sum())
```

<!-- explicacion -->
`cantidades * precios` multiplica elemento a elemento, así que cada subtotal sale sin ciclo. El total es la suma de ese arreglo.
