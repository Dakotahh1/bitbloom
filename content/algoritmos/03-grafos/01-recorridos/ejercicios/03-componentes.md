---
title: Componentes conexas
difficulty: facil
minutes: 15
tags:
  - grafos
  - componentes conexas
  - DFS
summary: Cuenta las componentes conexas de un grafo que puede tener cientos de miles de nodos.
hints:
  - Recorre los nodos en orden; cada vez que encuentres uno sin visitar, empieza un recorrido desde él. Todo lo que ese recorrido visita es una componente.
  - text: 'La componente más grande del grafo generado tiene decenas de miles de nodos: un DFS recursivo superaría el límite de recursión. Usa una pila o una cola propia.'
    after: 2
tests:
  - in: |-
      10 7
      0 1
      1 4
      4 0
      2 7
      4 8
      3 5
      5 6
    out: |
      Componente 1: 0 1 4 8
      Componente 2: 2 7
      Componente 3: 3 5 6
      Componente 4: 9
      Componentes: 4
      Mayor componente: 4 nodos, la del nodo 0
      Componentes de un nodo: 1
  - in: 5 0
    out: |
      Componente 1: 0
      Componente 2: 1
      Componente 3: 2
      Componente 4: 3
      Componente 5: 4
      Componentes: 5
      Mayor componente: 1 nodos, la del nodo 0
      Componentes de un nodo: 5
  - in: 100000 150000 7
    hidden: true
    out: |
      Componentes: 5474
      Mayor componente: 94016 nodos, la del nodo 0
      Componentes de un nodo: 5049
  - in: 200000 60000 3
    hidden: true
    out: |
      Componentes: 140001
      Mayor componente: 31 nodos, la del nodo 1842
      Componentes de un nodo: 109906
  - in: 15 9 5
    hidden: true
    out: |
      Componente 1: 0 5 9
      Componente 2: 1
      Componente 3: 2 3 4 7 8 10 11 14
      Componente 4: 6
      Componente 5: 12
      Componente 6: 13
      Componentes: 6
      Mayor componente: 8 nodos, la del nodo 2
      Componentes de un nodo: 4
  - in: |-
      6 5
      0 5
      5 1
      1 4
      4 2
      2 3
    hidden: true
    out: |
      Componente 1: 0 1 2 3 4 5
      Componentes: 1
      Mayor componente: 6 nodos, la del nodo 0
      Componentes de un nodo: 0
---

La plantilla lee el grafo no dirigido con `leer_arcos()`. Los grafos pequeños llegan como siempre, con `n m` y los arcos; los grandes traen `n m semilla` en la primera línea, y sus arcos se generan al azar: pueden traer arcos repetidos o de un nodo a sí mismo, que no cambian las componentes.

Si `n` es 20 o menos, muestra cada componente con sus nodos en orden creciente, ordenadas por su menor nodo. En todos los casos, muestra después:

- cuántas componentes hay;
- el tamaño de la componente más grande y su menor nodo (si empatan, la que tiene el menor nodo más chico);
- cuántas componentes tienen un solo nodo.

Con la entrada:

```
10 7
0 1
1 4
4 0
2 7
4 8
3 5
5 6
```

La salida es:

```output
Componente 1: 0 1 4 8
Componente 2: 2 7
Componente 3: 3 5 6
Componente 4: 9
Componentes: 4
Mayor componente: 4 nodos, la del nodo 0
Componentes de un nodo: 1
```

Las pruebas grandes tienen hasta 200 000 nodos.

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


def leer_arcos():
    """Lee n, m y los arcos. Si la primera línea trae una semilla, los arcos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        datos = generar(2 * m, primera[2], n)
        return n, [(datos[2 * i], datos[2 * i + 1]) for i in range(m)]
    return n, [tuple(map(int, input().split())) for _ in range(m)]


n, arcos = leer_arcos()

ady = [[] for _ in range(n)]
for u, v in arcos:
    pass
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


def leer_arcos():
    """Lee n, m y los arcos. Si la primera línea trae una semilla, los arcos se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        datos = generar(2 * m, primera[2], n)
        return n, [(datos[2 * i], datos[2 * i + 1]) for i in range(m)]
    return n, [tuple(map(int, input().split())) for _ in range(m)]


n, arcos = leer_arcos()

ady = [[] for _ in range(n)]
for u, v in arcos:
    ady[u].append(v)
    ady[v].append(u)

visitado = [False] * n
grupos = []
for s in range(n):
    if visitado[s]:
        continue
    visitado[s] = True
    pila, grupo = [s], []
    while pila:
        u = pila.pop()
        grupo.append(u)
        for v in ady[u]:
            if not visitado[v]:
                visitado[v] = True
                pila.append(v)
    grupos.append(grupo)

if n <= 20:
    for i, grupo in enumerate(grupos, 1):
        print(f"Componente {i}:", *sorted(grupo))

mayor = max(grupos, key=len)          # la primera que alcanza el máximo
print("Componentes:", len(grupos))
print(f"Mayor componente: {len(mayor)} nodos, la del nodo {min(mayor)}")
print("Componentes de un nodo:", sum(1 for grupo in grupos if len(grupo) == 1))
```

<!-- explicacion -->
Como los recorridos empiezan desde los nodos en orden creciente, cada componente aparece en el orden de su menor nodo, y ese nodo es justamente el que inicia su recorrido. `max` devuelve la primera componente que alcanza el tamaño máximo, que es la del menor nodo más chico.

Aunque se hacen muchos recorridos, cada nodo entra a la pila una sola vez y cada lista se revisa una vez: todo cuesta O(n + m). En el grafo generado con 150 000 arcos sobre 100 000 nodos aparece una componente gigante con más del 90 % de los nodos, y por eso la recursión no sirve.

<!-- pasos -->
1. Parte con todos los nodos sin visitar.
2. Recórrelos en orden. Cada uno que siga sin visitar empieza una componente nueva.
3. Desde él, visita con una pila a todos los que se alcanzan, y guárdalos en su grupo.
4. Si el grafo es chico, muestra cada grupo ordenado.
5. Cuenta los grupos, busca el más grande y cuenta los que tienen un solo nodo.

<!-- ojo -->
Si dos componentes empatan en tamaño, sirve la que encontraste primero.

<!-- pregunta -->
```quiz
question: Hay 6 nodos y los arcos 0-1, 2-3 y 1-2. ¿Cuántas componentes hay?
options:
  - "1"
  - "2"
  - "3"
answer: 2
explain: Del 0 al 3 quedan juntos. El 4 y el 5 están solos, y cada uno es una componente.
```
