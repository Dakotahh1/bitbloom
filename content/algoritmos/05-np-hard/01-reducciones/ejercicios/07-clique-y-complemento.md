---
title: El grupo donde todos se conocen
difficulty: media
minutes: 22
tags:
  - reducciones
  - clique
  - complemento
summary: Encuentra el grupo más grande de personas que se conocen todas entre sí, reduciéndolo a un conjunto independiente.
hints:
  - 'Arma el complemento: dos personas están unidas en él si **no** se conocen. Una clique del grafo original es un conjunto independiente del complemento.'
  - text: Reutiliza la búsqueda del conjunto independiente máximo sobre el complemento, con la misma regla de desempate.
    after: 2
tests:
  - in: |-
      7 11
      0 1
      0 2
      1 2
      1 3
      2 3
      3 4
      4 5
      3 5
      1 4
      2 4
      5 6
    out: |
      Arcos del complemento: 10
      Grupo más grande: 4 personas
      Integrantes: 1 2 3 4
  - in: 4 0
    out: |
      Arcos del complemento: 6
      Grupo más grande: 1 personas
      Integrantes: 0
  - in: |-
      20 120
      10 16
      19 0
      8 4
      6 8
      2 6
      16 1
      19 6
      16 0
      16 11
      14 4
      11 5
      1 11
      12 18
      6 4
      10 13
      14 3
      0 7
      19 4
      4 7
      9 18
      0 8
      11 6
      12 0
      2 3
      7 3
      9 4
      13 15
      15 18
      19 11
      9 3
      6 9
      5 18
      14 15
      17 10
      8 3
      1 6
      7 15
      16 9
      7 8
      4 1
      15 17
      14 7
      14 8
      14 13
      8 9
      12 17
      10 19
      15 0
      13 6
      14 9
      18 16
      9 0
      1 13
      13 2
      10 7
      18 17
      11 18
      15 1
      9 12
      3 18
      17 9
      12 10
      13 8
      14 19
      15 2
      8 15
      5 15
      18 13
      12 5
      1 18
      2 17
      4 5
      6 14
      0 11
      4 0
      15 4
      0 1
      11 12
      8 17
      10 0
      8 11
      19 17
      2 1
      9 19
      10 9
      16 14
      6 12
      3 17
      16 17
      8 2
      5 8
      12 19
      2 0
      6 17
      2 7
      3 13
      2 4
      5 16
      6 5
      19 7
      19 2
      6 15
      12 1
      7 17
      19 8
      6 10
      6 18
      5 7
      5 9
      5 17
      10 14
      13 11
      1 5
      11 17
      1 8
      8 18
      17 14
      6 16
      0 17
      18 14
    hidden: true
    out: |
      Arcos del complemento: 70
      Grupo más grande: 6 personas
      Integrantes: 0 1 2 4 8 15
  - in: |-
      18 100
      2 5
      11 17
      11 9
      4 10
      7 12
      4 0
      7 14
      0 14
      2 9
      2 16
      10 0
      13 8
      8 11
      11 7
      11 15
      15 5
      9 13
      14 6
      10 13
      1 12
      2 4
      9 1
      14 15
      1 17
      15 17
      3 15
      17 2
      8 14
      10 15
      1 2
      6 16
      8 4
      3 13
      0 1
      15 6
      3 10
      11 6
      0 16
      15 4
      12 3
      10 9
      8 0
      13 12
      0 11
      2 6
      16 13
      11 14
      6 10
      1 3
      1 10
      17 10
      1 16
      6 3
      6 8
      12 2
      7 4
      0 3
      0 17
      10 2
      17 4
      14 2
      3 17
      13 17
      16 9
      11 4
      5 13
      8 16
      15 8
      4 9
      16 17
      15 7
      14 12
      1 13
      10 16
      1 7
      4 16
      16 12
      3 14
      4 5
      8 17
      3 8
      5 12
      16 3
      12 15
      4 6
      5 17
      15 16
      5 0
      13 7
      9 5
      6 0
      6 9
      9 17
      1 15
      7 16
      1 11
      12 6
      1 4
      12 17
      3 4
    hidden: true
    out: |
      Arcos del complemento: 53
      Grupo más grande: 7 personas
      Integrantes: 0 1 3 4 10 16 17
  - in: |-
      10 15
      0 1
      1 2
      2 3
      3 4
      4 0
      0 5
      1 6
      2 7
      3 8
      4 9
      5 7
      7 9
      9 6
      6 8
      8 5
    hidden: true
    out: |
      Arcos del complemento: 30
      Grupo más grande: 2 personas
      Integrantes: 0 1
---

En una red de `n` personas, cada arco une a dos que se conocen. Encuentra el grupo más grande en que todas se conocen entre sí, una **clique**, reduciendo el problema al del ejercicio anterior: arma el complemento del grafo y busca en él el conjunto independiente máximo.

Muestra cuántos arcos tiene el complemento, el tamaño del grupo y sus integrantes en orden creciente, con la misma regla de desempate que en el ejercicio anterior. Con la entrada:

```
7 11
0 1
0 2
1 2
1 3
2 3
3 4
4 5
3 5
1 4
2 4
5 6
```

La salida es:

```output
Arcos del complemento: 10
Grupo más grande: 4 personas
Integrantes: 1 2 3 4
```

Hay hasta 20 personas.

<!-- plantilla -->
```python
n, m = map(int, input().split())
conoce = [set() for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
conoce = [set() for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    conoce[u].add(v)
    conoce[v].add(u)

complemento = [{v for v in range(n) if v != u and v not in conoce[u]} for u in range(n)]
print("Arcos del complemento:", sum(len(c) for c in complemento) // 2)

mejor = []


def buscar(candidatos, elegidos):
    global mejor
    if len(elegidos) + len(candidatos) <= len(mejor):
        return
    if not candidatos:
        mejor = elegidos
        return
    v = candidatos[0]
    buscar([u for u in candidatos[1:] if u not in complemento[v]], elegidos + [v])
    buscar(candidatos[1:], elegidos)


buscar(list(range(n)), [])
print("Grupo más grande:", len(mejor), "personas")
print("Integrantes:", *mejor)
```

<!-- explicacion -->
Un grupo es una clique en el grafo de quienes se conocen si y solo si nadie del grupo está unido con otro en el complemento, es decir, si es independiente en el complemento. Armar el complemento cuesta O(n²), y después se usa sin cambios el algoritmo del conjunto independiente.

La reducción funciona en ambas direcciones, así que los dos problemas son exactamente igual de difíciles. Fíjate en que el grafo del ejemplo tiene muchos arcos y su complemento pocos: la búsqueda poda mejor cuando cada elección descarta muchos candidatos.

<!-- pasos -->
1. Arma el complemento: une cada par de personas que no se conoce.
2. Cuenta sus arcos. Cada uno aparece en dos personas.
3. Un grupo donde todos se conocen no tiene ningún arco en el complemento.
4. Usa la búsqueda del ejercicio anterior, sin cambiarla, sobre el complemento.

<!-- ojo -->
En el complemento, nadie queda unido consigo mismo.

<!-- pregunta -->
```quiz
question: Son 5 personas y hay 7 arcos. ¿Cuántos arcos tiene el complemento?
options:
  - "3"
  - "5"
  - "18"
answer: 0
explain: Con 5 personas hay 10 pares, y 7 ya se conocen.
```
