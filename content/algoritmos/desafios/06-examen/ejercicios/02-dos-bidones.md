---
title: Los dos bidones
difficulty: media
minutes: 25
tags:
  - grafos
  - BFS
  - grafos implícitos
summary: Encuentra la menor cantidad de pasos para medir c litros con dos bidones recorriendo en anchura sus estados.
tests:
  - in: 7 11 6
    out: |
      Pasos: 10
      (0, 0) (7, 0) (0, 7) (7, 7) (3, 11) (3, 0) (0, 3) (7, 3) (0, 10) (7, 10) (6, 11)
  - in: 6 9 4
    out: |
      Imposible: se alcanzan 10 estados
  - in: 29989 30011 15000
    hidden: true
    out: |
      Pasos: 29998
      Último estado: (15000, 30011)
  - in: 24000 30000 18000
    hidden: true
    out: |
      Pasos: 4
      (0, 0) (24000, 0) (0, 24000) (24000, 24000) (18000, 30000)
  - in: 24000 30000 9001
    hidden: true
    out: |
      Imposible: se alcanzan 18 estados
  - in: 5 8 0
    hidden: true
    out: |
      Pasos: 0
      (0, 0)
  - in: 4 9 12
    hidden: true
    out: |
      Imposible: se alcanzan 26 estados
  - in: 1 13 7
    hidden: true
    out: |
      Pasos: 12
      (0, 0) (0, 13) (1, 12) (0, 12) (1, 11) (0, 11) (1, 10) (0, 10) (1, 9) (0, 9) (1, 8) (0, 8) (1, 7)
---

Hay dos bidones sin marcas, de `A` y `B` litros, y una llave de agua. En cada paso se puede llenar un bidón, vaciarlo, o vaciar uno en el otro hasta que el primero quede vacío o el segundo, lleno. Se busca la menor cantidad de pasos para que alguno de los bidones tenga exactamente `c` litros, empezando con ambos vacíos.

Cada estado (a, b), con los litros de cada bidón, es un nodo de un **grafo implícito**, y cada operación es un arco: no hace falta construir el grafo, basta generar los vecinos de cada estado cuando se visita. Recorre los estados en anchura desde (0, 0), probando las operaciones en este orden: llenar A, llenar B, vaciar A, vaciar B, pasar de A a B y pasar de B a A, y detente en el primer estado con `c` litros en algún bidón.

La entrada trae `A`, `B` y `c`. Muestra la cantidad de pasos y, si son a lo más 20, los estados de la secuencia que encontró el recorrido; si son más, solo el último, como en `Último estado: (5, 12)`. Si no se puede, muestra cuántos estados se alcanzan. Con la entrada:

```
7 11 6
```

La salida es:

```output
Pasos: 10
(0, 0) (7, 0) (0, 7) (7, 7) (3, 11) (3, 0) (0, 3) (7, 3) (0, 10) (7, 10) (6, 11)
```

Con la entrada `6 9 4`, la salida es:

```output
Imposible: se alcanzan 10 estados
```

En las pruebas grandes los bidones tienen hasta 30 000 litros.

<!-- plantilla -->
```python
from collections import deque

A, B, c = map(int, input().split())
```

<!-- solucion -->
```python
from collections import deque

A, B, c = map(int, input().split())
padre = {(0, 0): None}
cola = deque([(0, 0)])
final = None
while cola:
    a, b = cola.popleft()
    if a == c or b == c:
        final = (a, b)
        break
    de_a, de_b = min(a, B - b), min(b, A - a)          # lo que se puede pasar en cada sentido
    for nuevo in ((A, b), (a, B), (0, b), (a, 0), (a - de_a, b + de_a), (a + de_b, b - de_b)):
        if nuevo not in padre:
            padre[nuevo] = (a, b)
            cola.append(nuevo)

if final is None:
    print(f"Imposible: se alcanzan {len(padre)} estados")
else:
    camino = []
    estado = final
    while estado is not None:
        camino.append(estado)
        estado = padre[estado]
    camino.reverse()
    print("Pasos:", len(camino) - 1)
    if len(camino) <= 21:
        print(*[f"({a}, {b})" for a, b in camino])
    else:
        print(f"Último estado: ({final[0]}, {final[1]})")
```

<!-- explicacion -->
El recorrido en anchura visita los estados en orden de distancia desde (0, 0), así que el primero con `c` litros que sale de la cola está a la menor cantidad de pasos posible. El diccionario `padre` marca los estados visitados y guarda desde dónde se llegó a cada uno, para reconstruir la secuencia hacia atrás.

Aunque hay (A + 1)(B + 1) estados posibles, después de cada operación algún bidón queda vacío o lleno, así que se alcanzan a lo más unos 2(A + B): el recorrido es rápido aun con bidones de 30 000 litros. Además, solo se pueden medir múltiplos del máximo común divisor de A y B que no superen al bidón más grande: con 6 y 9 litros solo se miden múltiplos de 3, y por eso 4 litros es imposible.
