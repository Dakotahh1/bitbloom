---
title: La racha más larga
difficulty: dificil
minutes: 15
tags:
  - listas
  - recorridos
summary: Encuentra la racha más larga de días seguidos en que la temperatura fue subiendo.
hints:
  - Recorre la lista desde el índice 1 comparando cada elemento con el anterior. Si es mayor, la racha actual crece; si no, vuelve a empezar en 1.
  - text: Guarda el largo de la mejor racha y el índice donde empezó. La racha actual empieza en i - largo_actual + 1.
    after: 2
  - text: Actualiza la mejor racha solo cuando la actual sea estrictamente mayor, así en un empate queda la primera.
    after: 3
tests:
  - in: |-
      8
      12
      14
      13
      15
      18
      21
      20
      22
    out: |
      Racha más larga: 4 días
      Empieza el día 3
  - in: |-
      3
      9
      8
      7
    out: |
      Racha más larga: 1 días
      Empieza el día 1
  - in: |-
      6
      1
      2
      3
      1
      2
      3
    hidden: true
    out: |
      Racha más larga: 3 días
      Empieza el día 1
  - in: |-
      1
      5
    hidden: true
    out: |
      Racha más larga: 1 días
      Empieza el día 1
---

Lee la cantidad de días `n` (al menos 1) y las temperaturas de esos días, una por línea. Una **racha** es una serie de días seguidos en que cada temperatura es mayor que la del día anterior. Un solo día cuenta como una racha de largo 1.

Muestra el largo de la racha más larga y en qué día empezó (contando desde 1). Si hay varias con el mismo largo, la primera.

Con la entrada `8` seguida de `12 14 13 15 18 21 20 22` (una por línea), la racha más larga es 13, 15, 18, 21, que empieza el día 3:

```output
Racha más larga: 4 días
Empieza el día 3
```

<!-- plantilla -->
```python
n = int(input())
temperaturas = []
for i in range(n):
    temperaturas.append(int(input()))

```

<!-- solucion -->
```python
n = int(input())
temperaturas = []
for i in range(n):
    temperaturas.append(int(input()))

mejor_largo = 1
mejor_inicio = 0
actual = 1
for i in range(1, n):
    if temperaturas[i] > temperaturas[i - 1]:
        actual += 1
    else:
        actual = 1
    if actual > mejor_largo:
        mejor_largo = actual
        mejor_inicio = i - actual + 1

print(f"Racha más larga: {mejor_largo} días")
print(f"Empieza el día {mejor_inicio + 1}")
```

<!-- explicacion -->
Cada día se compara con el anterior, por eso el recorrido parte del índice 1 y usa `temperaturas[i - 1]`. La racha actual crece o se reinicia, y cuando supera a la mejor se calcula dónde empezó: si termina en `i` y tiene largo `actual`, empezó en `i - actual + 1`.

<!-- pasos -->
1. Lleva el largo de la racha actual y el de la mejor, con el día en que empezó.
2. Recorre desde el segundo día, comparando cada temperatura con la anterior.
3. Si subió, la racha crece. Si no, empieza otra de largo 1.
4. Si la actual supera a la mejor, guárdala con su día de inicio.

<!-- ojo -->
Dos temperaturas iguales cortan la racha. Si dos rachas empatan, vale la primera.
