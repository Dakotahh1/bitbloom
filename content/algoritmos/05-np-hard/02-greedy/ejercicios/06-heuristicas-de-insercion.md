---
title: Tres formas de insertar
difficulty: media
minutes: 28
tags:
  - greedy
  - vendedor viajero
  - heurísticas
summary: Compara las inserciones más cercana, más lejana y más barata para armar recorridos.
hints:
  - Escribe una función que, dado el recorrido y una parada, devuelva el menor aumento y el índice donde insertarla. Las tres heurísticas la usan.
  - text: 'Para la más cercana y la más lejana, guarda en un diccionario la distancia de cada parada pendiente al recorrido, y actualízala con la parada recién insertada: `cerca[p] = min(cerca[p], D[c][p])`.'
    after: 2
  - text: 'Para la más lejana con empate a favor de la menor parada, usa `max(pendientes, key=lambda p: (cerca[p], -p))`.'
    after: 3
tests:
  - in: |-
      8
      0 0
      9 1
      2 7
      5 5
      8 8
      1 3
      6 2
      3 9
    out: |
      Más cercana: largo 42, recorrido 0 5 2 7 4 3 6 1
      Más lejana: largo 44, recorrido 0 6 1 4 3 7 2 5
      Más barata: largo 42, recorrido 0 5 2 7 4 3 6 1
      Gana: más cercana
  - in: |-
      3
      0 0
      4 0
      2 3
    out: |
      Más cercana: largo 14, recorrido 0 1 2
      Más lejana: largo 14, recorrido 0 1 2
      Más barata: largo 14, recorrido 0 1 2
      Gana: más cercana
  - in: |-
      18
      36 11
      4 15
      29 19
      42 22
      10 32
      11 10
      0 16
      40 10
      7 1
      30 30
      33 1
      49 21
      37 41
      10 44
      13 45
      5 20
      34 28
      36 1
    hidden: true
    out: |
      Más cercana: largo 242, recorrido 0 10 17 7 11 3 16 9 12 14 13 4 15 6 1 8 5 2
      Más lejana: largo 232, recorrido 0 17 10 5 8 1 6 15 4 13 14 12 16 9 2 3 11 7
      Más barata: largo 250, recorrido 0 10 17 7 11 3 2 5 8 6 1 15 4 13 14 12 9 16
      Gana: más lejana
  - in: 100 21
    hidden: true
    out: |
      Más cercana: largo 11590
      Más lejana: largo 10268
      Más barata: largo 10762
      Gana: más lejana
  - in: 40 8
    hidden: true
    out: |
      Más cercana: largo 7066
      Más lejana: largo 6494
      Más barata: largo 7284
      Gana: más lejana
---

Las heurísticas de inserción parten de un recorrido con dos paradas, la 0 y la más lejana de ella, y agregan las demás una a una, cada vez en la posición donde el largo aumenta menos. Insertar la parada c entre dos paradas consecutivas a y b aumenta el largo en d(a, c) + d(c, b) − d(a, b), con la distancia de Manhattan. Se diferencian en qué parada insertan en cada paso:

- **más cercana:** la de menor distancia a alguna parada del recorrido;
- **más lejana:** la de mayor distancia a su parada más cercana del recorrido;
- **más barata:** la que, en su mejor posición, aumenta menos el largo.

En cada empate entre paradas, también al elegir la más lejana de la 0, gana la de menor número. Las posiciones se revisan en orden: entre la primera y la segunda parada de la lista, después entre la segunda y la tercera, y así, terminando entre la última y la primera; si dos empatan, gana la primera revisada.

Calcula el largo de las tres y, si `n` es a lo más 20, cada recorrido, que siempre empieza en 0. Termina con la heurística ganadora; si empatan, la que aparece primero en la lista. La entrada es igual a la del ejercicio anterior, con al menos 3 paradas. Con la entrada:

```
8
0 0
9 1
2 7
5 5
8 8
1 3
6 2
3 9
```

La salida es:

```output
Más cercana: largo 42, recorrido 0 5 2 7 4 3 6 1
Más lejana: largo 44, recorrido 0 6 1 4 3 7 2 5
Más barata: largo 42, recorrido 0 5 2 7 4 3 6 1
Gana: más cercana
```

Hay hasta 100 paradas.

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


def leer_paradas():
    """Lee las paradas. Si la primera línea trae una semilla, las coordenadas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000)
        return [(d[2 * i], d[2 * i + 1]) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


paradas = leer_paradas()
n = len(paradas)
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


def leer_paradas():
    """Lee las paradas. Si la primera línea trae una semilla, las coordenadas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000)
        return [(d[2 * i], d[2 * i + 1]) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


paradas = leer_paradas()
n = len(paradas)

D = [[abs(xa - xb) + abs(ya - yb) for (xb, yb) in paradas] for (xa, ya) in paradas]


def mejor_posicion(recorrido, c):
    """Menor aumento al insertar c, y el índice donde insertarla."""
    mejor = None
    for k in range(len(recorrido)):
        a, b = recorrido[k], recorrido[(k + 1) % len(recorrido)]
        aumento = D[a][c] + D[c][b] - D[a][b]
        if mejor is None or aumento < mejor[0]:
            mejor = (aumento, k + 1)
    return mejor


def insercion(criterio):
    lejana = max(range(1, n), key=lambda j: (D[0][j], -j))
    recorrido = [0, lejana]
    pendientes = [p for p in range(n) if p != 0 and p != lejana]
    cerca = {p: min(D[0][p], D[lejana][p]) for p in pendientes}   # distancia al recorrido
    while pendientes:
        if criterio == "barata":
            mejor = None
            for c in pendientes:
                aumento, pos = mejor_posicion(recorrido, c)
                if mejor is None or aumento < mejor[0]:
                    mejor = (aumento, c, pos)
            _, c, pos = mejor
        else:
            if criterio == "cercana":
                c = min(pendientes, key=lambda p: cerca[p])
            else:
                c = max(pendientes, key=lambda p: (cerca[p], -p))
            pos = mejor_posicion(recorrido, c)[1]
        recorrido.insert(pos, c)
        pendientes.remove(c)
        for p in pendientes:
            cerca[p] = min(cerca[p], D[c][p])
    largo = sum(D[recorrido[k]][recorrido[(k + 1) % n]] for k in range(n))
    return largo, recorrido


resultados = []
for nombre, criterio in (("Más cercana", "cercana"), ("Más lejana", "lejana"), ("Más barata", "barata")):
    largo, recorrido = insercion(criterio)
    resultados.append((largo, nombre))
    if n <= 20:
        print(f"{nombre}: largo {largo}, recorrido", *recorrido)
    else:
        print(f"{nombre}: largo {largo}")
print("Gana:", min(resultados, key=lambda r: r[0])[1].lower())
```

<!-- explicacion -->
La más cercana y la más lejana guardan, para cada parada pendiente, su distancia al recorrido, y la actualizan en O(n) después de cada inserción; buscar la mejor posición también cuesta O(n), así que ambas son O(n²). La más barata revisa en cada paso todas las paradas pendientes en todas las posiciones: O(n²) por paso y O(n³) en total.

En el ejemplo gana la más cercana, pero con muchas paradas repartidas al azar suele ganar la más lejana: fija primero la forma general del recorrido con las paradas de los extremos, y las demás se acomodan después con poco costo. Ninguna gana siempre, y por eso se comparan con experimentos.

<!-- pasos -->
1. Calcula las distancias entre todas las paradas.
2. Escribe una función que busque la mejor posición de una parada: prueba cada par seguido, y al final la última con la primera.
3. Las tres heurísticas parten igual: con la parada 0 y la más lejana de ella.
4. Lo único que cambia es qué parada eliges en cada paso. Haz que esa regla sea un parámetro.
5. Guarda la distancia de cada parada pendiente al recorrido, y actualízala cada vez que insertas una.
6. Compara los tres largos.

<!-- ojo -->
La distancia de una parada al recorrido es la que tiene a su parada más cercana, también en la más lejana.

<!-- pregunta -->
```quiz
question: El recorrido es 0 2 y toca insertar la parada 1. Las dos posiciones aumentan lo mismo. ¿Cómo queda?
options:
  - "0 1 2"
  - "0 2 1"
  - "1 0 2"
answer: 0
explain: Primero se revisa el lugar entre la primera y la segunda, y en un empate gana ese.
```
