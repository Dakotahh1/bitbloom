---
title: Ordenar contando
difficulty: facil
minutes: 12
tags:
  - ordenamiento
  - conteo de operaciones
summary: Implementa InsertionSort y cuenta cuántas comparaciones y movimientos hace.
forbid:
  - ordenar
hints:
  - Parte del InsertionSort de la lección y agrega dos contadores.
  - text: 'Si escribes `while j >= 0 and a[j] > clave`, la comparación que da falso no queda dentro del ciclo y no la cuentas. Separa la condición: `while j >= 0:` y, adentro, cuenta y después sal con `break` si `a[j] <= clave`.'
    after: 2
tests:
  - in: |-
      5
      5 2 4 6 1
    out: |
      1 2 4 5 6
      Comparaciones: 8
      Movimientos: 6
  - in: |-
      6
      1 2 3 4 5 6
    out: |
      1 2 3 4 5 6
      Comparaciones: 5
      Movimientos: 0
  - in: |-
      7
      7 6 5 4 3 2 1
    hidden: true
    out: |
      1 2 3 4 5 6 7
      Comparaciones: 21
      Movimientos: 21
  - in: |-
      8
      3 1 3 2 1 3 2 1
    hidden: true
    out: |
      1 1 1 2 2 3 3 3
      Comparaciones: 20
      Movimientos: 14
  - in: |-
      1
      42
    hidden: true
    out: |
      42
      Comparaciones: 0
      Movimientos: 0
  - in: |-
      200
      190 734 -602 860 976 104 892 -266 -44 -901 358 31 -561 232 -546 879 -410 -6 418 603 -566 -327 988 -104 -856 -478 -605 -671 -819 -89 576 100 -250 -608 -34 610 -333 -511 305 620 -173 -136 -574 -872 -120 -43 -377 -567 -774 335 686 279 392 -328 361 758 807 -453 -192 602 -224 -531 -134 -843 -172 524 369 -144 -987 785 -50 -557 95 -807 -293 629 -956 -241 443 -264 -981 -464 155 678 -686 -930 -116 -630 -432 -866 563 -692 -172 402 491 695 -258 835 336 165 -27 -660 20 728 793 45 -363 778 781 -629 415 86 399 787 -988 953 -828 -865 -935 178 -292 94 937 437 793 -95 717 673 -757 384 445 249 586 239 657 -57 622 305 -713 404 -634 893 623 -589 511 910 827 120 -86 997 821 983 -715 -834 960 -693 811 -362 -309 -232 -862 -878 123 127 411 -283 -52 -883 -606 -430 390 688 -330 -815 -427 919 -685 -488 -46 -582 -130 -771 73 638 845 964 -347 -500 -805 -426 337 817 -640 -976 -972 296 -191 754 255 -61
    hidden: true
    out: |
      -988 -987 -981 -976 -972 -956 -935 -930 -901 -883 -878 -872 -866 -865 -862 -856 -843 -834 -828 -819 -815 -807 -805 -774 -771 -757 -715 -713 -693 -692 -686 -685 -671 -660 -640 -634 -630 -629 -608 -606 -605 -602 -589 -582 -574 -567 -566 -561 -557 -546 -531 -511 -500 -488 -478 -464 -453 -432 -430 -427 -426 -410 -377 -363 -362 -347 -333 -330 -328 -327 -309 -293 -292 -283 -266 -264 -258 -250 -241 -232 -224 -192 -191 -173 -172 -172 -144 -136 -134 -130 -120 -116 -104 -95 -89 -86 -61 -57 -52 -50 -46 -44 -43 -34 -27 -6 20 31 45 73 86 94 95 100 104 120 123 127 155 165 178 190 232 239 249 255 279 296 305 305 335 336 337 358 361 369 384 390 392 399 402 404 411 415 418 437 443 445 491 511 524 563 576 586 602 603 610 620 622 623 629 638 657 673 678 686 688 695 717 728 734 754 758 778 781 785 787 793 793 807 811 817 821 827 835 845 860 879 892 893 910 919 937 953 960 964 976 983 988 997
      Comparaciones: 10004
      Movimientos: 9809
---

Lee `n` y después, en una línea, `n` enteros. Ordénalos de menor a mayor con InsertionSort y muestra la lista ordenada, cuántas comparaciones entre elementos hizo el algoritmo y cuántos movimientos.

- Una **comparación** es cada vez que el algoritmo compara `a[j]` con la clave, incluida la última, la que detiene el ciclo.
- Un **movimiento** es cada vez que corre un elemento una posición a la derecha.

Con la entrada:

```
5
5 2 4 6 1
```

La salida es:

```output
1 2 4 5 6
Comparaciones: 8
Movimientos: 6
```

El ejercicio es escribir el ordenamiento a mano, así que no se puede usar `sorted` ni `sort`.

<!-- plantilla -->
```python
def insertion_sort(a):
    comparaciones = 0
    movimientos = 0
    # Ordena la lista a en su lugar y cuenta.

    return comparaciones, movimientos


n = int(input())
a = list(map(int, input().split()))
comparaciones, movimientos = insertion_sort(a)
print(*a)
print("Comparaciones:", comparaciones)
print("Movimientos:", movimientos)
```

<!-- solucion -->
```python
def insertion_sort(a):
    comparaciones = 0
    movimientos = 0
    for i in range(1, len(a)):
        clave = a[i]
        j = i - 1
        while j >= 0:
            comparaciones += 1
            if a[j] <= clave:
                break
            a[j + 1] = a[j]
            movimientos += 1
            j -= 1
        a[j + 1] = clave
    return comparaciones, movimientos


n = int(input())
a = list(map(int, input().split()))
comparaciones, movimientos = insertion_sort(a)
print(*a)
print("Comparaciones:", comparaciones)
print("Movimientos:", movimientos)
```

<!-- explicacion -->
Cada comparación que da verdadero produce un movimiento, y las que dan falso son a lo más una por cada clave. Por eso las comparaciones son los movimientos más n − 1, menos las claves que llegaron hasta el principio sin encontrar un menor.

Los movimientos cuentan algo que no depende del algoritmo: las **inversiones** de la lista, es decir, los pares que están en el orden equivocado. Una lista ordenada no tiene ninguna y el algoritmo hace n − 1 comparaciones. Una lista al revés tiene todos sus pares invertidos: n(n − 1)/2 movimientos, el peor caso.

<!-- pasos -->
1. Recorre la lista desde el segundo elemento. Ese es la clave de la vuelta.
2. Compárala con los de su izquierda, partiendo por el más cercano, y suma una comparación cada vez.
3. Si el otro es mayor, córrelo una posición a la derecha y suma un movimiento.
4. Si no es mayor, detente.
5. Pon la clave en el hueco que quedó.

<!-- ojo -->
La comparación que detiene el ciclo también se cuenta.
