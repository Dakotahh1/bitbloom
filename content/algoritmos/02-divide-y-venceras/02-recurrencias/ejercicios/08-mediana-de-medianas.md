---
title: Un pivote garantizado
difficulty: dificil
minutes: 30
tags:
  - mediana de medianas
  - selección
  - recurrencias
summary: Implementa la selección con mediana de medianas y comprueba que su pivote deja al menos 3n/10 elementos a cada lado.
forbid:
  - ordenar
  - heapq
hints:
  - Escribe primero `seleccionar(a, k)`, que devuelve el k-ésimo menor. Para elegir su pivote, parte la lista en grupos de 5, ordena cada grupo con InsertionSort y toma su mediana.
  - text: 'El pivote es la mediana de esas medianas, y se obtiene llamando a la misma función: seleccionar(medianas, (len(medianas) + 1) // 2). Si la lista tiene 5 elementos o menos, ordénala directo.'
    after: 2
  - text: Después separa en menores, iguales y mayores que el pivote y sigue solo en la parte donde está el k-ésimo, como en Quickselect.
    after: 3
tests:
  - in: 12 7 4
    out: |
      Datos: 5278 3231 6753 8673 5545 7219 9864 5764 1739 5686 2195 3075
      Pivote: 5545
      Menores o iguales: 6
      Mayores o iguales: 7
      El 4-ésimo menor es 3231
  - in: 20 3 10
    out: |
      Datos: 7059 5963 9715 8138 9204 5603 1375 4405 8089 7609 5363 9442 8296 7909 2438 745 3179 3179 4487 8776
      Pivote: 5603
      Menores o iguales: 9
      Mayores o iguales: 12
      El 10-ésimo menor es 5963
  - in: 20000 11 10000
    hidden: true
    out: |
      Pivote: 4877
      Menores o iguales: 9915
      Mayores o iguales: 10088
      El 10000-ésimo menor es 4925
  - in: 20000 5 1
    hidden: true
    out: |
      Pivote: 4990
      Menores o iguales: 10013
      Mayores o iguales: 9992
      El 1-ésimo menor es 0
  - in: 3 2 2
    hidden: true
    out: |
      Datos: 7740 1882 456
      Pivote: 1882
      Menores o iguales: 2
      Mayores o iguales: 2
      El 2-ésimo menor es 1882
---

La **mediana** de una lista de m elementos es su ⌈m/2⌉-ésimo menor. El pivote de la mediana de medianas se calcula así: se parte la lista en grupos de 5 elementos seguidos (el último puede tener menos), se toma la mediana de cada grupo, y el pivote es la mediana de esas medianas.

La entrada trae `n`, una semilla y `k`. La plantilla genera `n` enteros entre 0 y 9999 y, si `n` es 20 o menos, los muestra. Muestra:

- el pivote de la mediana de medianas de la lista completa;
- cuántos elementos son menores o iguales que él, y cuántos mayores o iguales;
- el k-ésimo menor de la lista, calculado con la selección que usa ese pivote en cada llamada.

Con la entrada `12 7 4`:

```output
Datos: 5278 3231 6753 8673 5545 7219 9864 5764 1739 5686 2195 3075
Pivote: 5545
Menores o iguales: 6
Mayores o iguales: 7
El 4-ésimo menor es 3231
```

La selección es el ejercicio: no se puede usar `sorted`, `sort` ni `heapq`.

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


n, semilla, k = map(int, input().split())
a = generar(n, semilla, 10000)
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


def insertion_sort(a):
    for i in range(1, len(a)):
        clave = a[i]
        j = i - 1
        while j >= 0 and a[j] > clave:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = clave
    return a


def pivote_mm(a):
    medianas = []
    for i in range(0, len(a), 5):
        grupo = insertion_sort(a[i:i + 5])
        medianas.append(grupo[(len(grupo) - 1) // 2])
    return seleccionar(medianas, (len(medianas) + 1) // 2)


def seleccionar(a, k):
    if len(a) <= 5:
        return insertion_sort(a[:])[k - 1]
    p = pivote_mm(a)
    menores = [x for x in a if x < p]
    iguales = [x for x in a if x == p]
    if k <= len(menores):
        return seleccionar(menores, k)
    if k <= len(menores) + len(iguales):
        return p
    return seleccionar([x for x in a if x > p], k - len(menores) - len(iguales))


n, semilla, k = map(int, input().split())
a = generar(n, semilla, 10000)
if n <= 20:
    print("Datos:", *a)

p = pivote_mm(a)
print("Pivote:", p)
print("Menores o iguales:", sum(1 for x in a if x <= p))
print("Mayores o iguales:", sum(1 for x in a if x >= p))
print(f"El {k}-ésimo menor es {seleccionar(a, k)}")
```

<!-- explicacion -->
La mitad de los grupos tiene su mediana menor o igual que el pivote, y en cada uno de esos grupos hay al menos tres elementos menores o iguales que él (la mediana y los dos de abajo). Eso da al menos unos 3n/10 elementos de cada lado: en la prueba grande, más de 6000 de 20 000 a cada lado, aunque los datos sean cualesquiera.

Por eso la llamada que sigue tiene a lo más unos 7n/10 elementos, y con la llamada para el pivote la recurrencia es T(n) ≤ T(n/5) + T(7n/10) + O(n). Como 1/5 + 7/10 < 1, cada nivel del árbol cuesta una fracción fija del anterior y el total es O(n) en el peor caso. En la práctica, Quickselect con un pivote al azar suele ser más rápido, pero no tiene esta garantía.

<!-- pasos -->
1. Parte la lista en grupos de 5 seguidos, y ordena cada uno con InsertionSort para tomar su mediana.
2. El pivote es la mediana de esas medianas. Búscala con la misma función de selección.
3. Para seleccionar, separa en menores, iguales y mayores que el pivote, y sigue solo en el grupo donde cae k.
4. Si sigues en los mayores, resta a k los que dejaste atrás.
5. Con 5 elementos o menos, ordena y responde directo.

<!-- ojo -->
El último grupo puede tener menos de 5 elementos, y su mediana también cuenta.

<!-- pregunta -->
```quiz
question: Las medianas de los grupos son 40, 10, 30 y 20. ¿Cuál es el pivote?
options:
  - "10"
  - "20"
  - "30"
answer: 1
explain: Con 4 elementos, la mediana del enunciado es el segundo menor.
```
