---
title: Quicksort con el pivote en un extremo
difficulty: media
minutes: 20
tags:
  - experimentos
  - quicksort
  - peor caso
summary: Mide cuánto empeora Quicksort con el primer elemento como pivote según el tipo de entrada.
forbid:
  - ordenar
hints:
  - Usa el Quicksort con listas de «Quicksort paso a paso». En una llamada con m ≥ 2 elementos, cada uno de los otros m − 1 se compara una vez con el pivote.
  - text: Pasa el nivel como parámetro y guarda el mayor nivel en que hubo una llamada con dos o más elementos.
    after: 2
tests:
  - in: 8 5
    out: |
      ordenado: comparaciones 28, profundidad 6
      inverso: comparaciones 28, profundidad 6
      aleatorio: comparaciones 19, profundidad 3
      repetidos: comparaciones 16, profundidad 3
  - in: 500 7
    out: |
      ordenado: comparaciones 124750, profundidad 498
      inverso: comparaciones 124750, profundidad 498
      aleatorio: comparaciones 4794, profundidad 16
      repetidos: comparaciones 26185, profundidad 117
  - in: 300 11
    hidden: true
    out: |
      ordenado: comparaciones 44850, profundidad 298
      inverso: comparaciones 44850, profundidad 298
      aleatorio: comparaciones 2605, profundidad 17
      repetidos: comparaciones 9710, profundidad 67
  - in: 2 3
    hidden: true
    out: |
      ordenado: comparaciones 1, profundidad 0
      inverso: comparaciones 1, profundidad 0
      aleatorio: comparaciones 1, profundidad 0
      repetidos: comparaciones 1, profundidad 0
---

Ordena los cuatro casos de la plantilla (ordenado, inverso, aleatorio y con muchos repetidos) con el Quicksort con listas de «Quicksort paso a paso»: pivote el primer elemento, menores los estrictamente menores y mayores los mayores o iguales. Para cada caso, muestra:

- las **comparaciones**: en cada llamada con m ≥ 2 elementos se suman m − 1, una por cada elemento que se compara con el pivote;
- la **profundidad**: el mayor nivel en que hubo una llamada con dos o más elementos, con la primera llamada en el nivel 0.

Con la entrada `8 5`:

```output
ordenado: comparaciones 28, profundidad 6
inverso: comparaciones 28, profundidad 6
aleatorio: comparaciones 19, profundidad 3
repetidos: comparaciones 16, profundidad 3
```

Con `n` = 500 el contraste entre los casos es mucho más claro.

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


def quicksort(a, nivel, medida):
    """medida = [comparaciones, profundidad]"""
    if len(a) <= 1:
        return a
    medida[0] += len(a) - 1
    medida[1] = max(medida[1], nivel)
    pivote = a[0]
    menores = [x for x in a[1:] if x < pivote]
    mayores = [x for x in a[1:] if x >= pivote]
    return quicksort(menores, nivel + 1, medida) + [pivote] + quicksort(mayores, nivel + 1, medida)


n, semilla = map(int, input().split())
for tipo, a in casos(n, semilla).items():
    medida = [0, 0]
    quicksort(a, 0, medida)
    print(f"{tipo}: comparaciones {medida[0]}, profundidad {medida[1]}")
```

<!-- explicacion -->
Con la lista ordenada o al revés, el primer elemento es siempre el mínimo o el máximo, todo lo demás cae en un grupo y la profundidad llega a n − 2: son n(n − 1)/2 comparaciones, el peor caso O(n²). Con datos aleatorios, la profundidad queda en unas pocas veces log₂ n y las comparaciones cerca de 1,39 n log₂ n.

Los repetidos también son un caso malo para esta versión, porque los iguales al pivote siempre van al grupo de mayores. Un experimento que solo usara listas aleatorias habría concluido que este Quicksort es excelente; los casos de borde muestran cuándo no lo es.

<!-- pasos -->
1. Parte del Quicksort con listas, y agrega a cada llamada el nivel en que está.
2. En las llamadas con dos o más elementos, suma uno menos que su tamaño.
3. Compara también su nivel con el más profundo que llevas.
4. Las llamadas con 0 o 1 elementos no suman nada.
5. Repite con cada caso, con los dos contadores en cero.

<!-- ojo -->
La primera llamada está en el nivel 0, no en el 1.

<!-- pregunta -->
```quiz
question: La lista es 1 2 3 4. ¿Cuántas comparaciones se hacen en total?
options:
  - "3"
  - "4"
  - "6"
answer: 2
explain: "El pivote siempre es el menor: se comparan 3, después 2 y después 1."
```
