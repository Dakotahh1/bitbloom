---
title: Moverse entre soluciones
minutes: 16
---

Un algoritmo voraz construye una solución desde cero y nunca la revisa. La **búsqueda local** hace lo contrario: parte de una solución completa, quizás mala, y la mejora con cambios pequeños, uno tras otro, hasta que ningún cambio pequeño la mejora.

## Los tres ingredientes

Para diseñar una búsqueda local hay que definir:

- las **soluciones**: qué cuenta como una solución válida, por ejemplo, cualquier orden de las ciudades;
- la **función objetivo**: el número que se quiere minimizar o maximizar, como el largo del recorrido;
- los **movimientos**: los cambios pequeños que transforman una solución en otra. Las soluciones que se alcanzan con un movimiento son los **vecinos**, y todas juntas forman el **vecindario**.

Se puede imaginar un grafo gigante en que cada solución es un nodo y cada movimiento, un arco. La búsqueda local camina por ese grafo, siempre hacia un vecino mejor:

```text
solución = una solución inicial (voraz o al azar)
mientras algún vecino sea mejor que la solución:
    moverse a ese vecino
devolver la solución
```

El grafo es enorme, con tantos nodos como soluciones, pero nunca se construye: solo se miran los vecinos de la solución actual.

```pip
idea: Un vecino se obtiene con un solo cambio pequeño. Mientras más cambios permitas de una vez, más vecinos hay que revisar.
question: Una solución es el orden de 5 ciudades, y un movimiento intercambia dos de ellas. ¿Cuántos vecinos tiene?
options:
  - "5"
  - "10"
  - "120"
answer: 1
explain: "Uno por cada par de ciudades: 5 · 4 / 2."
```

## 2-opt para el vendedor viajero

El movimiento más usado para recorridos es **2-opt**: quitar dos arcos del recorrido y reconectar los dos trozos al revés. En la lista del recorrido, eso equivale a invertir un tramo. Si se quitan los arcos (a, b) y (c, d), y se agregan (a, c) y (b, d), el largo cambia en

```
d(a, c) + d(b, d) − d(a, b) − d(c, d)
```

Ese cambio se calcula con cuatro distancias, sin recorrer todo el recorrido. Partiendo del recorrido del vecino más cercano de la lección anterior:

```python run
def d(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1])

ciudades = [(0, 0), (2, 0), (10, 0), (10, 3), (3, 1), (0, 3)]
recorrido = [0, 1, 4, 5, 3, 2]                  # el del vecino más cercano
n = len(recorrido)

def largo(r):
    return sum(d(ciudades[r[k]], ciudades[r[(k + 1) % n]]) for k in range(n))

print("inicial:", recorrido, largo(recorrido))
mejoro = True
while mejoro:
    mejoro = False
    for i in range(n - 1):
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue                         # esos dos arcos se tocan
            a, b = ciudades[recorrido[i]], ciudades[recorrido[i + 1]]
            c, e = ciudades[recorrido[j]], ciudades[recorrido[(j + 1) % n]]
            cambio = d(a, c) + d(b, e) - d(a, b) - d(c, e)
            if cambio < 0:
                recorrido[i + 1:j + 1] = reversed(recorrido[i + 1:j + 1])
                print("invierte", i + 1, "a", j, "->", recorrido, largo(recorrido))
                mejoro = True
                break
        if mejoro:
            break
```

```output
inicial: [0, 1, 4, 5, 3, 2] 32
invierte 3 a 5 -> [0, 1, 4, 2, 3, 5] 28
```

## Óptimos locales

La búsqueda termina en un **óptimo local**: una solución sin vecinos mejores. No tiene por qué ser el óptimo global, la mejor de todas las soluciones; solo es la mejor de su vecindario. Que una solución sea un óptimo local depende del vecindario: con movimientos más grandes hay más vecinos y menos óptimos locales, pero revisar cada vecindario cuesta más.

> [!NOTE]
> Una búsqueda local siempre termina si cada movimiento mejora estrictamente la función objetivo y hay una cantidad finita de soluciones: nunca puede volver a una solución que ya visitó. Pero puede dar muchos pasos antes de detenerse.

```pip
idea: Si aceptas cambios que dejan todo igual, la búsqueda puede dar vueltas entre las mismas soluciones para siempre.
```

En la práctica, la búsqueda local es el complemento natural de las heurísticas voraces: el voraz entrega rápido una solución razonable y la búsqueda local la pule. Las próximas lecciones tratan sobre cómo elegir el movimiento y qué hacer cuando la búsqueda se estanca.

```quiz
question: ¿Qué es un óptimo local?
options:
  - La mejor solución de todas
  - Una solución en la que ningún vecino es mejor, aunque puede haber soluciones mejores más lejos
  - Una solución que entrega un algoritmo voraz
answer: 1
explain: Un óptimo local solo es el mejor de su vecindario. La búsqueda local se detiene ahí aunque exista una solución mucho mejor a la que no se llega con un solo movimiento.
```
