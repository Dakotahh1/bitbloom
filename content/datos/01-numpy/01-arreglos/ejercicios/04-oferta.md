---
title: Probar una oferta
difficulty: media
minutes: 10
tags:
  - copy
  - cortes
summary: Aplica un descuento a un tramo de precios sin cambiar la lista original.
hints:
  - Si cambias un corte de precios, cambias precios. Primero haz una copia con .copy().
  - text: Sobre la copia, resta 500 al tramo entero de una vez, por ejemplo oferta[i:j + 1] -= 500.
    after: 2
tests:
  - in: |-
      1200 990 4590 2500 760
      1 3
    out: |
      Oferta: [1200  490 4090 2000  760]
      Original: [1200  990 4590 2500  760]
  - in: |-
      3000 3000 3000
      0 0
    out: |
      Oferta: [2500 3000 3000]
      Original: [3000 3000 3000]
  - in: |-
      890 1500 2100 9990 650 700
      2 5
    hidden: true
    out: |
      Oferta: [ 890 1500 1600 9490  150  200]
      Original: [ 890 1500 2100 9990  650  700]
---

Una tienda guarda sus precios en un arreglo y quiere probar una oferta: $500 de descuento en los productos que están entre dos posiciones, ambas incluidas y contando desde 0. Antes de decidir, quiere ver los precios con la oferta junto a los originales, que no pueden cambiar.

La primera línea trae los precios y la segunda las dos posiciones.

Con esta entrada:

```text
1200 990 4590 2500 760
1 3
```

la salida es:

```output
Oferta: [1200  490 4090 2000  760]
Original: [1200  990 4590 2500  760]
```

<!-- plantilla -->
```python
import numpy as np

precios = np.array(input().split(), dtype=int)
tramo = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

precios = np.array(input().split(), dtype=int)
tramo = np.array(input().split(), dtype=int)

oferta = precios.copy()
oferta[tramo[0]:tramo[1] + 1] -= 500
print("Oferta:", oferta)
print("Original:", precios)
```

<!-- explicacion -->
Sin `.copy()`, `oferta = precios` solo le pone otro nombre al mismo arreglo, y el descuento aparecería también en los originales. Lo mismo pasaría si restaras sobre un corte de `precios`, porque un corte es una vista.

<!-- pasos -->
1. Haz una copia independiente de los precios.
2. Elige en la copia el tramo entre las dos posiciones.
3. Réstale 500 a ese tramo.
4. Muestra la copia y después el original.

<!-- ojo -->
Las dos posiciones reciben el descuento, y un corte no incluye el final.
