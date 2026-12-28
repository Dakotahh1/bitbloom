---
title: Contar inversiones
difficulty: media
minutes: 20
tags:
  - mergesort
  - divide y vencerás
summary: Cuenta los pares fuera de orden de una lista grande aprovechando la mezcla de MergeSort.
forbid:
  - ordenar
hints:
  - Una inversión es un par i < j con a[i] > a[j]. Si partes la lista en dos mitades, cada inversión está en la izquierda, en la derecha o tiene un elemento en cada mitad.
  - text: 'Las inversiones de cada mitad las cuenta la recursión. Para las que cruzan, ordena las mitades y míralas al mezclar: cuando un elemento de la derecha sale antes que uno de la izquierda, es menor que todos los que quedan en la izquierda.'
    after: 2
  - text: 'Entonces, al sacar der[j] mientras quedan len(izq) − i elementos en la izquierda, suma len(izq) − i inversiones. Los iguales no son inversión: con empate, saca primero el de la izquierda.'
    after: 3
tests:
  - in: 8 3
    out: |
      Datos: 117059 555963 179715 368138 489204 645603 441375 24405
      Inversiones: 13
  - in: 15 21
    out: |
      Datos: 108571 29549 242738 945546 476385 381524 309576 927342 49039 137132 805228 766260 574132 818903 939184
      Inversiones: 33
  - in: 50000 7
    hidden: true
    out: |
      Inversiones: 621574038
  - in: 50000 99
    hidden: true
    out: |
      Inversiones: 625073041
  - in: 1 5
    hidden: true
    out: |
      Datos: 882992
      Inversiones: 0
---

Una **inversión** de una lista es un par de posiciones `i < j` con `a[i] > a[j]`: dos elementos que están en el orden equivocado. La entrada trae `n` y una semilla, y la plantilla genera `n` enteros entre 0 y 999 999. Si `n` es 20 o menos, los muestra.

Muestra cuántas inversiones tiene la lista. Con la entrada `8 3`:

```output
Datos: 117059 555963 179715 368138 489204 645603 441375 24405
Inversiones: 13
```

Las pruebas grandes tienen 50 000 elementos, más de mil millones de pares: revisarlos todos no termina. Cuenta las inversiones mientras ordenas, sin `sorted` ni `sort`.

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, semilla = map(int, input().split())
a = generar(n, semilla, 1000000)
if n <= 20:
    print("Datos:", *a)
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def ordenar_y_contar(a):
    if len(a) <= 1:
        return a, 0
    medio = len(a) // 2
    izq, inv_izq = ordenar_y_contar(a[:medio])
    der, inv_der = ordenar_y_contar(a[medio:])
    mezcla = []
    cruzan = 0
    i = j = 0
    while i < len(izq) and j < len(der):
        if izq[i] <= der[j]:
            mezcla.append(izq[i])
            i += 1
        else:
            mezcla.append(der[j])
            cruzan += len(izq) - i
            j += 1
    mezcla.extend(izq[i:])
    mezcla.extend(der[j:])
    return mezcla, inv_izq + inv_der + cruzan


n, semilla = map(int, input().split())
a = generar(n, semilla, 1000000)
if n <= 20:
    print("Datos:", *a)

_, inversiones = ordenar_y_contar(a)
print("Inversiones:", inversiones)
```

<!-- explicacion -->
Divide: partir por la mitad. Resuelve: contar las inversiones de cada mitad, que además vuelve ordenada. Combina: contar las que cruzan durante la mezcla. Como las mitades están ordenadas, cuando `der[j]` sale antes que `izq[i]`, también es menor que todo lo que queda en la izquierda, y esas len(izq) − i inversiones se cuentan de una vez.

La combinación sigue siendo lineal, así que el total es O(n log n), igual que MergeSort. Las inversiones miden qué tan desordenada está una lista; recuerda que son exactamente los movimientos de InsertionSort, que con esta lista haría más de 600 millones.

<!-- pasos -->
1. Ordena con MergeSort, y haz que cada llamada devuelva también cuántas inversiones encontró.
2. Suma las de la mitad izquierda y las de la derecha.
3. Faltan las que cruzan: uno de la izquierda que es mayor que uno de la derecha.
4. Al mezclar, cuando pasa uno de la derecha, está invertido con todos los que quedan en la izquierda. Suma esa cantidad.
5. Con 0 o 1 elementos no hay inversiones.

<!-- ojo -->
Dos elementos iguales no forman una inversión.

<!-- pregunta -->
```quiz
question: ¿Cuántas inversiones tiene la lista 3 1 2?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: El 3 está antes que el 1 y antes que el 2. El 1 y el 2 están bien.
```
