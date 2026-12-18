---
title: 'Parte 1: la recurrencia'
difficulty: media
minutes: 40
tags:
  - programación dinámica
  - subestructura óptima
  - recursión
summary: Calcula el menor costo de repartir un párrafo en líneas con una función recursiva sin memoria y cuenta sus llamadas.
tests:
  - in: |-
      20
      el agua del río baja despacio entre las piedras y lleva hojas secas hasta el mar
    out: |
      Costo mínimo: 27
      Llamadas: 34364
  - in: |-
      8
      un gato gris duerme junto a la estufa
    out: |
      Costo mínimo: 46
      Llamadas: 26
  - in: 24 20 7
    hidden: true
    out: |
      Costo mínimo: 64
      Llamadas: 322088
  - in: 30 18 3
    hidden: true
    out: |
      Costo mínimo: 39
      Llamadas: 144412
  - in: 16 24 5
    hidden: true
    out: |
      Costo mínimo: 96
      Llamadas: 343442
  - in: 14 26 2
    hidden: true
    out: |
      Costo mínimo: 280
      Llamadas: 88732
  - in: |-
      10
      nada
    hidden: true
    out: |
      Costo mínimo: 0
      Llamadas: 2
  - in: |-
      40
      la sopa del dia
    hidden: true
    out: |
      Costo mínimo: 0
      Llamadas: 16
---

Un editor reparte un párrafo en líneas de ancho `W`: las palabras van en su orden, separadas por un espacio, y ninguna línea puede medir más de `W` caracteres. A cada línea le **sobran** los caracteres que le faltan para medir `W`, y cuesta el cuadrado de lo que le sobra; la última línea no se cobra. Elevar al cuadrado castiga las líneas muy cortas: dos líneas a las que les sobran 3 caracteres cuestan 9 + 9 = 18, mientras que una completa y otra a la que le sobran 6 cuestan 0 + 36 = 36.

Se busca la división en líneas de **menor costo**. Si la primera línea termina en la palabra `j - 1`, el resto del párrafo, desde la palabra `j`, también debe repartirse de la mejor forma posible: el problema tiene subestructura óptima. Escribe una función recursiva `mejor(i)` que calcule el menor costo de repartir las palabras desde la `i` hasta el final, probando cada palabra donde podría terminar la primera línea y sin guardar resultados. Cuenta sus llamadas, incluidas las que llegan al final del párrafo.

La primera línea trae `W` y la segunda, el párrafo; si la primera línea trae además una cantidad de palabras y una semilla, la plantilla genera palabras inventadas. Ninguna palabra mide más de `W`. Con la entrada:

```
20
el agua del río baja despacio entre las piedras y lleva hojas secas hasta el mar
```

La salida es:

```output
Costo mínimo: 27
Llamadas: 34364
```

Las pruebas tienen a lo más 26 palabras: sin memoria, las llamadas crecen exponencialmente con el largo del párrafo.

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

SILABAS = ["la", "me", "ri", "to", "su", "na", "ve", "co", "pi", "ra",
           "lu", "de", "mo", "sa", "ti", "bre", "cal", "dor", "en", "mar"]


def generar_palabras(n, semilla):
    """n palabras inventadas, de una a cuatro sílabas."""
    d = generar(5 * n, semilla, 1000)
    palabras = []
    for i in range(n):
        silabas = 1 + d[5 * i] % 4
        palabras.append("".join(SILABAS[d[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas)))
    return palabras


def leer_parrafo():
    """Lee el ancho y las palabras. Si la primera línea trae además n y una semilla, se generan."""
    primera = list(map(int, input().split()))
    if len(primera) == 3:
        return primera[0], generar_palabras(primera[1], primera[2])
    return primera[0], input().split()


W, palabras = leer_parrafo()
n = len(palabras)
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

SILABAS = ["la", "me", "ri", "to", "su", "na", "ve", "co", "pi", "ra",
           "lu", "de", "mo", "sa", "ti", "bre", "cal", "dor", "en", "mar"]


def generar_palabras(n, semilla):
    """n palabras inventadas, de una a cuatro sílabas."""
    d = generar(5 * n, semilla, 1000)
    palabras = []
    for i in range(n):
        silabas = 1 + d[5 * i] % 4
        palabras.append("".join(SILABAS[d[5 * i + 1 + s] % len(SILABAS)] for s in range(silabas)))
    return palabras


def leer_parrafo():
    """Lee el ancho y las palabras. Si la primera línea trae además n y una semilla, se generan."""
    primera = list(map(int, input().split()))
    if len(primera) == 3:
        return primera[0], generar_palabras(primera[1], primera[2])
    return primera[0], input().split()


llamadas = 0


def mejor(i):
    """El menor costo de repartir las palabras desde la i hasta el final."""
    global llamadas
    llamadas += 1
    if i == n:
        return 0
    menor = None
    ancho, j = -1, i
    while j < n and ancho + 1 + len(palabras[j]) <= W:
        ancho += 1 + len(palabras[j])         # la primera línea lleva las palabras i a j
        j += 1
        costo = (0 if j == n else (W - ancho) ** 2) + mejor(j)
        if menor is None or costo < menor:
            menor = costo
    return menor


W, palabras = leer_parrafo()
n = len(palabras)
print("Costo mínimo:", mejor(0))
print("Llamadas:", llamadas)
```

<!-- explicacion -->
Si m(i) es el menor costo desde la palabra `i`, la recurrencia es m(n) = 0 y, para i < n, m(i) es el mínimo, entre todas las primeras líneas posibles con las palabras i a j − 1, de su costo más m(j). El costo de la línea es 0 si j = n, porque es la última, y el cuadrado de lo que le sobra en otro caso. La subestructura óptima se justifica por intercambio: si el resto del párrafo no estuviera repartido de la mejor forma, cambiarlo por una división mejor bajaría el costo total.

Sin memoria, `mejor(j)` se calcula una vez por cada camino que llega a `j`, y los caminos crecen como en Fibonacci, pero con más ramas. El párrafo del río tiene solo 16 palabras y la recursión ya hace más de 34 000 llamadas, aunque hay solo 17 subproblemas distintos.
