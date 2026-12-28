---
title: El camino más barato en una grilla
difficulty: facil
minutes: 18
tags:
  - programación dinámica
  - bottom-up
  - reconstrucción
summary: Cruza una grilla con costos moviéndote solo a la derecha o hacia abajo, pagando lo menos posible.
hints:
  - Define T[f][c] como lo mínimo que se paga desde la celda (f, c) hasta la esquina final, contando ambas. Llénala desde la última fila y la última columna hacia atrás.
  - text: T[f][c] = grilla[f][c] + mín(T[f][c + 1], T[f + 1][c]), usando solo los vecinos que existen.
    after: 2
  - text: Para el camino, parte en (0, 0) y avanza hacia el vecino con menor T; si empatan, a la derecha.
    after: 3
tests:
  - in: 4 5 3
    out: |
      6 2 6 8 7
      3 8 3 9 7
      5 4 9 4 2
      6 7 2 5 6
      Costo mínimo: 38
      Camino: DDBDBDB
  - in: 1 4 2
    out: |
      2 4 1 6
      Costo mínimo: 13
      Camino: DDD
  - in: 200 250 7
    hidden: true
    out: |
      Costo mínimo: 1310
      Camino: DDDDBDDDDDDDDBDDDDDDDBDDBBDDDBBBDDDDBDDDDDDBDDDDDBDDDDBDDBBDDDBDBDDDBBBDDDDBBBBDBBBBBBBBDDDDBDDBBBBDBDBDBBDDDDBDDDDDBDDBBDDDDBBDDDDDBDBDBBBBDBBDDBBBDBDBDDDDDDDDBBDBBDDDBDBDBDBBBBDDDBDDDDDDDBDDDBBBDDBBDDDDDDBDDDBDDDDDDBDDDBBDBBBDDBBBDBBBDDDBDBDDBBDDDDDBDDBDDBDDBBDBBBBDDBDBDDDDBBDDDBDDDDDBBDBDBDDDBDDDDDDDBBDBBDBDDBDDBBBDDBDDBBDBBBBBDBBDDDBDDBBBBBBBBDBBDDBDBDBBBBDBDDBDDDBBBBBBBDDBDBBBDDDDDDBBDDBBBBBBDDBDBBDDDBDDBDBBBBDBDBBBBDDDBBDBDDBBDBBDDBBBBBBB
  - in: 6 1 5
    hidden: true
    out: |
      8
      9
      8
      2
      5
      6
      Costo mínimo: 38
      Camino: BBBBB
  - in: 8 8 11
    hidden: true
    out: |
      2 5 3 4 8 8 5 7
      7 9 7 3 6 2 6 6
      3 8 2 6 2 4 3 6
      8 7 7 5 1 4 1 9
      5 3 5 2 6 4 6 5
      2 7 2 4 8 2 2 6
      3 1 5 2 6 8 5 4
      6 3 9 2 9 7 5 3
      Costo mínimo: 50
      Camino: DDDBDBBDBBDBDB
---

La entrada trae la cantidad de filas, la de columnas y una semilla, y la plantilla genera una grilla con costos entre 1 y 9; si es de a lo más 8 × 8, la muestra. Partes en la esquina superior izquierda, llegas a la inferior derecha y en cada paso te mueves a la derecha (`D`) o hacia abajo (`B`). Pagas el costo de cada celda que pisas, incluidas la primera y la última.

Muestra el costo mínimo y el camino como una secuencia de letras. Si en algún punto los dos movimientos llevan al mismo costo mínimo, elige `D`. Con la entrada `4 5 3`:

```output
6 2 6 8 7
3 8 3 9 7
5 4 9 4 2
6 7 2 5 6
Costo mínimo: 38
Camino: DDBDBDB
```

La grilla grande tiene 200 × 250 celdas: hay más caminos que átomos en el universo, pero solo 50 000 subproblemas.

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


filas, columnas, semilla = map(int, input().split())
datos = generar(filas * columnas, semilla, 9)
grilla = [[datos[f * columnas + c] + 1 for c in range(columnas)] for f in range(filas)]
if filas <= 8 and columnas <= 8:
    for fila in grilla:
        print(*fila)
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


filas, columnas, semilla = map(int, input().split())
datos = generar(filas * columnas, semilla, 9)
grilla = [[datos[f * columnas + c] + 1 for c in range(columnas)] for f in range(filas)]
if filas <= 8 and columnas <= 8:
    for fila in grilla:
        print(*fila)

INF = float("inf")
T = [[0] * columnas for _ in range(filas)]
for f in range(filas - 1, -1, -1):
    for c in range(columnas - 1, -1, -1):
        derecha = T[f][c + 1] if c + 1 < columnas else INF
        abajo = T[f + 1][c] if f + 1 < filas else INF
        siguiente = min(derecha, abajo)
        T[f][c] = grilla[f][c] + (0 if siguiente == INF else siguiente)

camino = []
f = c = 0
while (f, c) != (filas - 1, columnas - 1):
    derecha = T[f][c + 1] if c + 1 < columnas else INF
    abajo = T[f + 1][c] if f + 1 < filas else INF
    if derecha <= abajo:
        camino.append("D")
        c += 1
    else:
        camino.append("B")
        f += 1

print("Costo mínimo:", T[0][0])
print("Camino:", "".join(camino))
```

<!-- explicacion -->
Definir la tabla como el costo **desde** cada celda hasta el final permite reconstruir el camino hacia adelante, desde el inicio: en cada celda basta mirar cuál vecino tiene el menor costo restante. Si se define como el costo desde el inicio, el camino se reconstruye desde el final, al revés.

Hay filas × columnas subproblemas y cada uno compara dos vecinos: O(filas · columnas). En cambio, la cantidad de caminos es un coeficiente binomial que, en la grilla grande, tiene más de cien cifras.

<!-- pasos -->
1. Define la función: lo mínimo que se paga desde una celda hasta el final, contando la propia.
2. Desde cada celda hay a lo más dos movimientos. Elige el más barato y suma el costo de la celda.
3. Llena la tabla desde la esquina final hacia atrás, para que los dos vecinos ya estén listos.
4. En la última fila y en la última columna queda un solo movimiento posible.
5. Para el camino, parte en la primera celda y sigue siempre el movimiento más barato.

<!-- ojo -->
También se paga la celda donde partes.

<!-- pregunta -->
```quiz
question: "La grilla tiene dos filas: 1 3 arriba y 2 4 abajo. ¿Qué se muestra?"
options:
  - Costo mínimo 6, camino BD
  - Costo mínimo 7, camino BD
  - Costo mínimo 8, camino DB
answer: 1
explain: Hacia abajo se paga 1 + 2 + 4. Por la derecha serían 1 + 3 + 4.
```
