---
title: Pulir recorridos con 2-opt
difficulty: media
minutes: 25
tags:
  - búsqueda local
  - 2-opt
  - vendedor viajero
summary: Mejora recorridos con movimientos 2-opt desde dos soluciones iniciales y compara el resultado.
hints:
  - Para cada par de posiciones válido, el cambio de largo es `D[a][c] + D[b][e] - D[a][b] - D[c][e]`, con a y b las paradas en las posiciones i e i + 1, y c y e las de las posiciones j y j + 1.
  - text: Recorre i de 0 a n − 2 y j de i + 2 a n − 1, saltando el caso i = 0 y j = n − 1. Si guardas el mejor cambio solo cuando es estrictamente menor, el empate queda a favor del primero revisado.
    after: 2
  - text: 'Invertir el tramo es una asignación de trozo: `recorrido[i + 1:j + 1] = reversed(recorrido[i + 1:j + 1])`.'
    after: 3
tests:
  - in: |-
      9
      2 1
      8 7
      1 6
      9 2
      4 4
      7 9
      3 8
      6 3
      0 3
    out: |
      Orden de entrada: largo 70
      Después de 2-opt: largo 38, 5 movimientos
      Vecino más cercano: largo 46
      Después de 2-opt: largo 38, 1 movimiento
      Mejor recorrido: 0 4 7 3 1 5 6 2 8
  - in: |-
      4
      0 0
      0 5
      5 0
      5 5
    out: |
      Orden de entrada: largo 30
      Después de 2-opt: largo 20, 1 movimiento
      Vecino más cercano: largo 20
      Después de 2-opt: largo 20, 0 movimientos
      Mejor recorrido: 0 1 3 2
  - in: |-
      16
      16 18
      43 58
      43 51
      54 56
      11 41
      14 42
      9 55
      14 41
      46 11
      8 4
      34 54
      13 47
      18 1
      27 8
      53 43
      38 0
    hidden: true
    out: |
      Orden de entrada: largo 626
      Después de 2-opt: largo 250, 13 movimientos
      Vecino más cercano: largo 254
      Después de 2-opt: largo 250, 1 movimiento
      Mejor recorrido: 0 9 12 13 15 8 14 3 1 2 10 6 11 4 7 5
  - in: 60 4
    hidden: true
    out: |
      Orden de entrada: largo 37212
      Después de 2-opt: largo 8662, 53 movimientos
      Vecino más cercano: largo 9616
      Después de 2-opt: largo 8046, 12 movimientos
  - in: 40 11
    hidden: true
    out: |
      Orden de entrada: largo 27342
      Después de 2-opt: largo 6432, 37 movimientos
      Vecino más cercano: largo 7124
      Después de 2-opt: largo 6368, 7 movimientos
  - in: |-
      5
      0 0
      3 0
      1 0
      2 0
      4 0
    hidden: true
    out: |
      Orden de entrada: largo 12
      Después de 2-opt: largo 8, 1 movimiento
      Vecino más cercano: largo 8
      Después de 2-opt: largo 8, 0 movimientos
      Mejor recorrido: 0 1 4 3 2
---

Aplica 2-opt con **mejor mejora** a un recorrido por `n` paradas, con la distancia de Manhattan. Un movimiento elige dos posiciones `i < j` de la lista del recorrido, con `j ≥ i + 2`, y quita dos arcos: el que une las posiciones `i` e `i + 1`, y el que une la posición `j` con la siguiente, que para la última posición es la primera. Después invierte el tramo que va de la posición `i + 1` a la `j`. Si `i` es 0 y `j` es la última posición, los dos arcos se tocan y el movimiento no se considera.

En cada paso, revisa todos los movimientos y aplica el que más acorta el recorrido; si empatan, el de menor `i` y, después, el de menor `j`. Detente cuando ningún movimiento lo acorte. Hazlo desde dos recorridos iniciales: las paradas en el orden de entrada, y el del vecino más cercano desde la parada 0, con empates a favor de la parada de menor número.

Muestra el largo de cada recorrido inicial, el largo después de 2-opt y cuántos movimientos hizo y, si `n` es a lo más 20, el mejor de los dos recorridos finales; si empatan, el que partió del orden de entrada. La entrada es como la del vecino más cercano: `n` y las coordenadas, o `n` y una semilla. Con la entrada:

```
9
2 1
8 7
1 6
9 2
4 4
7 9
3 8
6 3
0 3
```

La salida es:

```output
Orden de entrada: largo 70
Después de 2-opt: largo 38, 5 movimientos
Vecino más cercano: largo 46
Después de 2-opt: largo 38, 1 movimiento
Mejor recorrido: 0 4 7 3 1 5 6 2 8
```

Hay hasta 60 paradas.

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


def largo(recorrido):
    return sum(D[recorrido[k]][recorrido[(k + 1) % n]] for k in range(n))


def vecino_mas_cercano():
    recorrido = [0]
    pendientes = list(range(1, n))
    while pendientes:
        fila = D[recorrido[-1]]
        siguiente = min(pendientes, key=lambda p: fila[p])
        recorrido.append(siguiente)
        pendientes.remove(siguiente)
    return recorrido


def dos_opt(recorrido):
    """Aplica 2-opt con mejor mejora sobre la lista y devuelve los movimientos hechos."""
    movimientos = 0
    while True:
        mejor = (0, -1, -1)
        for i in range(n - 1):
            a, b = recorrido[i], recorrido[i + 1]
            for j in range(i + 2, n):
                if i == 0 and j == n - 1:
                    continue
                c, e = recorrido[j], recorrido[(j + 1) % n]
                cambio = D[a][c] + D[b][e] - D[a][b] - D[c][e]
                if cambio < mejor[0]:
                    mejor = (cambio, i, j)
        if mejor[1] == -1:
            return movimientos
        _, i, j = mejor
        recorrido[i + 1:j + 1] = reversed(recorrido[i + 1:j + 1])
        movimientos += 1


finales = []
for nombre, recorrido in (("Orden de entrada", list(range(n))), ("Vecino más cercano", vecino_mas_cercano())):
    print(f"{nombre}: largo {largo(recorrido)}")
    movimientos = dos_opt(recorrido)
    print(f"Después de 2-opt: largo {largo(recorrido)}, {movimientos} movimiento{'' if movimientos == 1 else 's'}")
    finales.append((largo(recorrido), recorrido))
if n <= 20:
    print("Mejor recorrido:", *min(finales, key=lambda f: f[0])[1])
```

<!-- explicacion -->
Cada paso revisa O(n²) movimientos y evalúa cada uno en O(1), gracias a que el cambio de largo solo depende de los cuatro extremos de los arcos. Aplicar el movimiento cuesta O(n), por la inversión del tramo. La cantidad de pasos no tiene una buena cota en teoría, pero en la práctica es moderada.

La solución inicial importa. En el ejemplo, ambas llegan al mismo largo, pero desde el vecino más cercano basta un movimiento. En una de las pruebas, con 60 paradas, 2-opt hace 53 movimientos desde el orden de entrada y se queda en 8662, mientras que desde el vecino más cercano hace 12 y llega a 8046: partir de una buena solución voraz suele dar un mejor óptimo local, y en menos pasos.

<!-- pasos -->
1. Calcula las distancias entre todas las paradas.
2. Escribe una función que reciba un recorrido y le aplique 2-opt hasta que nada lo acorte.
3. En cada paso revisa todos los pares de posiciones válidos, y calcula el cambio con cuatro distancias.
4. Guarda el que más acorta, y reemplázalo solo por uno estrictamente mejor. Así se respetan los empates.
5. Invierte el tramo, cuenta el movimiento y vuelve a revisar todo.
6. Úsala con los dos recorridos iniciales y compara los largos finales.

<!-- ojo -->
No todos los pares de posiciones valen: revisa qué pasa con la primera y la última.

<!-- pregunta -->
```quiz
question: El recorrido es 0 1 2 3 4, y se aplica el movimiento con i = 0 y j = 2. ¿Cómo queda?
options:
  - "0 2 1 3 4"
  - "2 1 0 3 4"
  - "0 3 2 1 4"
answer: 0
explain: Se invierte el tramo de la posición 1 a la 2. La posición i no se mueve.
```
