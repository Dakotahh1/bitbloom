---
title: Contar en vez de cronometrar
difficulty: media
minutes: 20
tags:
  - experimentos
  - conteo de operaciones
  - ordenamiento
summary: Compara InsertionSort y MergeSort contando sus comparaciones en cuatro tipos de entrada.
forbid:
  - ordenar
hints:
  - Escribe cada ordenamiento como una función que devuelve sus comparaciones. Pásale una copia de cada caso, para no ordenar dos veces la misma lista.
  - text: En MergeSort, cuenta una comparación por cada elemento que se agrega mientras quedan elementos en las dos mitades. Cuando una se acaba, el resto se copia sin comparar.
    after: 2
tests:
  - in: 8 5
    out: |
      ordenado: InsertionSort 7, MergeSort 12
      inverso: InsertionSort 28, MergeSort 12
      aleatorio: InsertionSort 19, MergeSort 17
      repetidos: InsertionSort 15, MergeSort 15
  - in: 1000 7
    out: |
      ordenado: InsertionSort 999, MergeSort 4932
      inverso: InsertionSort 499500, MergeSort 5044
      aleatorio: InsertionSort 251413, MergeSort 8688
      repetidos: InsertionSort 198543, MergeSort 8171
  - in: 500 11
    hidden: true
    out: |
      ordenado: InsertionSort 499, MergeSort 2216
      inverso: InsertionSort 124750, MergeSort 2272
      aleatorio: InsertionSort 60858, MergeSort 3839
      repetidos: InsertionSort 48221, MergeSort 3609
  - in: 1 3
    hidden: true
    out: |
      ordenado: InsertionSort 0, MergeSort 0
      inverso: InsertionSort 0, MergeSort 0
      aleatorio: InsertionSort 0, MergeSort 0
      repetidos: InsertionSort 0, MergeSort 0
---

La entrada trae `n` y una semilla, y la plantilla arma cuatro casos de `n` elementos: ordenado, inverso, aleatorio y con muchos repetidos. Para cada caso, cuenta las comparaciones entre elementos que hace cada algoritmo:

- **InsertionSort**, contando como en «Ordenar contando»: cada comparación con la clave, incluida la que detiene el ciclo.
- **MergeSort**, partiendo en `medio = len(a) // 2` y contando una comparación por cada elemento que se agrega mientras quedan elementos en las dos mitades. Con empate, va primero el de la mitad izquierda.

Con la entrada `8 5`:

```output
ordenado: InsertionSort 7, MergeSort 12
inverso: InsertionSort 28, MergeSort 12
aleatorio: InsertionSort 19, MergeSort 17
repetidos: InsertionSort 15, MergeSort 15
```

Con `n` = 1000 las diferencias se vuelven enormes, y no dependen del computador en que lo ejecutes.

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


def casos(n, semilla):
    return {
        "ordenado": list(range(n)),
        "inverso": list(range(n - 1, -1, -1)),
        "aleatorio": generar(n, semilla, 1000000),
        "repetidos": generar(n, semilla, 5),
    }


n, semilla = map(int, input().split())
for tipo, a in casos(n, semilla).items():
    pass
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


def casos(n, semilla):
    return {
        "ordenado": list(range(n)),
        "inverso": list(range(n - 1, -1, -1)),
        "aleatorio": generar(n, semilla, 1000000),
        "repetidos": generar(n, semilla, 5),
    }


def insertion(a):
    a = a[:]
    cuenta = 0
    for i in range(1, len(a)):
        clave = a[i]
        j = i - 1
        while j >= 0:
            cuenta += 1
            if a[j] <= clave:
                break
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = clave
    return cuenta


def merge(a):
    """Devuelve la lista ordenada y sus comparaciones."""
    if len(a) <= 1:
        return a, 0
    medio = len(a) // 2
    izq, ci = merge(a[:medio])
    der, cd = merge(a[medio:])
    mezcla, cuenta = [], ci + cd
    i = j = 0
    while i < len(izq) and j < len(der):
        cuenta += 1
        if izq[i] <= der[j]:
            mezcla.append(izq[i])
            i += 1
        else:
            mezcla.append(der[j])
            j += 1
    mezcla.extend(izq[i:])
    mezcla.extend(der[j:])
    return mezcla, cuenta


n, semilla = map(int, input().split())
for tipo, a in casos(n, semilla).items():
    print(f"{tipo}: InsertionSort {insertion(a)}, MergeSort {merge(a)[1]}")
```

<!-- explicacion -->
Los conteos muestran a la vez el análisis y sus excepciones. En las entradas aleatorias e inversas, InsertionSort hace del orden de n²/4 y n²/2 comparaciones contra unas n log₂ n de MergeSort. Pero con la lista ordenada InsertionSort hace solo n − 1, menos que MergeSort, que nunca baja de unas (n/2) log₂ n.

Ese es el tipo de conclusión que un buen experimento entrega: no «MergeSort es mejor», sino para qué entradas gana cada uno. Y al contar en vez de cronometrar, el resultado es el mismo en cualquier computador.

<!-- pasos -->
1. Parte del InsertionSort y de la mezcla que ya escribiste en los temas anteriores.
2. Haz que cada algoritmo devuelva cuántas comparaciones hizo.
3. En MergeSort, suma las de la mitad izquierda, las de la derecha y las de la mezcla.
4. Ejecuta los dos con cada caso.

<!-- ojo -->
Los dos tienen que recibir los mismos datos. Si uno ordena la lista en su lugar, dale una copia.

<!-- pregunta -->
```quiz
question: MergeSort mezcla [1 2] con [3 4]. ¿Cuántas comparaciones cuenta?
options:
  - "2"
  - "3"
  - "4"
answer: 0
explain: Después de sacar el 1 y el 2, una mitad queda vacía. El resto pasa sin comparar.
```
