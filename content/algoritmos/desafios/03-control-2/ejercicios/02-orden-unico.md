---
title: ¿Hay un solo orden?
difficulty: media
minutes: 20
tags:
  - grafos
  - orden topológico
  - Kahn
summary: Decide si las precedencias entre tareas permiten un único orden, varios o ninguno.
tests:
  - in: |-
      7 9
      3 0
      0 4
      4 1
      3 4
      1 2
      5 2
      4 6
      6 5
      1 6
    out: |
      Orden único: 3 0 4 1 6 5 2
  - in: |-
      6 6
      0 1
      0 2
      1 3
      2 3
      3 4
      4 5
    out: |
      Varios órdenes: en el paso 2 están disponibles 1 2
  - in: |-
      5 5
      0 1
      1 2
      2 3
      3 1
      0 4
    hidden: true
    out: |
      Hay un ciclo: 3 tareas no se pueden ordenar
  - in: 100000 150000 7 -1 0
    hidden: true
    out: |
      Orden único: empieza en 37148 y termina en 68192
  - in: 100000 150000 1 81234 0
    hidden: true
    out: |
      Varios órdenes: en el paso 72809 están disponibles 24611 80285
  - in: 80000 100000 5 -1 40000
    hidden: true
    out: |
      Hay un ciclo: 40001 tareas no se pueden ordenar
  - in: 1 0
    hidden: true
    out: |
      Orden único: 0
---

Hay `n` tareas, numeradas desde 0, y una lista de precedencias: cada par `u v` dice que la tarea `u` debe hacerse antes que la `v`. Decide si existe un orden que respete todas las precedencias y si es el único:

- si no existe, muestra cuántas tareas no se pueden ordenar, como en `Hay un ciclo: 4 tareas no se pueden ordenar`;
- si es único y `n` es a lo más 30, muéstralo; si `n` es mayor, muestra solo su primera y su última tarea, como en `Orden único: empieza en 12 y termina en 45`;
- si hay varios, muestra el primer paso del orden, contando desde 1, en que hay más de una tarea disponible, y cuáles son, en orden creciente.

La primera línea trae `n` y la cantidad de precedencias, y después viene una precedencia por línea; si la primera línea trae además tres números más, la plantilla genera las precedencias. Con la entrada:

```
7 9
3 0
0 4
4 1
3 4
1 2
5 2
4 6
6 5
1 6
```

La salida es:

```output
Orden único: 3 0 4 1 6 5 2
```

Con la entrada:

```
6 6
0 1
0 2
1 3
2 3
3 4
4 5
```

la salida es:

```output
Varios órdenes: en el paso 2 están disponibles 1 2
```

Hay hasta 100 000 tareas.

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


def leer_tareas():
    """Lee n y las precedencias. Si la primera línea trae una semilla, se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 2:
        return n, [tuple(map(int, input().split())) for _ in range(m)]
    semilla, hueco, vuelta = primera[2], primera[3], primera[4]
    d = generar(n + 2 * m, semilla, 1000000000)
    orden = list(range(n))
    for i in range(n - 1, 0, -1):                # un orden al azar
        j = d[i] % (i + 1)
        orden[i], orden[j] = orden[j], orden[i]
    arcos = [(orden[i], orden[i + 1]) for i in range(n - 1) if i != hueco]
    for k in range(m):                           # arcos extra hacia adelante
        i, j = d[n + 2 * k] % n, d[n + 2 * k + 1] % n
        if i + 1 < j:
            arcos.append((orden[i], orden[j]))
    if vuelta > 0:                               # un arco hacia atrás cierra un ciclo
        arcos.append((orden[vuelta], orden[vuelta - 1]))
    return n, arcos


n, arcos = leer_tareas()
```

<!-- solucion -->
```python
from collections import deque

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_tareas():
    """Lee n y las precedencias. Si la primera línea trae una semilla, se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 2:
        return n, [tuple(map(int, input().split())) for _ in range(m)]
    semilla, hueco, vuelta = primera[2], primera[3], primera[4]
    d = generar(n + 2 * m, semilla, 1000000000)
    orden = list(range(n))
    for i in range(n - 1, 0, -1):                # un orden al azar
        j = d[i] % (i + 1)
        orden[i], orden[j] = orden[j], orden[i]
    arcos = [(orden[i], orden[i + 1]) for i in range(n - 1) if i != hueco]
    for k in range(m):                           # arcos extra hacia adelante
        i, j = d[n + 2 * k] % n, d[n + 2 * k + 1] % n
        if i + 1 < j:
            arcos.append((orden[i], orden[j]))
    if vuelta > 0:                               # un arco hacia atrás cierra un ciclo
        arcos.append((orden[vuelta], orden[vuelta - 1]))
    return n, arcos


n, arcos = leer_tareas()

sucesores = [[] for _ in range(n)]
faltan = [0] * n
for u, v in arcos:
    sucesores[u].append(v)
    faltan[v] += 1

disponibles = deque(t for t in range(n) if faltan[t] == 0)
orden = []
duda = None
while disponibles:
    if len(disponibles) > 1 and duda is None:
        duda = (len(orden) + 1, sorted(disponibles))
    t = disponibles.popleft()
    orden.append(t)
    for s in sucesores[t]:
        faltan[s] -= 1
        if faltan[s] == 0:
            disponibles.append(s)

if len(orden) < n:
    print(f"Hay un ciclo: {n - len(orden)} tareas no se pueden ordenar")
elif duda is None:
    if n <= 30:
        print("Orden único:", *orden)
    else:
        print(f"Orden único: empieza en {orden[0]} y termina en {orden[-1]}")
else:
    print(f"Varios órdenes: en el paso {duda[0]} están disponibles", *duda[1])
```

<!-- explicacion -->
Es el algoritmo de Kahn, que en cada paso elige una tarea sin precedencias pendientes. El orden es único exactamente cuando en cada paso hay una sola tarea disponible: si en algún paso hay dos, cualquiera de las dos puede ir primero y se obtienen dos órdenes distintos. Antes del primer paso con dos disponibles no hubo ninguna elección, así que ese paso y sus candidatas no dependen de cómo se procese el resto.

Si Kahn termina sin haber ordenado todas las tareas, las que quedan tienen siempre alguna precedencia pendiente: hay un ciclo, o dependen de uno. Todo cuesta O(n + m).
