---
title: El corte más pesado
difficulty: media
minutes: 22
tags:
  - búsqueda local
  - corte máximo
  - grafos
summary: Separa los nodos de un grafo en dos lados para que crucen los arcos más pesados, cambiando nodos de lado.
hints:
  - Guarda para cada nodo la lista de sus vecinos con el peso del arco. La ganancia de cambiar `v` suma `w` por cada vecino de su mismo lado y resta `w` por cada vecino del otro.
  - text: Usa una variable que diga si hubo algún cambio en la pasada; cuando una pasada termina sin cambios, la búsqueda acabó. Esa última pasada también se cuenta.
    after: 2
tests:
  - in: |-
      6 10
      0 1 4
      0 2 3
      1 2 5
      1 3 2
      2 3 6
      2 4 1
      3 4 7
      3 5 3
      4 5 2
      0 5 5
    out: |
      Cambios: 4 en 3 pasadas
      Corte: 30 de 38 (78 %)
      Lado 1: 0 3
  - in: |-
      3 3
      0 1 5
      1 2 5
      0 2 2
    out: |
      Cambios: 2 en 2 pasadas
      Corte: 10 de 12 (83 %)
      Lado 1: 0 2
  - in: |-
      12 30
      9 2 4
      4 7 9
      8 2 9
      5 10 9
      4 10 2
      4 6 5
      8 7 1
      11 9 7
      4 5 9
      10 3 2
      0 5 5
      3 1 6
      1 10 6
      3 8 5
      5 8 5
      8 6 7
      2 10 2
      10 11 9
      2 1 2
      0 6 5
      5 3 4
      6 7 8
      5 9 9
      7 1 1
      6 5 2
      0 8 8
      11 5 3
      7 11 8
      0 11 2
      9 7 7
    hidden: true
    out: |
      Cambios: 14 en 4 pasadas
      Corte: 120 de 161 (74 %)
      Lado 1: 2 3 5 6 7 11
  - in: 5000 20000 3
    hidden: true
    out: |
      Cambios: 4135 en 7 pasadas
      Corte: 73748 de 99949 (73 %)
  - in: 300 1000 8
    hidden: true
    out: |
      Cambios: 234 en 5 pasadas
      Corte: 3656 de 4847 (75 %)
  - in: |-
      5 10
      0 1 1
      0 2 1
      0 3 1
      0 4 1
      1 2 1
      1 3 1
      1 4 1
      2 3 1
      2 4 1
      3 4 1
    hidden: true
    out: |
      Cambios: 2 en 2 pasadas
      Corte: 6 de 10 (60 %)
      Lado 1: 0 1
---

Un **corte** de un grafo separa sus nodos en dos lados, y su peso es la suma de los pesos de los arcos que cruzan de un lado al otro. Encontrar el corte más pesado es NP-hard, pero una búsqueda local muy simple da buenos resultados: cambiar un nodo de lado cuando eso aumenta el peso del corte.

Al cambiar de lado al nodo `v`, sus arcos hacia nodos de su mismo lado pasan a cruzar y los que cruzaban dejan de hacerlo: la ganancia es la suma de los pesos de los primeros menos la de los segundos. Parte con todos los nodos en el lado 0 y recorre los nodos del 0 al `n − 1`, cambiando de lado cada nodo cuya ganancia sea positiva; repite estas pasadas hasta que una pasada completa no cambie nada.

La entrada trae `n` y `m`, y una línea por arco con sus extremos y su peso; si la primera línea trae además una semilla, la plantilla genera arcos con pesos entre 1 y 9. Muestra cuántos cambios y pasadas hubo, contando la última, el peso del corte, el peso total de los arcos y qué porcentaje del total cruza, redondeado hacia abajo y, si `n` es a lo más 20, los nodos del lado 1. Con la entrada:

```
6 10
0 1 4
0 2 3
1 2 5
1 3 2
2 3 6
2 4 1
3 4 7
3 5 3
4 5 2
0 5 5
```

La salida es:

```output
Cambios: 4 en 3 pasadas
Corte: 30 de 38 (78 %)
Lado 1: 0 3
```

Hay hasta 5000 nodos y 20 000 arcos.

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


def leer_grafo():
    """Lee n y los arcos con peso. Si la primera línea trae una semilla, los arcos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(3 * m, primera[2], 1000000)
        arcos = []
        for i in range(m):
            u, v = d[3 * i] % n, d[3 * i + 1] % n
            if u == v:
                v = (u + 1) % n
            arcos.append((u, v, 1 + d[3 * i + 2] % 9))
        return n, arcos
    return n, [tuple(map(int, input().split())) for _ in range(m)]


n, arcos = leer_grafo()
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


def leer_grafo():
    """Lee n y los arcos con peso. Si la primera línea trae una semilla, los arcos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        d = generar(3 * m, primera[2], 1000000)
        arcos = []
        for i in range(m):
            u, v = d[3 * i] % n, d[3 * i + 1] % n
            if u == v:
                v = (u + 1) % n
            arcos.append((u, v, 1 + d[3 * i + 2] % 9))
        return n, arcos
    return n, [tuple(map(int, input().split())) for _ in range(m)]


n, arcos = leer_grafo()

vecinos = [[] for _ in range(n)]
for u, v, w in arcos:
    vecinos[u].append((v, w))
    vecinos[v].append((u, w))

lado = [0] * n
cambios = pasadas = 0
hubo_cambio = True
while hubo_cambio:
    hubo_cambio = False
    pasadas += 1
    for v in range(n):
        ganancia = sum(w if lado[u] == lado[v] else -w for u, w in vecinos[v])
        if ganancia > 0:
            lado[v] = 1 - lado[v]
            cambios += 1
            hubo_cambio = True

corte = sum(w for u, v, w in arcos if lado[u] != lado[v])
total = sum(w for _, _, w in arcos)
print(f"Cambios: {cambios} en {pasadas} pasada{'' if pasadas == 1 else 's'}")
print(f"Corte: {corte} de {total} ({100 * corte // total} %)")
if n <= 20:
    print("Lado 1:", *[v for v in range(n) if lado[v] == 1])
```

<!-- explicacion -->
Cada cambio aumenta el peso del corte en al menos 1, así que la búsqueda termina, y cada pasada cuesta O(n + m). En un óptimo local, ningún nodo gana al cambiar de lado: para cada nodo, el peso de sus arcos que cruzan es al menos el de los que no cruzan. Sumando sobre todos los nodos, el corte pesa al menos la mitad del total.

Esa es una **garantía** para una búsqueda local: cualquier óptimo local está a lo más a un factor 2 del óptimo, porque el corte óptimo no puede pesar más que el total. En el grafo completo de cinco nodos de una de las pruebas, el corte máximo separa 2 y 3 nodos y cruza 6 de los 10 arcos.

<!-- pasos -->
1. Guarda los vecinos de cada nodo con el peso de cada arco.
2. Parte con todos los nodos en el lado 0.
3. Para cada nodo, suma los pesos hacia los de su mismo lado y resta los que van al otro. Esa es la ganancia.
4. Si es positiva, cámbialo de lado en ese momento, antes de mirar el siguiente.
5. Repite pasadas completas hasta que en una no cambie nadie.
6. Al final, suma los arcos que unen lados distintos.

<!-- ojo -->
La pasada en que nadie cambia también se cuenta.
