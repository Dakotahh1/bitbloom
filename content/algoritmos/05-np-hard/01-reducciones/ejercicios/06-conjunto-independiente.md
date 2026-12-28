---
title: El conjunto independiente máximo
difficulty: media
minutes: 25
tags:
  - NP
  - conjunto independiente
  - búsqueda exhaustiva
summary: Encuentra el mayor conjunto de nodos sin arcos entre ellos, descartando pronto las ramas que no pueden mejorar.
hints:
  - 'Decide los nodos en orden. Para el nodo v, hay dos ramas: llevarlo, y entonces sus vecinos quedan descartados, o no llevarlo.'
  - text: 'Si lo elegido más todos los candidatos que quedan no supera al mejor conjunto encontrado, esa rama no puede mejorar: abandónala.'
    after: 2
  - text: 'Explora primero la rama que lleva el nodo y reemplaza al mejor solo si encuentras uno estrictamente más grande: así el primero de tamaño máximo es el menor en orden.'
    after: 3
tests:
  - in: |-
      8 9
      0 1
      0 2
      1 3
      2 3
      3 4
      4 5
      5 6
      4 6
      6 7
    out: |
      Tamaño máximo: 4
      Conjunto: 0 3 5 7
  - in: |-
      4 4
      0 1
      1 2
      2 3
      3 0
    out: |
      Tamaño máximo: 2
      Conjunto: 0 2
  - in: |-
      22 60
      15 5
      17 6
      10 9
      10 0
      15 11
      11 2
      12 14
      10 5
      10 20
      0 16
      2 20
      0 13
      12 9
      14 10
      19 11
      5 19
      8 13
      13 7
      4 5
      1 17
      0 17
      12 2
      9 0
      13 5
      3 14
      12 6
      3 19
      10 1
      15 8
      13 12
      6 4
      15 3
      21 9
      20 15
      20 13
      0 11
      6 11
      5 16
      2 3
      6 5
      0 12
      7 20
      6 8
      18 14
      13 10
      15 2
      8 7
      5 3
      5 12
      14 4
      10 4
      18 8
      2 19
      20 4
      4 11
      3 4
      2 13
      14 20
      21 18
      12 16
    hidden: true
    out: |
      Tamaño máximo: 8
      Conjunto: 0 1 6 7 14 15 19 21
  - in: |-
      20 30
      18 5
      2 7
      14 9
      11 5
      16 5
      5 0
      8 5
      3 0
      16 0
      10 18
      5 6
      2 10
      17 14
      18 0
      19 12
      9 10
      11 14
      0 9
      9 19
      13 7
      19 8
      19 0
      18 6
      0 4
      7 4
      3 11
      14 15
      9 6
      11 18
      5 10
    hidden: true
    out: |
      Tamaño máximo: 12
      Conjunto: 1 2 3 4 8 9 12 13 15 16 17 18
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
      Tamaño máximo: 4
      Conjunto: 0 2 8 9
  - in: 5 0
    hidden: true
    out: |
      Tamaño máximo: 5
      Conjunto: 0 1 2 3 4
---

Un **conjunto independiente** es un conjunto de nodos sin arcos entre ellos. Encuentra el más grande de un grafo no dirigido con hasta 22 nodos.

Muestra su tamaño y sus nodos en orden creciente. Si hay varios del tamaño máximo, muestra el menor comparando las listas ordenadas como palabras: el que tiene el primer nodo más chico y, si empatan, el segundo, y así. Con la entrada:

```
8 9
0 1
0 2
1 3
2 3
3 4
4 5
5 6
4 6
6 7
```

La salida es:

```output
Tamaño máximo: 4
Conjunto: 0 3 5 7
```

Con 22 nodos hay más de cuatro millones de subconjuntos: revisarlos todos es demasiado lento, pero muchas ramas se pueden descartar sin explorarlas.

<!-- plantilla -->
```python
n, m = map(int, input().split())
vecinos = [set() for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
```

<!-- solucion -->
```python
n, m = map(int, input().split())
vecinos = [set() for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    vecinos[u].add(v)
    vecinos[v].add(u)

mejor = []


def buscar(candidatos, elegidos):
    global mejor
    if len(elegidos) + len(candidatos) <= len(mejor):
        return                                     # esta rama no puede mejorar
    if not candidatos:
        mejor = elegidos
        return
    v = candidatos[0]
    buscar([u for u in candidatos[1:] if u not in vecinos[v]], elegidos + [v])
    buscar(candidatos[1:], elegidos)


buscar(list(range(n)), [])
print("Tamaño máximo:", len(mejor))
print("Conjunto:", *mejor)
```

<!-- explicacion -->
Es una búsqueda exhaustiva con **poda**: el árbol de decisiones tiene hasta 2ⁿ hojas, pero dos ideas lo achican mucho. Llevar un nodo descarta de inmediato a sus vecinos, y una rama que ni llevando todos sus candidatos puede superar al mejor se abandona sin explorarla.

La poda no cambia la clase del problema: en el peor caso sigue siendo exponencial, y se cree que no existe un algoritmo polinomial. Pero transforma un cálculo imposible en uno instantáneo para tamaños moderados, que es justamente lo que se hace en la práctica con instancias pequeñas de problemas NP-hard.

<!-- pasos -->
1. Decide nodo por nodo, desde el 0: va en el conjunto o no va.
2. Si va, sus vecinos dejan de ser candidatos.
3. Prueba primero la rama donde va. Así aparece antes el menor de los que empatan.
4. Guarda el mejor conjunto, y cámbialo solo cuando encuentres uno más grande.
5. Abandona una rama si lo elegido, más todos los candidatos que quedan, no supera al mejor.

<!-- ojo -->
Si hay varios del mismo tamaño, no sirve cualquiera. Revisa la regla del empate.
