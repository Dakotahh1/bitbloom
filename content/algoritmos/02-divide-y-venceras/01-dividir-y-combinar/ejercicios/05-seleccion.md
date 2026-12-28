---
title: El k-ésimo sin ordenar
difficulty: media
minutes: 18
tags:
  - quickselect
  - divide y vencerás
summary: Encuentra el k-ésimo menor de una lista grande separando alrededor de un pivote y siguiendo solo la parte que importa.
forbid:
  - ordenar
  - heapq
hints:
  - 'Separa la lista en tres grupos respecto a un pivote: menores, iguales y mayores. Según sus tamaños sabes en cuál de los tres está el k-ésimo.'
  - text: Si k ≤ len(menores), busca el k-ésimo en menores. Si k ≤ len(menores) + len(iguales), la respuesta es el pivote. Si no, busca el (k − len(menores) − len(iguales))-ésimo en mayores.
    after: 2
  - text: 'Como solo sigues un grupo, puedes escribirlo con un ciclo en vez de recursión: reemplaza la lista y k, y repite.'
    after: 3
tests:
  - in: |-
      10 5
      3
      1 5 10
    out: |
      Datos: 992 773 234 405 375 411 619 909 90 824
      k = 1: 90
      k = 5: 411
      k = 10: 992
  - in: |-
      7 1
      2
      4 4
    out: |
      Datos: 774 153 196 870 34 795 130
      k = 4: 196
      k = 4: 196
  - in: |-
      200000 9
      4
      1 100000 199999 200000
    hidden: true
    out: |
      k = 1: 0
      k = 100000: 498
      k = 199999: 999
      k = 200000: 999
  - in: |-
      200000 33
      3
      77777 150000 2
    hidden: true
    out: |
      k = 77777: 386
      k = 150000: 750
      k = 2: 0
---

La entrada trae `n` y una semilla en la primera línea; la plantilla genera `n` enteros entre 0 y 999 (con muchos repetidos) y, si `n` es 20 o menos, los muestra. Después viene `q` y una línea con `q` valores de `k`. Para cada `k`, muestra el k-ésimo menor de la lista: el que quedaría en la posición `k` (contando desde 1) si la ordenaras.

Con la entrada:

```
10 5
3
1 5 10
```

La salida es:

```output
Datos: 992 773 234 405 375 411 619 909 90 824
k = 1: 90
k = 5: 411
k = 10: 992
```

Las pruebas grandes tienen 200 000 elementos. El ejercicio es encontrar el valor sin ordenar la lista, así que no se puede usar `sorted`, `sort` ni `heapq`.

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
a = generar(n, semilla, 1000)
if n <= 20:
    print("Datos:", *a)
q = int(input())
ks = list(map(int, input().split()))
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


def seleccionar(a, k):
    while True:
        pivote = a[len(a) // 2]
        menores = [x for x in a if x < pivote]
        iguales = [x for x in a if x == pivote]
        if k <= len(menores):
            a = menores
        elif k <= len(menores) + len(iguales):
            return pivote
        else:
            k -= len(menores) + len(iguales)
            a = [x for x in a if x > pivote]


n, semilla = map(int, input().split())
a = generar(n, semilla, 1000)
if n <= 20:
    print("Datos:", *a)
q = int(input())
ks = list(map(int, input().split()))
for k in ks:
    print(f"k = {k}: {seleccionar(a, k)}")
```

<!-- explicacion -->
Quickselect es Quicksort sin la mitad del trabajo: después de separar, el k-ésimo está en uno solo de los grupos, así que solo ese se sigue procesando. Si el pivote deja grupos de tamaños parecidos, el costo es n + n/2 + n/4 + … < 2n: O(n) en promedio, mejor que ordenar.

El peor caso sigue siendo O(n²), cuando el pivote es siempre uno de los extremos. El tema de recurrencias muestra una forma de elegir el pivote, la mediana de medianas, que garantiza O(n) incluso en el peor caso.

<!-- pasos -->
1. Elige un pivote y separa la lista en menores, iguales y mayores.
2. Si k cae entre los menores, sigue buscando solo ahí.
3. Si cae entre los iguales, la respuesta es el pivote.
4. Si cae entre los mayores, sigue ahí, pero resta a k los que dejaste atrás.
5. No ordenes ninguna parte: cada vez queda una lista más chica.

<!-- ojo -->
Hay muchos repetidos, y cada uno ocupa su propia posición.

<!-- pregunta -->
```quiz
question: La lista es 7 3 7 1 9. ¿Cuál es el de k = 4?
options:
  - "3"
  - "7"
  - "9"
answer: 1
explain: En orden es 1 3 7 7 9. Los dos 7 ocupan las posiciones 3 y 4.
```
