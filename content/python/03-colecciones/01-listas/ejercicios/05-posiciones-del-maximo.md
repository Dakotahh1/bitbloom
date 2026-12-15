---
title: Dónde está el máximo
difficulty: facil
minutes: 7
tags:
  - listas
  - índices
summary: Encuentra el valor máximo de una lista y todas las posiciones en que aparece.
hints:
  - max(lista) entrega el mayor valor. Después recorre la lista con sus índices para encontrar dónde está.
  - text: Las posiciones se cuentan desde 1, así que la del índice i es i + 1.
    after: 2
tests:
  - in: |-
      5
      4
      9
      1
      3
      9
    out: |
      Máximo: 9
      Posiciones: 2 5
  - in: |-
      1
      7
    out: |
      Máximo: 7
      Posiciones: 1
  - in: |-
      4
      -3
      -1
      -1
      -2
    hidden: true
    out: |
      Máximo: -1
      Posiciones: 2 3
  - in: |-
      3
      5
      5
      5
    hidden: true
    out: |
      Máximo: 5
      Posiciones: 1 2 3
---

Lee la cantidad de números `n` (al menos 1) y después los `n` números, uno por línea. Muestra el mayor y todas las posiciones en que aparece, contando desde 1.

Con la entrada:

```
5
4
9
1
3
9
```

La salida es:

```output
Máximo: 9
Posiciones: 2 5
```

<!-- plantilla -->
```python
n = int(input())
numeros = []
for i in range(n):
    numeros.append(int(input()))
```

<!-- solucion -->
```python
n = int(input())
numeros = []
for i in range(n):
    numeros.append(int(input()))

mayor = max(numeros)
print(f"Máximo: {mayor}")
print("Posiciones:", end="")
for i in range(len(numeros)):
    if numeros[i] == mayor:
        print(f" {i + 1}", end="")
print()
```

<!-- explicacion -->
Primero se busca el máximo y después se recorre la lista otra vez para encontrarlo: no se puede saber en qué posiciones está antes de conocerlo. Como hace falta la posición de cada elemento, el recorrido es sobre los índices, con `range(len(numeros))`, y no directamente sobre los valores.
