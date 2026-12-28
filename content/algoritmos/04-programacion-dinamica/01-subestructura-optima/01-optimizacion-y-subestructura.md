---
title: Optimización y subestructura óptima
minutes: 15
---

En un **problema de optimización** no basta con encontrar una solución: hay que encontrar la mejor. Tiene tres partes:

- la **entrada**, con los datos del problema;
- las **restricciones**, que dicen qué soluciones son válidas, o **factibles**;
- el **objetivo**, el valor que hay que maximizar o minimizar.

El ejemplo clásico es la **mochila**: hay n objetos, cada uno con un peso y un valor, y una mochila que soporta a lo más un peso W. Hay que elegir qué objetos llevar para que el valor total sea el mayor posible sin pasar de W. Por ejemplo, con W = 4:

| Objeto | Peso | Valor |
| --- | --- | --- |
| 0 | 2 | 4 |
| 1 | 3 | 5 |
| 2 | 4 | 7 |

Elegir por el mejor valor por kilo lleva el objeto 0, y después ya no cabe nada más: valor 4. La mejor opción es llevar solo el objeto 2, con valor 7. Probar todos los subconjuntos siempre funciona, pero son 2ⁿ: con 50 objetos, más de mil billones.

```pip
idea: "En estos problemas hay dos preguntas distintas: qué soluciones se permiten y cuál de ellas es la mejor. Respóndelas por separado."
question: En la mochila, ¿qué es «no pasar del peso máximo»?
options:
  - El objetivo
  - Una restricción
  - Un subproblema
answer: 1
explain: Dice qué elecciones son válidas. El objetivo es que el valor sea el mayor posible.
```

## Subestructura óptima

Piensa en el último objeto. En la mejor solución, o no va, o va:

- si no va, el resto de la solución tiene que ser la mejor forma de llenar la misma mochila con los demás objetos;
- si va, el resto tiene que ser la mejor forma de llenar una mochila de capacidad W menos su peso con los demás objetos.

¿Por qué el resto tiene que ser lo mejor posible? Porque si existiera una forma mejor de llenar esa mochila más chica, se podría reemplazar esa parte y obtener una solución mejor que la óptima, lo que es imposible. Este argumento de **cortar y pegar** muestra que el problema tiene **subestructura óptima**: una solución óptima está formada por soluciones óptimas de subproblemas del mismo tipo.

Para encontrarla en un problema nuevo:

1. Busca una **decisión** sobre la solución: ¿va el último objeto?, ¿qué moneda se usa primero?, ¿dónde se hace el primer corte?
2. Cada alternativa de esa decisión deja un **subproblema** más chico del mismo tipo.
3. Si los subproblemas se resuelven de forma óptima, la mejor de las alternativas es la solución óptima. Se combinan con un máximo o un mínimo.

```pip
idea: Pregúntate cuál es la primera decisión, o la última. Lo que queda después de tomarla tiene que ser el mismo problema, pero más chico.
```

## Cuando lo voraz no alcanza

La tentación es elegir siempre lo que parece mejor en el momento. Para pagar 15 con monedas de 1, 5 y 12, empezar por la moneda más grande da 12 + 1 + 1 + 1, cuatro monedas; tres monedas de 5 son mejores.

```python run
def voraz(monedas, monto):
    cuenta = 0
    for m in sorted(monedas, reverse=True):
        cuenta += monto // m
        monto %= m
    return cuenta

def exhaustiva(monedas, monto):
    """Prueba cada moneda como la primera, y resuelve lo que falta de la misma forma."""
    if monto == 0:
        return 0
    mejor = float("inf")
    for m in monedas:
        if m <= monto:
            mejor = min(mejor, 1 + exhaustiva(monedas, monto - m))
    return mejor

print("voraz:", voraz([1, 5, 12], 15))
print("óptimo:", exhaustiva([1, 5, 12], 15))
```

```output
voraz: 4
óptimo: 3
```

La decisión voraz parece buena, pero deja un subproblema caro. La búsqueda exhaustiva considera todas las primeras monedas posibles, y para cada una resuelve el resto de la misma forma: ya es una solución basada en la subestructura óptima.

## No todos los problemas la tienen

El camino **más corto** entre dos nodos tiene subestructura óptima: cualquier tramo de un camino más corto es, a su vez, un camino más corto entre sus extremos. El camino simple **más largo**, sin repetir nodos, no la tiene: el camino más largo para un tramo podría pasar por nodos que el resto del camino ya usa, y entonces las piezas óptimas no se pueden pegar. Antes de confiar en una descomposición, hay que comprobar que las soluciones de los subproblemas se pueden combinar.

```quiz
question: ¿Qué demuestra el argumento de cortar y pegar?
options:
  - Que la solución voraz es óptima
  - Que si una parte de la solución óptima no fuera óptima para su subproblema, se podría reemplazar por una mejor y mejorar el total, lo que es imposible
  - Que todos los problemas de optimización tienen subestructura óptima
answer: 1
explain: Es una demostración por contradicción. Si la parte no fuera la mejor, cambiarla por una mejor daría una solución total mejor que la óptima. Por eso cada parte de una solución óptima resuelve de forma óptima su subproblema.
```
