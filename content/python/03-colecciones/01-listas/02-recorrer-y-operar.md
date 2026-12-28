---
title: Recorrer listas y operar con ellas
minutes: 12
---

## Recorrer los elementos

`for` recorre una lista elemento por elemento:

```python run
precios = [1990, 350, 24990, 890]
total = 0
for p in precios:
    total += p
print("Total:", total)
```

Cuando además necesitas la **posición** de cada elemento, recorre los índices con `range(len(lista))`:

```python run
precios = [1990, 350, 24990, 890]
for i in range(len(precios)):
    print(f"Producto {i + 1}: ${precios[i]}")
```

```pip
idea: Para mirar los valores basta con recorrer la lista. Para cambiarlos, recorre las posiciones.
question: Quieres subirle 100 a cada precio de la lista. ¿Qué escribes dentro del ciclo?
options:
  - p += 100, recorriendo los precios
  - precios[i] += 100, recorriendo las posiciones
answer: 1
explain: Sumarle a p cambia solo esa variable. La lista cambia cuando escribes en una de sus posiciones.
```

## Funciones integradas

| Función | Devuelve |
| --- | --- |
| `len(x)` | la cantidad de elementos |
| `sum(x)` | la suma (los elementos deben ser números) |
| `min(x)` | el menor elemento |
| `max(x)` | el mayor elemento |

```python run
notas = [5.5, 6.2, 4.8, 7.0, 3.9]
print("Promedio:", sum(notas) / len(notas))
print("Mejor:", max(notas), "Peor:", min(notas))
```

> [!NOTE]
> En una prueba te pueden pedir estos cálculos **sin** usar `sum`, `max` ni `min`, recorriendo la lista con un ciclo. Así practicas los patrones de acumulador y máximo que ya conoces.

## Operadores

| Operación | Resultado |
| --- | --- |
| `a + b` | una lista nueva con los elementos de `a` seguidos de los de `b` |
| `a * 3` | una lista nueva con `a` repetida tres veces |
| `a += b` | agrega los elementos de `b` al final de `a` |
| `x in a` | `True` si `x` está en la lista |
| `del a[i]` | elimina el elemento de la posición `i` |
| `a == b` | `True` si tienen los mismos elementos en el mismo orden |

```python run
pares = [2, 4, 6]
impares = [1, 3, 5]
todos = pares + impares
print(todos)
print(7 in todos)
print([0] * 5)
del todos[0]
print(todos)
```

`[0] * 5` es una forma rápida de crear una lista de cinco ceros, muy útil para contadores.

## Contar con una lista

Para saber cuántas veces aparece cada valor, puedes usar el mismo dato como índice de una lista de contadores:

```python run
lanzamientos = [3, 6, 6, 2, 6, 1, 3, 6]
veces = [0] * 7
for cara in lanzamientos:
    veces[cara] += 1
for cara in range(1, 7):
    print(cara, "salió", veces[cara], "veces")
```

```pip
idea: "Una lista de ceros cuenta varias cosas a la vez: el dato te dice en qué posición sumar."
question: Con veces = [0] * 7, sale un 4 en el dado. ¿Qué cambia?
options:
  - veces[3]
  - veces[4]
  - veces[7]
answer: 1
explain: El valor se usa como posición. La posición 0 queda sin uso, y por eso la lista tiene 7 lugares.
```

```quiz
question: ¿Qué muestra print([1, 2] * 2 + [3])?
options:
  - "[2, 4, 3]"
  - "[1, 2, 1, 2, 3]"
  - "[1, 2, 3, 1, 2, 3]"
answer: 1
explain: "Primero se repite la lista dos veces, [1, 2, 1, 2], y después se concatena [3]."
```
