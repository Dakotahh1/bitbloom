---
title: Los largos primero
difficulty: facil
minutes: 15
tags:
  - greedy
  - makespan
  - cotas
summary: Compara Graham con LPT y usa la cota inferior para garantizar qué tan cerca del óptimo queda cada uno.
hints:
  - Escribe una función que reciba los trabajos en un orden y devuelva el makespan de Graham. LPT es la misma función con `sorted(duraciones, reverse=True)`.
  - text: 'Para redondear hacia arriba sin decimales usa `-(-a // b)`: así evitas los errores de redondeo de la división con decimales.'
    after: 2
tests:
  - in: |-
      8 3
      2 8 6 4 9 11 4 10
    out: |
      Cota inferior: 18
      Graham: 22, a lo más un 23 % sobre el óptimo
      LPT: 19, a lo más un 6 % sobre el óptimo
  - in: |-
      13 4
      1 1 1 1 1 1 1 1 1 1 1 1 4
    out: |
      Cota inferior: 4
      Graham: 7, a lo más un 75 % sobre el óptimo
      LPT: 4, óptimo
  - in: |-
      9 3
      6 3 9 4 7 2 8 5 4
    hidden: true
    out: |
      Cota inferior: 16
      Graham: 17, a lo más un 7 % sobre el óptimo
      LPT: 17, a lo más un 7 % sobre el óptimo
  - in: |-
      30 5
      41 8 2 48 18 16 15 9 48 7 44 48 35 6 38 28 3 2 6 14 15 33 39 2 36 13 46 42 45 35
    hidden: true
    out: |
      Cota inferior: 149
      Graham: 164, a lo más un 11 % sobre el óptimo
      LPT: 150, a lo más un 1 % sobre el óptimo
  - in: 150000 40 11
    hidden: true
    out: |
      Cota inferior: 189234
      Graham: 189280, a lo más un 1 % sobre el óptimo
      LPT: 189234, óptimo
  - in: 2000 7 5
    hidden: true
    out: |
      Cota inferior: 14597
      Graham: 14631, a lo más un 1 % sobre el óptimo
      LPT: 14597, óptimo
  - in: |-
      1 2
      7
    hidden: true
    out: |
      Cota inferior: 7
      Graham: 7, óptimo
      LPT: 7, óptimo
---

Compara a Graham con LPT. Con la misma entrada del ejercicio anterior, calcula el makespan de Graham, con los trabajos en el orden en que llegan, y el de LPT, con los trabajos ordenados de mayor a menor duración. En ambos, cada trabajo va a la máquina menos cargada.

Como el óptimo nunca es menor que la cota inferior, la cota permite garantizar la calidad de una solución sin conocer el óptimo: si una heurística logra un makespan `M` y la cota es `C`, la heurística queda a lo más un 100 · (M − C) / C por ciento sobre el óptimo. Muestra la cota y, por cada heurística, su makespan y ese porcentaje redondeado hacia arriba, o `óptimo` si alcanza la cota. Con la entrada:

```
8 3
2 8 6 4 9 11 4 10
```

La salida es:

```output
Cota inferior: 18
Graham: 22, a lo más un 23 % sobre el óptimo
LPT: 19, a lo más un 6 % sobre el óptimo
```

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


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)
```

<!-- solucion -->
```python
import heapq

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)


def makespan(orden):
    cargas = [(0, j) for j in range(m)]
    for d in orden:
        carga, j = heapq.heappop(cargas)
        heapq.heappush(cargas, (carga + d, j))
    return max(c for c, _ in cargas)


cota = max(max(duraciones), -(-sum(duraciones) // m))
print("Cota inferior:", cota)
for nombre, orden in (("Graham", duraciones), ("LPT", sorted(duraciones, reverse=True))):
    M = makespan(orden)
    if M == cota:
        print(f"{nombre}: {M}, óptimo")
    else:
        print(f"{nombre}: {M}, a lo más un {-(-100 * (M - cota) // cota)} % sobre el óptimo")
```

<!-- explicacion -->
LPT solo agrega un ordenamiento, O(n log n), y casi siempre mejora a Graham: los trabajos largos se reparten primero y los cortos emparejan las cargas al final. En la segunda prueba, Graham reparte doce trabajos cortos entre cuatro máquinas y el largo llega al final, cuando todas tienen carga 3: es el peor caso de su garantía, 2 − 1/4 = 1,75 veces el óptimo.

El porcentaje es una garantía, no el error real, porque el óptimo puede estar por sobre la cota. En el ejemplo, LPT es óptimo, con las máquinas {11, 8}, {10, 4, 4} y {9, 6, 2}, pero la cota es 18 y no alcanza a demostrarlo. Cuando una heurística alcanza la cota, en cambio, su solución es óptima con certeza.

<!-- pasos -->
1. Escribe una función que reciba los trabajos en cierto orden y devuelva el makespan.
2. Úsala dos veces: con el orden en que llegan, y con los trabajos de mayor a menor.
3. La cota inferior es la misma para los dos.
4. Si el makespan es igual a la cota, es óptimo.
5. Si no lo es, calcula el porcentaje con la fórmula del enunciado y redondéalo hacia arriba.

<!-- ojo -->
El porcentaje se calcula sobre la cota, no sobre el makespan.
