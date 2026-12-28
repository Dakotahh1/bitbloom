---
title: ¿Cuántas miradas?
difficulty: facil
minutes: 10
tags:
  - búsqueda lineal
  - mejor y peor caso
summary: Busca valores en una lista de izquierda a derecha y cuenta cuántos elementos revisa cada búsqueda.
forbid:
  - buscar
hints:
  - Recorre la lista desde el principio y cuenta un elemento revisado en cada vuelta. Detente en el primero que coincida.
  - text: Si llegas al final sin encontrarlo, revisaste los n elementos.
    after: 2
tests:
  - in: |-
      6
      4 8 15 16 23 42
      4
      15 4 99 42
    out: |
      15: posición 3 (3 revisados)
      4: posición 1 (1 revisados)
      99: no está (6 revisados)
      42: posición 6 (6 revisados)
      Total revisados: 16
  - in: |-
      5
      7 7 3 7 1
      3
      7 1 2
    out: |
      7: posición 1 (1 revisados)
      1: posición 5 (5 revisados)
      2: no está (5 revisados)
      Total revisados: 11
  - in: |-
      1
      5
      2
      5 6
    hidden: true
    out: |
      5: posición 1 (1 revisados)
      6: no está (1 revisados)
      Total revisados: 2
  - in: |-
      300
      37 20 19 19 34 28 51 11 43 59 10 46 1 25 7 34 28 53 57 50 56 12 17 14 29 32 60 37 14 9 7 6 27 58 44 52 56 26 57 50 1 20 12 40 9 33 39 48 26 4 60 46 40 23 40 6 44 12 14 51 58 36 56 44 53 20 51 1 12 59 4 25 24 46 33 13 51 56 42 55 54 45 34 31 45 10 15 52 24 12 1 32 30 49 58 41 43 16 20 57 29 21 5 27 43 29 23 45 59 3 45 41 23 32 3 52 5 24 23 37 21 5 4 6 51 53 30 25 20 15 18 52 14 12 54 35 13 58 9 34 33 19 18 51 56 38 7 57 46 10 23 45 40 2 60 12 40 27 43 21 39 19 24 37 22 48 10 27 43 33 34 51 58 15 28 4 2 20 24 53 13 16 49 22 51 11 5 44 57 20 6 20 35 18 10 23 2 47 15 16 45 3 34 1 19 41 38 26 6 30 22 49 7 26 53 58 25 25 46 22 47 27 5 37 7 17 20 36 31 50 47 5 27 13 10 2 15 32 11 8 6 34 51 11 59 34 38 19 13 48 25 53 59 55 30 5 57 11 56 19 22 56 44 59 11 6 49 13 44 42 40 48 46 55 18 3 54 60 47 46 12 23 39 47 42 4 26 3 43 11 27 43 34 47 54 60 3 57 35 14
      40
      17 25 62 11 50 20 55 23 49 68 43 65 11 13 66 4 53 20 69 59 21 33 68 59 16 24 14 58 24 26 29 8 67 1 17 40 27 43 31 62
    hidden: true
    out: |
      17: posición 23 (23 revisados)
      25: posición 14 (14 revisados)
      62: no está (300 revisados)
      11: posición 8 (8 revisados)
      50: posición 20 (20 revisados)
      20: posición 2 (2 revisados)
      55: posición 80 (80 revisados)
      23: posición 54 (54 revisados)
      49: posición 94 (94 revisados)
      68: no está (300 revisados)
      43: posición 9 (9 revisados)
      65: no está (300 revisados)
      11: posición 8 (8 revisados)
      13: posición 76 (76 revisados)
      66: no está (300 revisados)
      4: posición 50 (50 revisados)
      53: posición 18 (18 revisados)
      20: posición 2 (2 revisados)
      69: no está (300 revisados)
      59: posición 10 (10 revisados)
      21: posición 102 (102 revisados)
      33: posición 46 (46 revisados)
      68: no está (300 revisados)
      59: posición 10 (10 revisados)
      16: posición 98 (98 revisados)
      24: posición 73 (73 revisados)
      14: posición 24 (24 revisados)
      58: posición 34 (34 revisados)
      24: posición 73 (73 revisados)
      26: posición 38 (38 revisados)
      29: posición 25 (25 revisados)
      8: posición 240 (240 revisados)
      67: no está (300 revisados)
      1: posición 13 (13 revisados)
      17: posición 23 (23 revisados)
      40: posición 44 (44 revisados)
      27: posición 33 (33 revisados)
      43: posición 9 (9 revisados)
      31: posición 84 (84 revisados)
      62: no está (300 revisados)
      Total revisados: 3837
---

Lee `n`, una línea con `n` enteros, después `q` y una línea con `q` valores a buscar. Para cada valor, recorre la lista desde el principio y muestra en qué posición aparece por primera vez (contando desde 1) y cuántos elementos tuviste que revisar. Al final, muestra el total de elementos revisados.

Con la entrada:

```
6
4 8 15 16 23 42
4
15 4 99 42
```

La salida es:

```output
15: posición 3 (3 revisados)
4: posición 1 (1 revisados)
99: no está (6 revisados)
42: posición 6 (6 revisados)
Total revisados: 16
```

La búsqueda es el ejercicio, así que no se puede usar `index`, `count` ni `find`.

<!-- plantilla -->
```python
n = int(input())
lista = list(map(int, input().split()))
q = int(input())
buscados = list(map(int, input().split()))
```

<!-- solucion -->
```python
n = int(input())
lista = list(map(int, input().split()))
q = int(input())
buscados = list(map(int, input().split()))

total = 0
for x in buscados:
    revisados = 0
    posicion = -1
    for i in range(n):
        revisados += 1
        if lista[i] == x:
            posicion = i + 1
            break
    total += revisados
    if posicion == -1:
        print(f"{x}: no está ({revisados} revisados)")
    else:
        print(f"{x}: posición {posicion} ({revisados} revisados)")

print("Total revisados:", total)
```

<!-- explicacion -->
La búsqueda lineal revisa tantos elementos como la posición donde encuentra el valor. El mejor caso es que esté al principio: un solo elemento, Ω(1). El peor caso es que no esté o que esté al final: los n elementos, O(n).

Como el mejor y el peor caso no coinciden, la búsqueda lineal no tiene una cota ajustada que valga para todas las entradas. Eso es justamente lo que formaliza la notación asintótica del próximo tema.

<!-- pasos -->
1. Por cada valor buscado, parte con cero revisados.
2. Recorre la lista desde el comienzo y suma uno por cada elemento que miras.
3. Si es el buscado, guarda su posición y detente.
4. Suma los revisados al total.
5. Muestra la línea que corresponde, según si apareció o no.

<!-- ojo -->
El elemento donde lo encuentras también cuenta como revisado.
