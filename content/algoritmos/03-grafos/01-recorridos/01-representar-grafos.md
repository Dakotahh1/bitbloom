---
title: Representar un grafo
minutes: 14
---

Un **grafo** modela relaciones entre cosas: ciudades unidas por caminos, personas que se conocen, tareas que dependen de otras, páginas que se enlazan. Tiene un conjunto de **nodos** y un conjunto de **arcos**, y su tamaño se mide con dos números: n, la cantidad de nodos, y m, la cantidad de arcos.

- En un grafo **no dirigido**, el arco {u, v} se puede recorrer en los dos sentidos: si Ana conoce a Beto, Beto conoce a Ana.
- En un grafo **dirigido**, el arco (u, v) va de u a v, como una calle de un sentido o una tarea que debe hacerse antes que otra.
- En un grafo **con pesos**, cada arco tiene además un costo, como el largo de un camino.

El **grado** de un nodo es la cantidad de arcos que lo tocan. En un grafo dirigido se distingue el grado de salida, la cantidad de sus sucesores, y el de entrada, la de sus predecesores.

```pip
idea: Antes de programar, escribe qué es un nodo, qué es un arco y si va en un sentido o en los dos. Con eso queda decidido medio programa.
question: "«Cada ramo tiene otros como requisito.» ¿Qué grafo es?"
options:
  - Dirigido
  - No dirigido
answer: 0
explain: El requisito va antes que el ramo, y no al revés.
```

## Matriz o listas

Hay dos formas habituales de guardar un grafo, con los nodos numerados de 0 a n − 1:

- La **matriz de adyacencia** es una tabla de n × n en que la celda [u][v] vale 1 si existe el arco de u a v.
- Las **listas de adyacencia** guardan, para cada nodo, la lista de sus vecinos.

```python run
n = 5
arcos = [(0, 1), (0, 2), (1, 2), (2, 3), (3, 4)]

matriz = [[0] * n for _ in range(n)]
ady = [[] for _ in range(n)]
for u, v in arcos:
    matriz[u][v] = matriz[v][u] = 1
    ady[u].append(v)
    ady[v].append(u)

for fila in matriz:
    print(*fila)
print(ady)
```

```output
0 1 1 0 0
1 0 1 0 0
1 1 0 1 0
0 0 1 0 1
0 0 0 1 0
[[1, 2], [0, 2], [0, 1, 3], [2, 4], [3]]
```

Cada representación hace rápidas cosas distintas:

| Operación | Matriz | Listas |
| --- | --- | --- |
| Memoria | O(n²) | O(n + m) |
| ¿Existe el arco u–v? | O(1) | O(grado de u) |
| Recorrer los vecinos de u | O(n) | O(grado de u) |
| Recorrer todo el grafo | O(n²) | O(n + m) |

## Densos y dispersos

Un grafo no dirigido sin arcos repetidos tiene entre 0 y n(n − 1)/2 arcos. Se dice que es **denso** cuando m se acerca a n² y **disperso** cuando m es del orden de n. Casi todos los grafos que aparecen en la práctica son dispersos: en un mapa, cada esquina se conecta con unas pocas calles, no con todas las de la ciudad.

Con un millón de esquinas y tres millones de calles, la matriz necesitaría un billón de celdas, mientras que las listas guardan seis millones de vecinos. Por eso las listas son la representación por defecto, y la matriz se reserva para grafos densos o pequeños, o para cuando hay que preguntar muchas veces si un arco existe.

## Contar en función de n y m

Si sumas los grados de todos los nodos, cada arco se cuenta dos veces, una por cada extremo:

```
suma de los grados = 2m
```

Esa igualdad explica el costo de recorrer un grafo guardado en listas: visitar cada nodo una vez y revisar su lista completa son n + 2m pasos, es decir, O(n + m). Con la matriz, revisar los vecinos de un nodo obliga a mirar su fila entera, y el mismo recorrido cuesta O(n²).

En un grafo disperso, O(n + m) es O(n); en uno denso, es O(n²) y las dos representaciones cuestan lo mismo. Por eso los algoritmos de grafos se analizan con n y m por separado, en vez de un solo tamaño de entrada.

## Leer un grafo

Los ejercicios de este módulo traen el grafo así: una línea con n y m, y después una línea por arco.

```python
n, m = map(int, input().split())
ady = [[] for _ in range(n)]
for _ in range(m):
    u, v = map(int, input().split())
    ady[u].append(v)
    ady[v].append(u)      # solo si el grafo es no dirigido
```

En un grafo dirigido se guarda solo `ady[u].append(v)`. Algunos algoritmos necesitan además los **predecesores** de cada nodo, que se guardan en otra lista con `pred[v].append(u)`.

```pip
idea: Si el grafo es no dirigido y olvidas guardar la vuelta, algunos nodos van a parecer inalcanzables. Es el error más común al leerlo.
```

```quiz
question: Un grafo tiene 100 000 nodos y 250 000 arcos. ¿Qué representación conviene?
options:
  - La matriz, porque responde en O(1) si un arco existe
  - Las listas de adyacencia, que guardan unas 600 000 entradas, contra 10 000 millones de celdas de la matriz
  - Da lo mismo, las dos ocupan O(n²)
answer: 1
explain: Es un grafo disperso. La matriz gastaría memoria en 10 000 millones de celdas casi todas vacías, y recorrerla costaría O(n²). Con listas, un recorrido completo cuesta O(n + m).
```
