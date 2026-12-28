---
title: El mejor tramo
difficulty: media
minutes: 18
tags:
  - divide y vencerás
  - subarreglo máximo
summary: Encuentra el tramo con la mayor suma con divide y vencerás, y muestra cómo se decide en la primera división.
hints:
  - Escribe la función recursiva de la lección, que recibe lo y hi. Para la primera división, usa medio = (n − 1) // 2.
  - text: El mejor tramo que cruza el medio se arma con la mejor suma de los tramos que terminan en a[medio] más la mejor de los que empiezan en a[medio + 1]. Cada una sale de un recorrido acumulando la suma.
    after: 2
  - text: 'El tramo no puede ser vacío: si todos los números son negativos, la respuesta es el mayor de ellos. Parte los mejores con el primer elemento de cada recorrido, no con 0.'
    after: 3
tests:
  - in: |-
      8
      2 -4 3 -1 5 -6 1 4
    out: |
      Izquierda: 3
      Derecha: 5
      Cruzando: 7
      Máximo: 7
  - in: |-
      5
      -3 -1 -4 -1 -5
    out: |
      Izquierda: -1
      Derecha: -1
      Cruzando: -5
      Máximo: -1
  - in: |-
      2
      7 -2
    hidden: true
    out: |
      Izquierda: 7
      Derecha: -2
      Cruzando: 5
      Máximo: 7
  - in: |-
      1000
      43 84 23 84 79 97 -33 -79 74 12 37 47 88 -11 -5 8 22 73 83 10 30 -9 4 -91 4 -65 14 95 72 -54 59 -9 93 12 -19 -60 78 91 4 51 74 19 -59 99 25 -64 50 58 -30 87 -78 25 52 -77 -44 2 41 -32 -95 -61 23 -50 -27 55 -61 85 -61 -97 -39 58 24 -68 29 -21 -38 -61 -74 62 42 38 -56 3 -32 63 -97 73 4 -47 77 36 -21 36 -47 37 -70 82 -13 24 75 43 9 -58 66 -20 47 -25 -1 7 40 -32 -80 -64 100 41 59 -21 62 -18 20 -42 -69 -1 -59 65 2 -74 75 -61 -76 81 90 88 59 84 95 -6 30 41 -34 30 -74 24 46 -17 85 86 84 -47 88 74 -34 -39 -27 -45 64 -97 97 -59 26 -4 -49 72 64 -82 -72 -84 76 -18 -9 -90 -76 11 -2 36 61 54 -81 0 68 -10 -54 41 14 14 -66 50 -7 94 -46 64 -97 -24 -69 67 -30 -19 17 -37 25 -77 94 -21 -38 -57 -94 42 -92 38 42 8 -79 -13 -6 57 -98 -77 94 -75 -3 -81 55 -3 21 93 -21 28 -86 13 -62 94 97 -37 1 60 -35 -14 -4 -28 -73 20 13 53 36 -93 69 -46 -21 -74 68 -60 -26 91 66 26 3 44 -18 61 100 47 -12 -54 26 -50 -57 75 6 -50 17 -69 12 -68 -82 4 1 -82 -98 -42 22 57 5 22 -76 -22 26 -95 86 50 17 -97 83 18 81 80 43 28 57 7 -92 19 16 -8 -97 -54 12 -15 -50 43 81 24 80 39 80 56 -65 -17 25 -64 -81 -31 73 16 75 -14 -55 -66 20 91 -22 40 17 -22 -54 -78 33 47 57 61 -67 42 61 -53 84 -75 58 87 -47 41 25 -38 24 88 82 85 58 58 29 -24 -80 -76 -22 1 61 20 -60 39 -2 34 79 -12 54 55 44 -78 -39 -45 -42 -19 -83 -57 -19 81 85 79 -77 45 -40 24 -16 79 -66 -70 66 30 93 94 -90 -57 -58 91 -32 65 82 10 -69 89 15 60 92 -29 -9 12 -44 -77 75 15 -32 -10 80 94 -91 -64 59 -48 -64 -14 -56 -37 -42 -97 -91 -3 30 -22 40 -56 90 46 -60 -45 32 -70 -57 -88 -33 -1 63 -82 77 77 -63 9 -45 13 69 -53 -41 -91 -21 -3 -67 1 28 -76 98 -65 -44 43 17 -87 80 -57 -93 77 24 -13 -77 12 -93 47 -50 -41 4 -35 -77 -18 -37 79 -48 88 -83 28 -99 72 66 -55 -5 36 72 51 -80 10 -69 -28 -12 43 9 50 -56 -22 -22 7 -100 -48 71 74 24 -4 35 70 -18 21 39 94 -40 -16 -75 -71 70 83 10 -29 30 -59 -68 62 28 46 60 13 -60 -14 -98 6 -37 24 -6 -3 62 16 5 -33 -71 96 46 85 26 50 -38 0 10 -72 -56 71 -29 78 95 37 -55 -25 -97 -90 0 56 -53 61 -86 92 -79 97 -13 96 -72 13 13 79 -89 46 17 86 58 -50 61 82 89 -28 47 -94 42 44 -66 25 89 -41 19 67 59 1 47 75 93 51 -26 -32 -76 -89 -51 -91 65 74 67 -3 92 -83 100 -4 -8 -89 79 -44 -87 -56 32 8 -97 -51 14 -41 29 -38 -48 85 -70 77 42 -27 98 39 -27 22 -45 90 62 -51 86 -38 -55 -53 7 -83 -67 27 95 85 37 -17 4 93 25 41 55 86 18 30 -26 60 -18 11 39 -71 90 91 -30 -66 96 -84 -13 -26 -96 -86 38 20 -68 6 63 34 96 -10 -74 -4 -60 -17 55 99 57 -53 12 51 -64 -92 -71 -92 36 -6 -27 23 -24 41 48 -100 -45 -85 71 -56 32 -8 17 -40 -67 4 -41 39 -57 -27 -64 75 88 -86 -11 -25 71 -80 -73 -5 -42 57 -33 -29 99 21 -30 -88 3 -61 -15 83 32 -55 84 58 57 -4 -26 61 56 -50 -18 -89 -10 -99 -92 -70 -23 87 -55 -23 -41 32 82 100 28 49 3 -11 -66 74 84 79 12 15 -62 -44 -5 -41 -70 26 -25 1 69 -41 37 46 -55 -40 82 75 -12 -62 3 -49 -17 -37 8 88 64 59 58 51 49 -36 -67 55 27 70 79 -33 18 -46 19 68 35 -38 -92 62 -90 63 80 -21 68 76 28 15 -87 -17 47 -32 83 -85 77 -49 76 -24 -2 -37 -5 -26 -74 64 -55 1 52 32 80 -17 -55 67 45 82 70 95 16 -65 -99 33 -39 -73 -43 -62 14 -89 32 87 98 -46 95 -99 91 39 24 -65 13 24 77 68 32 6 -80 1 30 -67 -11 18 -14 -17 4 24 -93 -40 -36 39 -66 -1 32 -79 40 -53 -73 42 16 -24 -23 81 74 -36 63 65 8 -44 0 72 -77 89 56 13 76 74 89 -24 -63 71 -63 -35 62 73 81 -48 -47 63 -21 19 -82 -71 -85 -88 91 69 -46 23 -46 70 -29 -73 35 -4 -81 37 98 -40 42 -96 68 -1 -45 -8 -74 41 100 82 -61 -1 91 -1 -27 -53 -6 28 7 88 65 -19 93 -25 -21 -48 85 -45 48 -10 -6 -34
    hidden: true
    out: |
      Izquierda: 2466
      Derecha: 2367
      Cruzando: 3385
      Máximo: 3385
  - in: |-
      6
      -1 2 3 -10 4 1
    hidden: true
    out: |
      Izquierda: 5
      Derecha: 5
      Cruzando: 0
      Máximo: 5
---

Lee `n` (al menos 2) y una lista de enteros. Un **tramo** es una parte de posiciones consecutivas, con al menos un elemento. Encuentra la mayor suma de un tramo con divide y vencerás, y muestra lo que se compara en la primera división, con `medio = (n − 1) // 2`:

- `Izquierda`: la mayor suma de un tramo dentro de `a[0..medio]`.
- `Derecha`: la mayor suma de un tramo dentro de `a[medio+1..n−1]`.
- `Cruzando`: la mayor suma de un tramo que contiene a `a[medio]` y a `a[medio + 1]`.
- `Máximo`: la mayor de las tres.

Con la entrada:

```
8
2 -4 3 -1 5 -6 1 4
```

La salida es:

```output
Izquierda: 3
Derecha: 5
Cruzando: 7
Máximo: 7
```

<!-- plantilla -->
```python
n = int(input())
a = list(map(int, input().split()))
```

<!-- solucion -->
```python
def cruzando(a, lo, medio, hi):
    mejor_izq, suma = a[medio], 0
    for i in range(medio, lo - 1, -1):
        suma += a[i]
        if suma > mejor_izq:
            mejor_izq = suma
    mejor_der, suma = a[medio + 1], 0
    for j in range(medio + 1, hi + 1):
        suma += a[j]
        if suma > mejor_der:
            mejor_der = suma
    return mejor_izq + mejor_der


def suma_maxima(a, lo, hi):
    if lo == hi:
        return a[lo]
    medio = (lo + hi) // 2
    return max(suma_maxima(a, lo, medio), suma_maxima(a, medio + 1, hi), cruzando(a, lo, medio, hi))


n = int(input())
a = list(map(int, input().split()))
medio = (n - 1) // 2
izquierda = suma_maxima(a, 0, medio)
derecha = suma_maxima(a, medio + 1, n - 1)
cruza = cruzando(a, 0, medio, n - 1)
print("Izquierda:", izquierda)
print("Derecha:", derecha)
print("Cruzando:", cruza)
print("Máximo:", max(izquierda, derecha, cruza))
```

<!-- explicacion -->
La primera división muestra por qué el algoritmo es correcto: todo tramo está entero a la izquierda, entero a la derecha o cruza el medio, así que el mejor de los tres candidatos es el mejor de todos. Las dos primeras respuestas vienen de la recursión y la tercera de un recorrido lineal.

Con T(n) = 2T(n/2) + Θ(n) el algoritmo es O(n log n), mejor que los O(n²) de probar todos los tramos. Existe un algoritmo lineal para este problema que recorre la lista una vez guardando la mejor suma que termina en cada posición; compararlo con esta versión es un buen ejercicio de experimentación.

<!-- pasos -->
1. Para el tramo que cruza, busca la mejor suma que termina en el medio, avanzando hacia la izquierda.
2. Busca también la mejor que empieza justo después, avanzando hacia la derecha. Súmalas.
3. Para una mitad se hace lo mismo: el mayor entre su izquierda, su derecha y lo que cruza.
4. Un tramo de un solo elemento vale lo que vale ese elemento.
5. Muestra los tres valores de la primera división y el mayor de ellos.

<!-- ojo -->
Todos los números pueden ser negativos, y un tramo no puede estar vacío.
