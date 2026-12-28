---
title: Analizar y reconstruir
minutes: 18
---

## Contar el costo

El tiempo de una programación dinámica se calcula siempre igual: la cantidad de subproblemas por el trabajo de cada uno, sin contar los subproblemas que usa. La memoria es, en general, la cantidad de subproblemas que se guardan.

| Problema | Subproblemas | Trabajo de cada uno | Tiempo |
| --- | --- | --- | --- |
| Varilla de largo n | n + 1 | O(n) | O(n²) |
| Mochila, n objetos y capacidad W | (n + 1)(W + 1) | O(1) | O(nW) |
| LCS o edición, palabras de largos a y b | (a + 1)(b + 1) | O(1) | O(a · b) |
| Árbol de búsqueda óptimo, n claves | O(n²) | O(n) | O(n³) |
| Vendedor viajero, n ciudades | 2ⁿ · n | O(n) | O(n² · 2ⁿ) |

El último es exponencial, pero mucho mejor que probar los (n − 1)! recorridos: con 20 ciudades, unos 400 millones de operaciones contra más de cien mil billones de recorridos.

```pip
idea: "El costo sale de dos preguntas: cuántas celdas tiene la tabla, y cuántas cosas miras para llenar una."
question: Una tabla tiene n filas y m columnas, y cada celda mira toda la fila anterior. ¿Cuánto cuesta llenarla?
options:
  - O(n · m)
  - O(n · m²)
  - O(n² · m)
answer: 1
explain: Son n · m celdas, y cada una mira m valores.
```

## Pseudo-polinomial

O(nW) parece polinomial, pero W es un número, y escribirlo en la entrada ocupa unos log₂ W dígitos binarios. Con W = 10¹², que se escribe con 40 bits, la tabla tiene un billón de columnas. El tiempo crece con el **valor** de W y no con el tamaño de la entrada: se dice que es **pseudo-polinomial**. La mochila es uno de los problemas difíciles del último módulo, y este algoritmo no contradice eso.

## Reconstruir la solución

La tabla entrega el valor óptimo, pero muchas veces se necesita la solución misma: qué objetos llevar, dónde cortar. Hay dos formas de obtenerla.

La primera es **desandar la tabla**: desde el estado inicial, mirar qué alternativa logra el valor guardado y seguir por ella. En la mochila, si V[i][c] es distinto de V[i + 1][c], el valor no se logra sin el objeto i, así que hay que llevarlo:

```python run
peso = [1, 3, 4, 2]
valor = [12, 20, 29, 14]
W = 6
n = len(peso)
V = [[0] * (W + 1) for _ in range(n + 1)]
for i in range(n - 1, -1, -1):
    for c in range(W + 1):
        V[i][c] = V[i + 1][c]
        if peso[i] <= c:
            V[i][c] = max(V[i][c], valor[i] + V[i + 1][c - peso[i]])

elegidos, c = [], W
for i in range(n):
    if V[i][c] != V[i + 1][c]:          # sin el objeto i no se logra este valor
        elegidos.append(i)
        c -= peso[i]
print("valor:", V[0][W], "objetos:", elegidos)
```

```output
valor: 46 objetos: [0, 1, 3]
```

La segunda es **guardar la decisión** de cada estado en otra tabla mientras se llena. En la varilla, `primero[n]` guarda el largo del primer trozo que logra el óptimo:

```python run
precio = [0, 2, 5, 7, 10, 11, 14, 16, 20]
n = 8
r = [0] * (n + 1)
primero = [0] * (n + 1)
for largo in range(1, n + 1):
    for i in range(1, largo + 1):
        if precio[i] + r[largo - i] > r[largo]:
            r[largo] = precio[i] + r[largo - i]
            primero[largo] = i

trozos, resto = [], n
while resto > 0:
    trozos.append(primero[resto])
    resto -= primero[resto]
print(r[n], trozos)
```

```output
20 [2, 2, 2, 2]
```

Cuando varias decisiones logran el óptimo, la reconstrucción elige una según cómo se escriba la comparación: con `>` se queda con la primera, con `>=` con la última. Si el resultado tiene que ser uno en particular, esa regla hay que fijarla.

```pip
idea: La tabla dice **cuánto**. Para saber **cómo**, parte en la celda de la respuesta y pregunta en cada paso qué decisión la produjo.
```

## Elegir entre intervalos

Muchas PD trabajan sobre elementos ordenados. Un caso clásico: hay pedidos con hora de inicio, hora de término y un valor, y se aceptan algunos que no se traslapen, para lograr el mayor valor total. Con los pedidos ordenados por inicio, la decisión es si aceptar el pedido i:

G(i) = máx { G(i + 1), valor[i] + G(sig(i)) }

donde sig(i) es el primer pedido que empieza cuando i ya terminó. Como los inicios están ordenados, sig(i) se encuentra con búsqueda binaria.

```python run
from bisect import bisect_left

pedidos = sorted([(1, 4, 5), (3, 5, 1), (0, 6, 8), (4, 7, 4), (5, 9, 6), (8, 10, 3)])
inicios = [p[0] for p in pedidos]
n = len(pedidos)
G = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    inicio, fin, valor = pedidos[i]
    sig = bisect_left(inicios, fin)          # primer pedido que empieza en fin o después
    G[i] = max(G[i + 1], valor + G[sig])
print(G[0])
```

```output
12
```

Hay n subproblemas y cada uno hace una búsqueda binaria: O(n log n), contando el ordenamiento.

```quiz
question: La mochila tiene n = 100 objetos y capacidad W = 10⁹. ¿Sirve la PD de O(nW)?
options:
  - Sí, porque O(nW) es polinomial
  - No; serían unas 10¹¹ celdas, porque el tiempo crece con el valor de W y no con su cantidad de dígitos
  - Sí, si se usa una sola fila
answer: 1
explain: Usar una sola fila ahorra memoria, pero no tiempo, porque siguen siendo n · W celdas por calcular. El algoritmo es pseudo-polinomial y solo sirve cuando W es moderado.
```
