---
title: Una malla de ramos
difficulty: facil
minutes: 15
tags:
  - grafos
  - orden topológico
  - Kahn
summary: Ordena los ramos de una carrera respetando sus prerrequisitos, o detecta que es imposible.
hints:
  - Usa un diccionario para el grado de entrada de cada ramo y otro para sus sucesores. Un ramo con grado de entrada 0 ya se puede tomar.
  - text: 'Guarda los ramos disponibles en un montículo de `heapq`: `heappop` entrega siempre el primero en orden alfabético.'
    after: 2
tests:
  - in: |-
      9 8
      algebra algoritmos calculo discretas ecuaciones estadistica estructuras fisica programacion
      calculo ecuaciones
      algebra ecuaciones
      calculo fisica
      calculo estadistica
      programacion estructuras
      estructuras algoritmos
      discretas algoritmos
      algebra discretas
    out: |
      Orden: algebra calculo discretas ecuaciones estadistica fisica programacion estructuras algoritmos
  - in: |-
      4 4
      a b c d
      a b
      b c
      c b
      c d
    out: |
      Sin orden posible
      Quedan: b c d
  - in: |-
      12 13
      quimica biologia anatomia bioquimica histologia fisiologia genetica microbiologia inmunologia farmacologia patologia embriologia
      quimica bioquimica
      biologia bioquimica
      biologia histologia
      anatomia fisiologia
      bioquimica fisiologia
      biologia genetica
      bioquimica microbiologia
      microbiologia inmunologia
      fisiologia farmacologia
      histologia patologia
      inmunologia patologia
      histologia embriologia
      genetica embriologia
    hidden: true
    out: |
      Orden: anatomia biologia genetica histologia embriologia quimica bioquimica fisiologia farmacologia microbiologia inmunologia patologia
  - in: |-
      12 14
      quimica biologia anatomia bioquimica histologia fisiologia genetica microbiologia inmunologia farmacologia patologia embriologia
      quimica bioquimica
      biologia bioquimica
      biologia histologia
      anatomia fisiologia
      bioquimica fisiologia
      biologia genetica
      bioquimica microbiologia
      microbiologia inmunologia
      fisiologia farmacologia
      histologia patologia
      inmunologia patologia
      histologia embriologia
      genetica embriologia
      patologia biologia
    hidden: true
    out: |
      Sin orden posible
      Quedan: biologia bioquimica embriologia farmacologia fisiologia genetica histologia inmunologia microbiologia patologia
  - in: |-
      3 0
      redes sistemas compiladores
    hidden: true
    out: |
      Orden: compiladores redes sistemas
---

La primera línea trae la cantidad de ramos `n` y de prerrequisitos `m`; la segunda, los nombres de los `n` ramos. Cada una de las `m` líneas siguientes trae dos nombres, `a b`, y dice que `a` debe aprobarse antes de tomar `b`.

Muestra un orden para tomar todos los ramos, uno a la vez, respetando los prerrequisitos. Cuando haya varios ramos disponibles, toma primero el que va antes en orden alfabético. Si no existe ningún orden, muestra `Sin orden posible` y, en la línea siguiente, los ramos que nunca se pueden tomar, en orden alfabético, como en `Quedan: calculo fisica`. Con la entrada:

```
9 8
algebra algoritmos calculo discretas ecuaciones estadistica estructuras fisica programacion
calculo ecuaciones
algebra ecuaciones
calculo fisica
calculo estadistica
programacion estructuras
estructuras algoritmos
discretas algoritmos
algebra discretas
```

La salida es:

```output
Orden: algebra calculo discretas ecuaciones estadistica fisica programacion estructuras algoritmos
```

<!-- plantilla -->
```python
import heapq

n, m = map(int, input().split())
ramos = input().split()
for _ in range(m):
    a, b = input().split()
```

<!-- solucion -->
```python
import heapq

n, m = map(int, input().split())
ramos = input().split()
sucesores = {r: [] for r in ramos}
entrada = {r: 0 for r in ramos}
for _ in range(m):
    a, b = input().split()
    sucesores[a].append(b)
    entrada[b] += 1

disponibles = [r for r in ramos if entrada[r] == 0]
heapq.heapify(disponibles)
orden = []
while disponibles:
    r = heapq.heappop(disponibles)
    orden.append(r)
    for s in sucesores[r]:
        entrada[s] -= 1
        if entrada[s] == 0:
            heapq.heappush(disponibles, s)

if len(orden) == n:
    print("Orden:", *orden)
else:
    tomados = set(orden)
    print("Sin orden posible")
    print("Quedan:", *sorted(r for r in ramos if r not in tomados))
```

<!-- explicacion -->
Es el algoritmo de Kahn con un montículo en vez de una cola: un ramo queda disponible cuando ya se tomaron todos sus prerrequisitos, y entre los disponibles se elige el primero alfabéticamente. Cuesta O(n log n + m).

En la segunda prueba, b y c se exigen mutuamente y ninguno llega a estar disponible. El ramo d no es parte del ciclo, pero depende de c, así que también queda fuera: los ramos que faltan son los del ciclo y todos los que dependen de ellos.

<!-- pasos -->
1. Cuenta cuántos prerrequisitos le faltan a cada ramo, y guarda a cuáles abre cada uno.
2. Los que no necesitan ninguno están disponibles desde el principio.
3. Toma siempre el disponible que va primero en orden alfabético. Un montículo lo entrega rápido.
4. Al tomar un ramo, descuenta uno a cada ramo que abre. Si ya no le falta ninguno, queda disponible.
5. Si al final quedaron ramos sin tomar, no hay orden. Muéstralos ordenados.

<!-- ojo -->
Los ramos que nunca se pueden tomar no son solo los que forman el ciclo.
