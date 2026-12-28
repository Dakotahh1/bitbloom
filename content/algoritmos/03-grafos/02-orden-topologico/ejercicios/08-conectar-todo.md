---
title: Conectar toda la ciudad
difficulty: dificil
minutes: 35
tags:
  - grafos
  - componentes fuertemente conexas
  - grafo reducido
summary: Calcula cuántas calles de un sentido hay que agregar, como mínimo, para poder ir de cualquier esquina a cualquier otra.
hints:
  - 'Calcula las componentes fuertemente conexas y piensa en el grafo reducido: una componente sin arcos de entrada es una **fuente**, y una sin arcos de salida, un **sumidero**.'
  - text: A una fuente no se puede llegar desde afuera, así que necesita al menos una calle nueva que entre; un sumidero necesita una que salga. Una sola calle nueva puede atender a lo más a una fuente y a un sumidero.
    after: 2
  - text: 'La respuesta es 0 si ya hay una sola componente, y si no, el máximo entre fuentes y sumideros. Los grafos grandes tienen hasta 100 000 esquinas: los dos DFS deben ser iterativos.'
    after: 3
tests:
  - in: |-
      9 11
      0 1
      1 2
      2 0
      2 3
      3 4
      4 5
      5 3
      6 5
      6 7
      7 6
      7 8
    out: |
      Componentes: 4
      Fuentes: 2
      Sumideros: 2
      Calles nuevas: 2
  - in: 4 0
    out: |
      Componentes: 4
      Fuentes: 4
      Sumideros: 4
      Calles nuevas: 4
  - in: 60000 90000 7
    hidden: true
    out: |
      Componentes: 39240
      Fuentes: 13486
      Sumideros: 13257
      Calles nuevas: 13486
  - in: 100000 60000 3
    hidden: true
    out: |
      Componentes: 99998
      Fuentes: 54887
      Sumideros: 54833
      Calles nuevas: 54887
  - in: |-
      5 5
      0 1
      1 2
      2 3
      3 4
      4 0
    hidden: true
    out: |
      Componentes: 1
      Fuentes: 1
      Sumideros: 1
      Calles nuevas: 0
  - in: 12 18 5
    hidden: true
    out: |
      Componentes: 7
      Fuentes: 2
      Sumideros: 1
      Calles nuevas: 2
---

Una ciudad tiene calles de un solo sentido y quiere agregar las mínimas calles nuevas, también de un sentido, para que se pueda ir de cualquier esquina a cualquier otra. La plantilla lee el grafo con `leer_arcos()`: los grafos grandes traen `n m semilla` y sus arcos se generan al azar, con posibles calles repetidas o que salen y llegan a la misma esquina.

Muestra cuántas componentes fuertemente conexas tiene la ciudad, cuántas de ellas son **fuentes** (en el grafo reducido no les llega ningún arco) y cuántas son **sumideros** (no sale ninguno), y la cantidad mínima de calles nuevas. Una componente aislada es a la vez fuente y sumidero. Con la entrada:

```
9 11
0 1
1 2
2 0
2 3
3 4
4 5
5 3
6 5
6 7
7 6
7 8
```

La salida es:

```output
Componentes: 4
Fuentes: 2
Sumideros: 2
Calles nuevas: 2
```

Las pruebas grandes tienen hasta 100 000 esquinas.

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

suc = [[] for _ in range(n)]
pred = [[] for _ in range(n)]
for u, v in arcos:
    suc[u].append(v)
    pred[v].append(u)

visto, post = [False] * n, []
for s in range(n):
    if visto[s]:
        continue
    visto[s] = True
    pila = [(s, iter(suc[s]))]
    while pila:
        u, vecinos = pila[-1]
        for v in vecinos:
            if not visto[v]:
                visto[v] = True
                pila.append((v, iter(suc[v])))
                break
        else:
            pila.pop()
            post.append(u)

comp = [-1] * n
total = 0
for s in reversed(post):
    if comp[s] != -1:
        continue
    comp[s] = total
    pila = [s]
    while pila:
        u = pila.pop()
        for v in pred[u]:
            if comp[v] == -1:
                comp[v] = total
                pila.append(v)
    total += 1

entra = [False] * total
sale = [False] * total
for u, v in arcos:
    if comp[u] != comp[v]:
        sale[comp[u]] = True
        entra[comp[v]] = True
fuentes = entra.count(False)
sumideros = sale.count(False)

print("Componentes:", total)
print("Fuentes:", fuentes)
print("Sumideros:", sumideros)
print("Calles nuevas:", 0 if total == 1 else max(fuentes, sumideros))
```

<!-- explicacion -->
Todo se decide en el grafo reducido, que es un DAG. Si tiene más de una componente, cada fuente necesita una calle nueva que entre en ella y cada sumidero una que salga, y una calle nueva entra en un solo lugar y sale de uno solo: hacen falta al menos max(fuentes, sumideros). Se puede demostrar que esa cantidad siempre alcanza, uniendo los sumideros con las fuentes en una cadena circular elegida con cuidado; es un resultado clásico de Eswaran y Tarjan.

Lo caro es calcular las componentes: dos DFS iterativos, O(n + m). Con 100 000 esquinas, un DFS recursivo superaría el límite de recursión, y probar a agregar calles una por una no terminaría nunca.

<!-- pasos -->
1. Encuentra las componentes fuertemente conexas. Con tantas esquinas, los dos recorridos necesitan una pila propia.
2. Por cada calle que une dos componentes, la de salida deja de ser sumidero y la de llegada deja de ser fuente.
3. Cuenta las fuentes y los sumideros que quedan.
4. Una calle nueva puede arreglar a la vez un sumidero y una fuente. Piensa cuántas hacen falta para que no quede ninguno.

<!-- ojo -->
Revisa qué responde tu programa cuando ya se puede ir de cualquier esquina a cualquier otra.

<!-- pregunta -->
```quiz
question: Hay 3 esquinas, con una calle de 0 a 1 y otra de 0 a 2. ¿Cuántas calles nuevas hacen falta?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Del 1 y del 2 no sale ninguna calle, así que de cada uno tiene que salir al menos una.
```
