---
title: Premios de la rifa
difficulty: media
minutes: 10
tags:
  - índices
  - tolist
summary: Elige los boletos ganadores de una rifa con una lista de posiciones.
hints:
  - Las posiciones del sorteo cuentan desde 1. Restarle 1 al arreglo completo las deja contando desde 0.
  - text: boletos[posiciones - 1] elige varios boletos a la vez, en el orden del sorteo.
    after: 2
tests:
  - in: |
      1042 2210 875 3301 1999 640 2875 1500
      4 1 7
    out: |
      Vendidos: 8
      Ganadores: [3301, 1042, 2875]
      Primer premio: 3301
  - in: |
      15 16 17
      3
    hidden: true
    out: |
      Vendidos: 3
      Ganadores: [17]
      Primer premio: 17
  - in: |
      901 902 903 904 905 906
      6 5 4 3
    hidden: true
    out: |
      Vendidos: 6
      Ganadores: [906, 905, 904, 903]
      Primer premio: 906
---

La primera línea trae los números de los boletos vendidos en una rifa, en el orden en que se vendieron. La segunda trae las posiciones que salieron sorteadas, contando desde 1: la primera es la del primer premio, la segunda la del segundo, y así.

Muestra cuántos boletos se vendieron, los boletos ganadores en el orden del sorteo y el boleto del primer premio.

Con la entrada:

```
1042 2210 875 3301 1999 640 2875 1500
4 1 7
```

```output
Vendidos: 8
Ganadores: [3301, 1042, 2875]
Primer premio: 3301
```

<!-- plantilla -->
```python
import numpy as np

boletos = np.array(input().split(), dtype=int)
posiciones = np.array(input().split(), dtype=int)

```

<!-- solucion -->
```python
import numpy as np

boletos = np.array(input().split(), dtype=int)
posiciones = np.array(input().split(), dtype=int)

ganadores = boletos[posiciones - 1]
print("Vendidos:", boletos.size)
print("Ganadores:", ganadores.tolist())
print("Primer premio:", ganadores[0])
```

<!-- explicacion -->
Un arreglo de posiciones elige varios elementos de una vez y respeta el orden en que vienen. Como el sorteo cuenta desde 1, `posiciones - 1` convierte todas las posiciones al conteo desde 0 en una sola operación.

<!-- pasos -->
1. Las posiciones vienen contadas desde 1. Réstales uno a todas.
2. Úsalas para elegir varios boletos a la vez: salen en el orden del sorteo.
3. Cuántos se vendieron es el tamaño del primer arreglo.
4. El primer premio es el primero de los elegidos.

<!-- ojo -->
Lo sorteado son posiciones, y no números de boleto.

<!-- pregunta -->
```quiz
question: Los boletos vendidos son 500, 310 y 742, y salen las posiciones 3 y 1. ¿Cuál gana el primer premio?
options:
  - El 500
  - El 742
  - El 3
answer: 1
explain: El primer premio es para la posición 3, y ahí está el 742.
```
