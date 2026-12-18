---
title: Los guardias del museo
difficulty: dificil
minutes: 35
tags:
  - NP-difícil
  - aproximación
  - ramificación y acotamiento
summary: 'Cubre todos los pasillos con la menor cantidad de guardias: una 2-aproximación y el óptimo con ramificación y acotamiento.'
tests:
  - in: |-
      9 10
      0 1
      0 2
      1 3
      2 3
      3 4
      4 5
      4 6
      5 7
      6 7
      7 8
    out: |
      Aproximación: 8 guardias, en las salas 0 1 2 3 4 5 6 7
      Óptimo: 4 guardias
      Razón: 2.00
  - in: |-
      6 5
      0 1
      0 2
      0 3
      0 4
      0 5
    out: |
      Aproximación: 2 guardias, en las salas 0 1
      Óptimo: 1 guardia
      Razón: 2.00
  - in: 30 45 7
    hidden: true
    out: |
      Aproximación: 24 guardias, en las salas 0 1 2 3 4 5 6 8 9 11 12 14 15 16 19 20 21 22 23 24 25 26 28 29
      Óptimo: 15 guardias
      Razón: 1.60
  - in: 40 60 3
    hidden: true
    out: |
      Aproximación: 26 guardias, en las salas 1 3 4 5 6 8 9 11 14 15 16 18 19 20 21 23 24 25 26 29 31 33 34 35 38 39
      Óptimo: 19 guardias
      Razón: 1.37
  - in: 24 90 5
    hidden: true
    out: |
      Aproximación: 22 guardias, en las salas 0 1 2 3 4 5 6 7 8 10 11 12 13 14 15 16 17 18 19 20 21 22
      Óptimo: 16 guardias
      Razón: 1.38
  - in: 36 54 11
    hidden: true
    out: |
      Aproximación: 28 guardias, en las salas 0 1 3 5 6 7 10 11 12 13 14 16 17 18 19 20 21 22 23 24 28 29 30 31 32 33 34 35
      Óptimo: 17 guardias
      Razón: 1.65
  - in: |-
      6 15
      0 1
      0 2
      0 3
      0 4
      0 5
      1 2
      1 3
      1 4
      1 5
      2 3
      2 4
      2 5
      3 4
      3 5
      4 5
    hidden: true
    out: |
      Aproximación: 6 guardias, en las salas 0 1 2 3 4 5
      Óptimo: 5 guardias
      Razón: 1.20
  - in: |-
      2 1
      1 0
    hidden: true
    out: |
      Aproximación: 2 guardias, en las salas 0 1
      Óptimo: 1 guardia
      Razón: 2.00
---

Un museo tiene `n` salas, numeradas desde 0, unidas por pasillos, y quiere poner guardias en algunas salas de modo que cada pasillo tenga un guardia en al menos una de sus dos salas. Usar la menor cantidad de guardias es el problema de la **cobertura de vértices**, que es NP-difícil. Calcula dos cosas:

- **Una aproximación:** recorre los pasillos en el orden de la entrada y, si ninguna de sus dos salas tiene guardia, pon un guardia en ambas.
- **El óptimo**, con ramificación y acotamiento: toma un pasillo sin guardia en sus salas y prueba ponerlo en una sala y después en la otra, y descarta una rama cuando no puede mejorar la mejor solución encontrada. La aproximación sirve como primera solución.

La primera línea trae `n` y la cantidad de pasillos, y después viene un pasillo por línea con sus dos salas; si la primera línea trae además una semilla, la plantilla genera los pasillos. Muestra la cantidad de guardias de la aproximación y sus salas en orden creciente, la cantidad del óptimo y la razón entre ambas con dos decimales. Con la entrada:

```
9 10
0 1
0 2
1 3
2 3
3 4
4 5
4 6
5 7
6 7
7 8
```

La salida es:

```output
Aproximación: 8 guardias, en las salas 0 1 2 3 4 5 6 7
Óptimo: 4 guardias
Razón: 2.00
```

Las pruebas tienen hasta 40 salas y 90 pasillos: probar todos los subconjuntos de salas no termina, pero una buena cota corta casi todas las ramas.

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


def leer_museo():
    """Lee las salas y los pasillos. Si la primera línea trae una semilla, los pasillos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 2:
        return n, [tuple(map(int, input().split())) for _ in range(m)]
    d = generar(16 * m, primera[2], n)
    pasillos, vistos = [], set()
    for k in range(8 * m):
        u, v = d[2 * k], d[2 * k + 1]
        if u != v and (min(u, v), max(u, v)) not in vistos and len(pasillos) < m:
            vistos.add((min(u, v), max(u, v)))
            pasillos.append((u, v))
    return n, pasillos


n, pasillos = leer_museo()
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


def leer_museo():
    """Lee las salas y los pasillos. Si la primera línea trae una semilla, los pasillos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 2:
        return n, [tuple(map(int, input().split())) for _ in range(m)]
    d = generar(16 * m, primera[2], n)
    pasillos, vistos = [], set()
    for k in range(8 * m):
        u, v = d[2 * k], d[2 * k + 1]
        if u != v and (min(u, v), max(u, v)) not in vistos and len(pasillos) < m:
            vistos.add((min(u, v), max(u, v)))
            pasillos.append((u, v))
    return n, pasillos


n, pasillos = leer_museo()
aprox = []
con_guardia = [False] * n
for u, v in pasillos:
    if not con_guardia[u] and not con_guardia[v]:
        con_guardia[u] = con_guardia[v] = True
        aprox += [u, v]
mejor = len(aprox)


def cota(guardia):
    """Pasillos sin guardia y sin salas en común: cada uno necesita un guardia distinto."""
    usadas = [False] * n
    k = 0
    for u, v in pasillos:
        if not guardia[u] and not guardia[v] and not usadas[u] and not usadas[v]:
            usadas[u] = usadas[v] = True
            k += 1
    return k


def buscar(guardia, k):
    """Completa una solución con k guardias puestos."""
    global mejor
    libre = None
    for u, v in pasillos:
        if not guardia[u] and not guardia[v]:
            libre = (u, v)
            break
    if libre is None:
        mejor = min(mejor, k)
        return
    if k + cota(guardia) >= mejor:     # esta rama no puede bajar de la mejor solución
        return
    for sala in libre:
        guardia[sala] = True
        buscar(guardia, k + 1)
        guardia[sala] = False


buscar([False] * n, 0)
print(f"Aproximación: {len(aprox)} guardias, en las salas", *sorted(aprox))
print("Óptimo:", mejor, "guardia" if mejor == 1 else "guardias")
print(f"Razón: {len(aprox) / mejor:.2f}")
```

<!-- explicacion -->
La aproximación elige pasillos sin salas en común, y cualquier solución necesita al menos un guardia por cada uno de ellos; ella pone dos por pasillo, así que usa a lo más el doble del óptimo. Por eso la razón nunca pasa de 2, aunque puede llegar a 2, como en la estrella: la aproximación pone 2 guardias y basta 1, el del centro.

En la búsqueda exacta, todo pasillo sin guardia obliga a ponerlo en una de sus dos salas, así que ramificar en esas dos opciones no pierde soluciones. La cota usa el mismo argumento de la aproximación: si todavía quedan c pasillos sin guardia y sin salas en común, faltan al menos c guardias. Con ella, la búsqueda descarta las ramas que no pueden mejorar y resuelve en una fracción de segundo grafos donde probar todos los subconjuntos de 40 salas, más de un billón, sería imposible.
