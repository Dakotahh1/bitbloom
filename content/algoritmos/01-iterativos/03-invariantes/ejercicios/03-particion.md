---
title: Las cuatro zonas
difficulty: facil
minutes: 15
tags:
  - partición
  - invariantes
  - traza
summary: Ejecuta la partición de Lomuto paso a paso y muestra cómo crecen sus zonas.
hints:
  - Copia el Partition de la lección. Después de procesar cada j, la zona de menores o iguales es a[0..i], la de mayores a[i+1..j] y la de pendientes a[j+1..n−2].
  - text: Para mostrar una zona, une sus elementos con espacios y ponla entre corchetes. Una zona vacía se muestra como `[]`.
    after: 2
tests:
  - in: |-
      7
      7 2 9 4 1 8 5
    out: |
      j = 0: [] [7] [2 9 4 1 8] 5
      j = 1: [2] [7] [9 4 1 8] 5
      j = 2: [2] [7 9] [4 1 8] 5
      j = 3: [2 4] [9 7] [1 8] 5
      j = 4: [2 4 1] [7 9] [8] 5
      j = 5: [2 4 1] [7 9 8] [] 5
      Final: 2 4 1 5 9 8 7
      Pivote en la posición 3
  - in: |-
      4
      1 2 3 4
    out: |
      j = 0: [1] [] [2 3] 4
      j = 1: [1 2] [] [3] 4
      j = 2: [1 2 3] [] [] 4
      Final: 1 2 3 4
      Pivote en la posición 3
  - in: |-
      5
      9 8 7 6 1
    hidden: true
    out: |
      j = 0: [] [9] [8 7 6] 1
      j = 1: [] [9 8] [7 6] 1
      j = 2: [] [9 8 7] [6] 1
      j = 3: [] [9 8 7 6] [] 1
      Final: 1 8 7 6 9
      Pivote en la posición 0
  - in: |-
      6
      3 5 3 1 5 3
    hidden: true
    out: |
      j = 0: [3] [] [5 3 1 5] 3
      j = 1: [3] [5] [3 1 5] 3
      j = 2: [3 3] [5] [1 5] 3
      j = 3: [3 3 1] [5] [5] 3
      j = 4: [3 3 1] [5 5] [] 3
      Final: 3 3 1 3 5 5
      Pivote en la posición 3
  - in: |-
      1
      42
    hidden: true
    out: |
      Final: 42
      Pivote en la posición 0
---

Ejecuta Partition de Lomuto sobre la lista completa, con el último elemento como pivote:

```python
pivote = a[n - 1]
i = -1
for j in range(n - 1):
    if a[j] <= pivote:
        i += 1
        a[i], a[j] = a[j], a[i]
a[i + 1], a[n - 1] = a[n - 1], a[i + 1]
```

Después de procesar cada `j`, muestra las cuatro zonas: los menores o iguales que el pivote, los mayores, los que faltan por revisar, y el pivote. Al final, muestra la lista y la posición del pivote, contando desde 0.

Lee `n` y la lista. Con la entrada:

```
7
7 2 9 4 1 8 5
```

La salida es:

```output
j = 0: [] [7] [2 9 4 1 8] 5
j = 1: [2] [7] [9 4 1 8] 5
j = 2: [2] [7 9] [4 1 8] 5
j = 3: [2 4] [9 7] [1 8] 5
j = 4: [2 4 1] [7 9] [8] 5
j = 5: [2 4 1] [7 9 8] [] 5
Final: 2 4 1 5 9 8 7
Pivote en la posición 3
```

<!-- plantilla -->
```python
n = int(input())
a = list(map(int, input().split()))
```

<!-- solucion -->
```python
def zona(parte):
    return "[" + " ".join(map(str, parte)) + "]"


n = int(input())
a = list(map(int, input().split()))

pivote = a[n - 1]
i = -1
for j in range(n - 1):
    if a[j] <= pivote:
        i += 1
        a[i], a[j] = a[j], a[i]
    print(f"j = {j}: {zona(a[:i + 1])} {zona(a[i + 1:j + 1])} {zona(a[j + 1:n - 1])} {pivote}")
a[i + 1], a[n - 1] = a[n - 1], a[i + 1]

print("Final:", *a)
print("Pivote en la posición", i + 1)
```

<!-- explicacion -->
La traza muestra el invariante en acción: la primera zona solo tiene elementos menores o iguales que el pivote, la segunda solo mayores, y en cada paso un elemento sale de los pendientes y entra a una de las dos. Cuando no quedan pendientes, basta un intercambio para poner el pivote entre las zonas.

Fíjate en que los elementos de cada zona no quedan ordenados entre sí. Partition no ordena: solo separa. Quicksort, en el próximo módulo, aplica la misma separación a cada zona hasta que la lista completa queda ordenada.

<!-- pasos -->
1. El código del enunciado ya hace la partición. Falta mostrar las zonas en cada vuelta.
2. La primera zona llega hasta i, y la segunda va desde la posición siguiente hasta j.
3. La tercera va desde la posición siguiente a j hasta justo antes del pivote.
4. Escribe cada zona entre corchetes, con sus números separados por un espacio. Puede estar vacía.
5. Al terminar, pon el pivote entre las dos zonas, y muestra la lista y su posición.

<!-- ojo -->
Las zonas se muestran después de procesar cada j, no antes.
