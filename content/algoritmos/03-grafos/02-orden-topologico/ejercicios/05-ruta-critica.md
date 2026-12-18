---
title: La ruta crítica de un proyecto
difficulty: media
minutes: 25
tags:
  - grafos
  - orden topológico
  - planificación
summary: Calcula cuándo puede empezar cada tarea de un proyecto, su holgura y cuáles no pueden atrasarse.
hints:
  - Calcula un orden topológico. Recorriéndolo hacia adelante, el inicio más temprano de una tarea es el mayor fin entre sus predecesoras.
  - text: 'Recorre el orden hacia atrás: el fin más tardío de una tarea es el menor inicio tardío entre sus sucesoras, o la duración total si no tiene sucesoras.'
    after: 2
  - text: Holgura = inicio tardío − inicio temprano. Las tareas críticas son las de holgura 0.
    after: 3
tests:
  - in: |-
      7 8
      3 2 4 2 5 1 3
      0 2
      1 2
      0 3
      2 4
      3 4
      3 5
      4 6
      5 6
    out: |
      Tarea 0: inicio 0, fin 3, holgura 0
      Tarea 1: inicio 0, fin 2, holgura 1
      Tarea 2: inicio 3, fin 7, holgura 0
      Tarea 3: inicio 3, fin 5, holgura 2
      Tarea 4: inicio 7, fin 12, holgura 0
      Tarea 5: inicio 5, fin 6, holgura 6
      Tarea 6: inicio 12, fin 15, holgura 0
      Duración total: 15
      Tareas críticas: 0 2 4 6
  - in: |-
      3 0
      4 4 4
    out: |
      Tarea 0: inicio 0, fin 4, holgura 0
      Tarea 1: inicio 0, fin 4, holgura 0
      Tarea 2: inicio 0, fin 4, holgura 0
      Duración total: 4
      Tareas críticas: 0 1 2
  - in: |-
      10 12
      3 1 4 2 3 7 2 5 2 6
      0 7
      6 5
      1 4
      2 7
      7 9
      5 1
      8 0
      5 3
      0 6
      9 1
      6 9
      8 2
    hidden: true
    out: |
      Tarea 0: inicio 2, fin 5, holgura 1
      Tarea 1: inicio 17, fin 18, holgura 0
      Tarea 2: inicio 2, fin 6, holgura 0
      Tarea 3: inicio 14, fin 16, holgura 5
      Tarea 4: inicio 18, fin 21, holgura 0
      Tarea 5: inicio 7, fin 14, holgura 3
      Tarea 6: inicio 5, fin 7, holgura 3
      Tarea 7: inicio 6, fin 11, holgura 0
      Tarea 8: inicio 0, fin 2, holgura 0
      Tarea 9: inicio 11, fin 17, holgura 0
      Duración total: 21
      Tareas críticas: 8 2 7 9 1 4
  - in: |-
      1 0
      5
    hidden: true
    out: |
      Tarea 0: inicio 0, fin 5, holgura 0
      Duración total: 5
      Tareas críticas: 0
  - in: |-
      4 4
      2 3 2 3
      0 1
      0 2
      1 3
      2 3
    hidden: true
    out: |
      Tarea 0: inicio 0, fin 2, holgura 0
      Tarea 1: inicio 2, fin 5, holgura 0
      Tarea 2: inicio 2, fin 4, holgura 1
      Tarea 3: inicio 5, fin 8, holgura 0
      Duración total: 8
      Tareas críticas: 0 1 3
---

Un proyecto tiene `n` tareas con su duración en días, y cada arco `u v` dice que la tarea `v` no puede empezar hasta que termine `u`. Las tareas sin dependencias pendientes pueden hacerse en paralelo. La entrada trae `n` y `m`, una línea con las duraciones y los `m` arcos; las dependencias no forman ciclos.

Para cada tarea muestra su **inicio** más temprano, su **fin** más temprano y su **holgura**: cuántos días puede atrasarse su inicio sin atrasar el proyecto. Después muestra la duración total y las **tareas críticas**, las de holgura 0, ordenadas por inicio y, si empatan, por número. Con la entrada:

```
7 8
3 2 4 2 5 1 3
0 2
1 2
0 3
2 4
3 4
3 5
4 6
5 6
```

La salida es:

```output
Tarea 0: inicio 0, fin 3, holgura 0
Tarea 1: inicio 0, fin 2, holgura 1
Tarea 2: inicio 3, fin 7, holgura 0
Tarea 3: inicio 3, fin 5, holgura 2
Tarea 4: inicio 7, fin 12, holgura 0
Tarea 5: inicio 5, fin 6, holgura 6
Tarea 6: inicio 12, fin 15, holgura 0
Duración total: 15
Tareas críticas: 0 2 4 6
```

<!-- plantilla -->
```python
from collections import deque

n, m = map(int, input().split())
duracion = list(map(int, input().split()))
sucesores = [[] for _ in range(n)]
predecesores = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
from collections import deque

n, m = map(int, input().split())
duracion = list(map(int, input().split()))
sucesores = [[] for _ in range(n)]
predecesores = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    sucesores[u].append(v)
    predecesores[v].append(u)

entrada = [len(p) for p in predecesores]
cola = deque(u for u in range(n) if entrada[u] == 0)
orden = []
while cola:
    u = cola.popleft()
    orden.append(u)
    for v in sucesores[u]:
        entrada[v] -= 1
        if entrada[v] == 0:
            cola.append(v)

inicio = [0] * n
for v in orden:
    inicio[v] = max((inicio[u] + duracion[u] for u in predecesores[v]), default=0)
total = max(inicio[u] + duracion[u] for u in range(n))

tardio = [0] * n
for u in reversed(orden):
    fin_tardio = min((tardio[v] for v in sucesores[u]), default=total)
    tardio[u] = fin_tardio - duracion[u]

for u in range(n):
    print(f"Tarea {u}: inicio {inicio[u]}, fin {inicio[u] + duracion[u]}, holgura {tardio[u] - inicio[u]}")
print("Duración total:", total)
criticas = sorted((inicio[u], u) for u in range(n) if tardio[u] == inicio[u])
print("Tareas críticas:", *[u for _, u in criticas])
```

<!-- explicacion -->
Es el método de la ruta crítica, que se usa para planificar obras y proyectos. La pasada hacia adelante calcula el inicio más temprano de cada tarea, que es un camino más largo en un DAG con pesos en los nodos; la pasada hacia atrás calcula el inicio más tardío que no atrasa el final. Las dos siguen un orden topológico y cuestan O(n + m).

Las tareas de holgura 0 forman uno o más caminos que van del comienzo al final del proyecto. Atrasar cualquiera de ellas atrasa todo el proyecto, y adelantar una tarea con holgura no lo acorta en nada.
