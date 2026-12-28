---
title: Reducciones entre problemas difíciles
minutes: 18
---

Esta lección muestra dos reducciones clásicas entre problemas NP-completos. Más que memorizarlas, lo importante es ver cómo una reducción traduce las piezas de un problema en piezas de otro.

## Satisfacibilidad

Una fórmula en **forma normal conjuntiva** es un «y» de **cláusulas**, y cada cláusula es un «o» de **literales**: una variable o su negación. Por ejemplo:

```
(x₁ ∨ ¬x₂ ∨ x₃) ∧ (¬x₁ ∨ x₂ ∨ x₃) ∧ (¬x₃ ∨ x₂ ∨ ¬x₁)
```

El problema **SAT** pregunta si existe una asignación de verdadero o falso a las variables que cumpla todas las cláusulas. Si cada cláusula tiene exactamente tres literales, se llama **3-SAT**. Con n variables hay 2ⁿ asignaciones, y no se conoce un método esencialmente mejor que probarlas en el peor caso. Fue el primer problema que se demostró NP-completo.

En los programas, una fórmula se escribe como una lista de cláusulas con números: `3` es x₃ y `-3` es ¬x₃.

```pip
idea: En una cláusula basta con que se cumpla un literal. En la fórmula tienen que cumplirse todas las cláusulas.
question: x₁ es falsa, x₂ es verdadera y x₃ es falsa. ¿Se cumple la cláusula [1, -2, 3]?
options:
  - Sí
  - "No"
answer: 1
explain: Pide x₁ verdadera, x₂ falsa o x₃ verdadera, y no pasa ninguna.
```

## De 3-SAT a conjunto independiente

Un **conjunto independiente** de un grafo es un conjunto de nodos sin arcos entre ellos. El problema pregunta si existe uno de tamaño k. Dada una fórmula con m cláusulas, se arma un grafo:

- un nodo por cada literal de cada cláusula, así que hay 3m nodos;
- los tres nodos de cada cláusula se unen entre sí, formando un triángulo;
- se une cada par de nodos con literales contradictorios, como x₂ y ¬x₂.

La fórmula se puede satisfacer si y solo si el grafo tiene un conjunto independiente de tamaño m.

- **Si la fórmula se satisface**, cada cláusula tiene al menos un literal verdadero; elegir uno por cláusula da m nodos, sin dos del mismo triángulo y sin dos contradictorios, porque una asignación no hace verdaderos a x y a ¬x a la vez.
- **Si hay un conjunto independiente de tamaño m**, tiene exactamente un nodo por triángulo, y nunca dos literales contradictorios. Haciendo verdaderos esos literales se obtiene una asignación, sin conflictos, que cumple todas las cláusulas.

```python run
from itertools import combinations

formula = [[1, -2, 3], [-1, 2, 3], [-3, 2, -1]]
nodos = [lit for clausula in formula for lit in clausula]     # el nodo 3i + j es el literal j de la cláusula i
arcos = set()
for u in range(len(nodos)):
    for v in range(u + 1, len(nodos)):
        if u // 3 == v // 3 or nodos[u] == -nodos[v]:
            arcos.add((u, v))

m = len(formula)
for grupo in combinations(range(len(nodos)), m):
    if all((u, v) not in arcos for u, v in combinations(grupo, 2)):
        print("independiente:", grupo, "literales verdaderos:", [nodos[u] for u in grupo])
        break
```

```output
independiente: (0, 4, 6) literales verdaderos: [1, 2, -3]
```

El conjunto encontrado elige x₁ en la primera cláusula, x₂ en la segunda y ¬x₃ en la tercera: con x₁ y x₂ verdaderas y x₃ falsa se cumplen las tres. La construcción del grafo cuesta O(m²): es polinomial, y por eso conjunto independiente es tan difícil como 3-SAT.

```pip
idea: Para entender una reducción, pregunta qué representa cada pieza. Aquí, elegir un nodo es decir «este literal cumple su cláusula», y un arco une dos que no pueden ir juntos.
```

## Clique y complemento

Una **clique** es un conjunto de nodos que están todos unidos entre sí. El **complemento** de un grafo tiene un arco exactamente donde el original no lo tiene. Un conjunto de nodos es una clique en el grafo si y solo si es independiente en su complemento, así que cada problema se reduce al otro con solo complementar el grafo, en O(n²).

## Del ciclo hamiltoniano al vendedor viajero

Un **ciclo hamiltoniano** pasa por todos los nodos exactamente una vez y vuelve al inicio. Para decidir si un grafo tiene uno, se arma una instancia del vendedor viajero con las mismas ciudades: la distancia entre dos nodos es 1 si hay arco y 2 si no. El grafo tiene un ciclo hamiltoniano si y solo si el recorrido más corto mide exactamente n, porque solo así usa n arcos de largo 1. Por eso el vendedor viajero es NP-hard.

```quiz
question: En la reducción de 3-SAT a conjunto independiente, ¿para qué sirven los triángulos de cada cláusula?
options:
  - Para que el grafo sea conexo
  - Para que un conjunto independiente tenga a lo más un nodo por cláusula, y así uno de tamaño m elija exactamente un literal de cada una
  - Para representar las variables negadas
answer: 1
explain: Dentro de un triángulo todos los nodos están unidos, así que un conjunto independiente toma a lo más uno. Con m cláusulas, uno de tamaño m toma exactamente uno de cada cláusula, que es el literal que la hace verdadera.
```
