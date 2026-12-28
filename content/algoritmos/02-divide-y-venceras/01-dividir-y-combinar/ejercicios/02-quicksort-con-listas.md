---
title: Quicksort paso a paso
difficulty: facil
minutes: 15
tags:
  - quicksort
  - recursión
  - traza
summary: Implementa Quicksort con listas y muestra cada llamada con su pivote y sus dos grupos.
forbid:
  - ordenar
hints:
  - Escribe la función recursiva con un parámetro extra, el nivel, y llama a las dos partes con nivel + 1.
  - text: Imprime la línea de la llamada antes de las llamadas recursivas, y llama primero con los menores. Así las líneas salen en el orden pedido.
    after: 2
tests:
  - in: |-
      7
      5 3 8 1 9 2 7
    out: |
      pivote 5: [3 1 2] [8 9 7]
        pivote 3: [1 2] []
          pivote 1: [] [2]
        pivote 8: [7] [9]
      Ordenada: 1 2 3 5 7 8 9
  - in: |-
      4
      4 3 2 1
    out: |
      pivote 4: [3 2 1] []
        pivote 3: [2 1] []
          pivote 2: [1] []
      Ordenada: 1 2 3 4
  - in: |-
      6
      2 2 1 2 3 2
    hidden: true
    out: |
      pivote 2: [1] [2 2 3 2]
        pivote 2: [] [2 3 2]
          pivote 2: [] [3 2]
            pivote 3: [2] []
      Ordenada: 1 2 2 2 2 3
  - in: |-
      1
      10
    hidden: true
    out: |
      Ordenada: 10
  - in: |-
      10
      50 20 80 10 30 70 90 60 40 100
    hidden: true
    out: |
      pivote 50: [20 10 30 40] [80 70 90 60 100]
        pivote 20: [10] [30 40]
          pivote 30: [] [40]
        pivote 80: [70 60] [90 100]
          pivote 70: [60] []
          pivote 90: [] [100]
      Ordenada: 10 20 30 40 50 60 70 80 90 100
---

Ordena la lista con el Quicksort de la lección: el pivote es el primer elemento, los **menores** son los que son estrictamente menores que él y los **mayores** son los mayores o iguales.

Por cada llamada con dos o más elementos, muestra una línea con el pivote y los dos grupos, con dos espacios de sangría por cada nivel de profundidad (la primera llamada es el nivel 0). Cada llamada procesa completo el grupo de menores antes que el de mayores. Al final, muestra la lista ordenada.

Lee `n` y la lista. Con la entrada:

```
7
5 3 8 1 9 2 7
```

La salida es:

```output
pivote 5: [3 1 2] [8 9 7]
  pivote 3: [1 2] []
    pivote 1: [] [2]
  pivote 8: [7] [9]
Ordenada: 1 2 3 5 7 8 9
```

Las llamadas con 0 o 1 elementos no muestran nada.

<!-- plantilla -->
```python
def quicksort(a, nivel):
    if len(a) <= 1:
        return a
    # Elige el pivote, separa, muestra la línea y ordena cada grupo.


n = int(input())
a = list(map(int, input().split()))
print("Ordenada:", *quicksort(a, 0))
```

<!-- solucion -->
```python
def grupo(parte):
    return "[" + " ".join(map(str, parte)) + "]"


def quicksort(a, nivel):
    if len(a) <= 1:
        return a
    pivote = a[0]
    menores = [x for x in a[1:] if x < pivote]
    mayores = [x for x in a[1:] if x >= pivote]
    print("  " * nivel + f"pivote {pivote}: {grupo(menores)} {grupo(mayores)}")
    return quicksort(menores, nivel + 1) + [pivote] + quicksort(mayores, nivel + 1)


n = int(input())
a = list(map(int, input().split()))
print("Ordenada:", *quicksort(a, 0))
```

<!-- explicacion -->
La traza muestra el árbol de llamadas: cada línea es un nodo, y las líneas con un nivel más de sangría que aparecen debajo son sus hijos. Con la lista al revés el árbol degenera en una cadena: cada pivote deja todos los demás en un solo grupo y la profundidad llega a n − 1. Ese es el peor caso de Quicksort, O(n²).

Con muchos repetidos pasa algo parecido, porque los iguales al pivote siempre van al grupo de mayores. La partición en tres zonas del módulo anterior resuelve justamente eso: los iguales quedan en el centro y no vuelven a procesarse.

<!-- pasos -->
1. Si la lista tiene 0 o 1 elementos, devuélvela sin mostrar nada.
2. Toma el primero como pivote y reparte el resto en menores y mayores.
3. Muestra la línea, con dos espacios por cada nivel.
4. Ordena los menores y después los mayores, los dos con un nivel más.
5. Devuelve los menores ordenados, el pivote y los mayores ordenados.

<!-- ojo -->
Los que son iguales al pivote van con los mayores.
