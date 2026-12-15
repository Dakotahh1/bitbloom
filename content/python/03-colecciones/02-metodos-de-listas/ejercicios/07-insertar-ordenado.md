---
title: Siempre ordenada
difficulty: media
minutes: 12
tags:
  - insert
  - listas ordenadas
summary: Inserta cada número en su lugar para que la lista se mantenga ordenada en todo momento, sin usar sort.
hints:
  - Para cada número nuevo, avanza una posición mientras el elemento de esa posición sea menor o igual que el número.
  - text: Revisa primero que la posición no se pase del largo de la lista, o pedirás un índice que no existe.
    after: 2
  - text: Con la posición encontrada, insert(pos, x) lo deja en su lugar y corre el resto hacia la derecha.
    after: 3
tests:
  - in: 5 2 8 3
    out: |
      [5]
      [2, 5]
      [2, 5, 8]
      [2, 3, 5, 8]
  - in: 1 1 1
    out: |
      [1]
      [1, 1]
      [1, 1, 1]
  - in: 9 8 7
    hidden: true
    out: |
      [9]
      [8, 9]
      [7, 8, 9]
  - in: -1 4 0 4
    hidden: true
    out: |
      [-1]
      [-1, 4]
      [-1, 0, 4]
      [-1, 0, 4, 4]
---

Lee números enteros en una sola línea. Agrégalos uno por uno a una lista que empieza vacía, insertando cada uno en la posición que le corresponde para que la lista quede siempre de menor a mayor. Muestra la lista después de cada inserción. No uses `sort` ni `sorted`.

Con la entrada `5 2 8 3`:

```output
[5]
[2, 5]
[2, 5, 8]
[2, 3, 5, 8]
```

<!-- plantilla -->
```python
ordenada = []
```

<!-- solucion -->
```python
ordenada = []
for texto in input().split():
    x = int(texto)
    pos = 0
    while pos < len(ordenada) and ordenada[pos] <= x:
        pos += 1
    ordenada.insert(pos, x)
    print(ordenada)
```

<!-- explicacion -->
Como la lista siempre está ordenada, el lugar del número nuevo es justo antes del primer elemento mayor que él. El `while` avanza hasta ahí, y el orden de su condición importa: `pos < len(ordenada)` va primero para que, si el número es el mayor de todos, el ciclo se detenga al final sin pedir `ordenada[pos]` fuera de la lista. `insert` hace el trabajo de correr los elementos siguientes.
