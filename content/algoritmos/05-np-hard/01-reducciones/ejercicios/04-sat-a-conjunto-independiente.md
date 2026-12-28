---
title: De 3-SAT a conjunto independiente
difficulty: media
minutes: 25
tags:
  - reducciones
  - SAT
  - conjunto independiente
summary: Construye el grafo de la reducción de 3-SAT a conjunto independiente y traduce una asignación en un conjunto.
hints:
  - 'Numera los nodos como en la lección: el literal j de la cláusula i es el nodo 3i + j. Dos nodos se unen si están en la misma cláusula o si sus literales son contradictorios.'
  - text: Un conflicto es un arco entre literales contradictorios, como 2 y −2. Revisa todos los pares de nodos de cláusulas distintas.
    after: 2
  - text: Para la asignación, el literal k es verdadero si la variable |k| vale 1 y k > 0, o si vale 0 y k < 0.
    after: 3
tests:
  - in: |-
      3 3
      1 -2 3
      -1 2 3
      -3 2 -1
      1 1 0
    out: |
      Nodos: 9
      Arcos: 15
      Conflictos: 0-3 0-8 1-4 1-7 2-6 5-6
      Conjunto independiente: 0 4 6
  - in: |-
      3 3
      1 -2 3
      -1 2 3
      -3 2 -1
      1 0 0
    out: |
      Nodos: 9
      Arcos: 15
      Conflictos: 0-3 0-8 1-4 1-7 2-6 5-6
      La asignación no cumple la cláusula 2
  - in: |-
      6 8
      -4 -3 2
      6 -3 -5
      -2 -1 -4
      -3 -2 6
      -5 -1 4
      6 -3 4
      2 6 1
      -5 -2 4
      1 0 1 1 0 0
    hidden: true
    out: |
      Nodos: 24
      Arcos: 38
      Conflictos: 0-14 0-17 0-23 2-6 2-10 2-22 6-18 7-20 8-14 8-17 8-23 10-18 13-20 18-22
      La asignación no cumple la cláusula 1
  - in: |-
      6 8
      -4 -3 2
      6 -3 -5
      -2 -1 -4
      -3 -2 6
      -5 -1 4
      6 -3 4
      2 6 1
      -5 -2 4
      0 1 0 0 1 1
    hidden: true
    out: |
      Nodos: 24
      Arcos: 38
      Conflictos: 0-14 0-17 0-23 2-6 2-10 2-22 6-18 7-20 8-14 8-17 8-23 10-18 13-20 18-22
      La asignación no cumple la cláusula 8
  - in: |-
      4 2
      1 2 3
      -1 -2 4
      0 0 1 0
    hidden: true
    out: |
      Nodos: 6
      Arcos: 8
      Conflictos: 0-3 1-4
      Conjunto independiente: 2 3
---

La primera línea trae la cantidad de variables y de cláusulas `m` de una fórmula 3-SAT. Después viene una cláusula por línea, con tres literales: `2` es x₂ y `-2` es ¬x₂; en una cláusula no se repiten variables. La última línea trae una asignación: el valor, 0 o 1, de cada variable.

Construye el grafo de la reducción de la lección y muestra cuántos nodos y arcos tiene, y sus **conflictos**: los arcos entre literales contradictorios, como pares `u-v` con u < v, en orden creciente, o `ninguno`. Después traduce la asignación: si cumple la fórmula, muestra el conjunto independiente que toma, en cada cláusula, el primer literal verdadero; si no, muestra la primera que no cumple, contando desde 1, como en `La asignación no cumple la cláusula 3`. Con la entrada:

```
3 3
1 -2 3
-1 2 3
-3 2 -1
1 1 0
```

La salida es:

```output
Nodos: 9
Arcos: 15
Conflictos: 0-3 0-8 1-4 1-7 2-6 5-6
Conjunto independiente: 0 4 6
```

<!-- plantilla -->
```python
n, m = map(int, input().split())
clausulas = [list(map(int, input().split())) for _ in range(m)]
valor = list(map(int, input().split()))
```

<!-- solucion -->
```python
n, m = map(int, input().split())
clausulas = [list(map(int, input().split())) for _ in range(m)]
valor = list(map(int, input().split()))

literal = [k for clausula in clausulas for k in clausula]
total = 3 * m
conflictos = []
for u in range(total):
    for v in range(u + 1, total):
        if u // 3 != v // 3 and literal[u] == -literal[v]:
            conflictos.append((u, v))

print("Nodos:", total)
print("Arcos:", 3 * m + len(conflictos))
print("Conflictos:", " ".join(f"{u}-{v}" for u, v in conflictos) if conflictos else "ninguno")


def verdadero(k):
    return valor[abs(k) - 1] == (1 if k > 0 else 0)


elegidos = []
for i, clausula in enumerate(clausulas):
    j = next((j for j in range(3) if verdadero(clausula[j])), None)
    if j is None:
        print(f"La asignación no cumple la cláusula {i + 1}")
        break
    elegidos.append(3 * i + j)
else:
    print("Conjunto independiente:", *elegidos)
```

<!-- explicacion -->
El grafo tiene 3m nodos, 3m arcos dentro de los triángulos y un arco por cada par de literales contradictorios en cláusulas distintas: construirlo cuesta O(m²), un preproceso polinomial. Si la asignación cumple la fórmula, tomar un literal verdadero por cláusula da m nodos sin arcos entre ellos, porque no hay dos de la misma cláusula ni dos contradictorios.

La traducción también funciona al revés: de un conjunto independiente de tamaño m se lee una asignación que cumple la fórmula. Por eso decidir si existe un conjunto independiente de tamaño k es tan difícil como 3-SAT.

<!-- pasos -->
1. Pon todos los literales en una sola lista, cláusula por cláusula. La posición de cada uno es el número de su nodo.
2. Cada cláusula aporta tres arcos, los de su triángulo.
3. Mira cada par de nodos de cláusulas distintas: hay conflicto si un literal es el opuesto del otro.
4. Un literal positivo es verdadero si su variable vale 1, y uno negativo, si vale 0.
5. En cada cláusula toma el primer literal verdadero y anota su nodo. Si no hay ninguno, esa es la que no se cumple.

<!-- ojo -->
El total de arcos cuenta los triángulos, pero en la línea de conflictos no van.

<!-- pregunta -->
```quiz
question: Las cláusulas son 1 2 3 y -1 2 4. ¿Qué conflictos hay?
options:
  - "0-3"
  - "0-3 1-4"
  - ninguno
answer: 0
explain: Solo x₁ aparece con los dos signos. El 2 está dos veces, pero no se contradice.
```
