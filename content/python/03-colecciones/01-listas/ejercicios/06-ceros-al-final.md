---
title: Ceros al final
difficulty: media
minutes: 12
tags:
  - listas
  - dos índices
summary: Mueve todos los ceros de una lista al final, sin cambiar el orden de los demás y sin crear otra lista.
hints:
  - Lleva un segundo índice, k, que marca dónde va el próximo número distinto de cero.
  - text: Recorre la lista. Cada vez que encuentres un número distinto de cero, cópialo en la posición k y avanza k.
    after: 2
  - text: Al terminar, todo lo que está desde k hasta el final debe ser cero.
    after: 3
tests:
  - in: |-
      5
      0
      3
      0
      1
      2
    out: |
      [3, 1, 2, 0, 0]
  - in: |-
      3
      1
      2
      3
    out: |
      [1, 2, 3]
  - in: |-
      2
      0
      0
    hidden: true
    out: |
      [0, 0]
  - in: |-
      6
      5
      0
      -1
      0
      0
      4
    hidden: true
    out: |
      [5, -1, 4, 0, 0, 0]
---

Lee `n` y después `n` enteros, uno por línea. Mueve todos los ceros al final de la lista, dejando los demás números en el orden en que estaban, y muestra la lista con `print`. Hazlo modificando la misma lista, sin crear otra.

Con la entrada:

```
5
0
3
0
1
2
```

La salida es:

```output
[3, 1, 2, 0, 0]
```

<!-- plantilla -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))
```

<!-- solucion -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))

k = 0
for i in range(n):
    if lista[i] != 0:
        lista[k] = lista[i]
        k += 1
for i in range(k, n):
    lista[i] = 0
print(lista)
```

<!-- explicacion -->
`i` recorre la lista leyendo y `k` va detrás escribiendo. Como `k` nunca adelanta a `i`, copiar `lista[i]` en `lista[k]` no pisa ningún número que falte por leer. Al terminar el primer ciclo, los números distintos de cero ocupan las primeras `k` posiciones en su orden original, y el segundo ciclo rellena con ceros el resto.

<!-- pasos -->
1. Lleva la cuenta de en qué lugar va el próximo número distinto de cero. Parte en el primero.
2. Recorre la lista: cuando encuentres uno, cópialo en ese lugar y avanza la cuenta.
3. Al terminar, llena con ceros desde ese lugar hasta el final.

<!-- ojo -->
Se modifica la misma lista, y los demás números conservan su orden.

<!-- pregunta -->
```quiz
question: ¿Cómo queda [4, 0, 0, 1]?
options:
  - "[1, 4, 0, 0]"
  - "[4, 1, 0, 0]"
  - "[4, 1]"
answer: 1
explain: Los ceros pasan al final, no desaparecen, y el 4 sigue antes que el 1.
```
