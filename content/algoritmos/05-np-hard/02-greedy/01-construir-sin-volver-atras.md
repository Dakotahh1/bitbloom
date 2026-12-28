---
title: Construir sin volver atrás
minutes: 15
---

Los problemas NP-hard no son curiosidades teóricas: armar los turnos de un hospital, repartir pedidos entre camiones, ubicar bases de ambulancias o empacar contenedores son problemas de este tipo. Un camión con 25 paradas puede recorrerlas en 25! órdenes distintos, un número de 26 cifras, y aun así la empresa necesita una ruta hoy, no la óptima dentro de mil años. Para eso están los **algoritmos inexactos**: entregan buenas soluciones rápido, aunque no garanticen la mejor.

## La idea voraz

Un algoritmo **voraz**, o *greedy*, construye la solución paso a paso, partiendo de la solución vacía. En cada paso elige la acción que parece más prometedora en ese momento y nunca la deshace. Para diseñar uno hay que definir:

- el **estado**: la solución parcial construida hasta ahora;
- el **estado inicial** y cuándo un estado es **final**;
- las **acciones factibles**: qué se puede agregar sin violar las restricciones;
- la **heurística**: el criterio para elegir la mejor acción.

```pip
idea: "Casi siempre se programa igual: ordenas los datos según la heurística y los recorres una sola vez, tomando lo que todavía se puede."
```

```text
estado = solución vacía
mientras el estado no sea final:
    elegir la acción factible que la heurística considera mejor
    aplicarla al estado
```

## Cuando lo voraz es óptimo

En algunos problemas la elección voraz lleva siempre al óptimo. En la **mochila fraccionaria** se puede llevar una fracción de cada objeto, como si fueran granos o líquidos. Ahí conviene llenar con los objetos de mayor valor por kilo, en ese orden, y cortar el último que no cabe entero.

```python run
def fraccionaria(objetos, W):
    total = 0
    for peso, valor in sorted(objetos, key=lambda o: o[1] / o[0], reverse=True):
        toma = min(peso, W)
        total += valor * toma / peso
        W -= toma
        if W == 0:
            break
    return total

objetos = [(2, 4), (3, 5), (4, 7)]       # (peso, valor)
print(fraccionaria(objetos, 4))
```

```output
7.5
```

Si los objetos no se pueden partir, la misma heurística falla: con capacidad 4 lleva el objeto de peso 2 y ya no le cabe nada más, así que logra 4, cuando llevar solo el objeto de peso 4 da 7. Lo mismo pasó con las monedas en el módulo anterior. Que una heurística sea óptima depende del problema, y hay que demostrarlo.

## Una demostración por intercambio

Otro problema con solución voraz óptima: dada una lista de actividades con hora de inicio y de término, elegir la mayor cantidad posible sin que se traslapen. La heurística correcta es elegir siempre la actividad compatible que **termina primero**.

¿Por qué? Toma una solución óptima cualquiera. Si su primera actividad no es la que termina primero, se puede cambiar por esa: termina antes o a la misma hora, así que no choca con las demás, y la cantidad no cambia. Repitiendo el argumento con el resto, se llega a la solución voraz sin perder actividades. Este **argumento de intercambio** es la forma típica de demostrar que un voraz es óptimo.

Otras heurísticas que parecen razonables no funcionan: la actividad más corta puede chocar con dos que serían compatibles entre sí, y la que empieza primero puede durar todo el día.

```pip
idea: Que funcione en tus pruebas no demuestra que sea óptimo. Hace falta un argumento, o buscar un ejemplo chico donde falle.
question: Las actividades van de 1 a 4, de 3 a 5 y de 4 a 8. Si eliges siempre la más corta, ¿cuántas logras?
options:
  - "1"
  - "2"
  - "3"
answer: 0
explain: La de 3 a 5 choca con las otras dos, que sí eran compatibles entre ellas.
```

## Cuando no lo es

Para los problemas NP-hard no se espera que ninguna heurística voraz sea siempre óptima: eso daría un algoritmo polinomial. Ahí el voraz es una heurística en el sentido práctico: rápido, simple y muchas veces bueno, pero sin garantía de óptimo. Lo que sí se puede hacer, a veces, es demostrar **qué tan lejos** del óptimo puede quedar, como en la próxima lección.

```quiz
question: ¿Qué caracteriza a un algoritmo voraz?
options:
  - Que prueba todas las soluciones y se queda con la mejor
  - Que construye la solución paso a paso eligiendo lo que parece mejor en cada momento, sin deshacer decisiones
  - Que siempre encuentra la solución óptima
answer: 1
explain: Un voraz nunca vuelve atrás. Por eso es rápido, pero solo es óptimo en algunos problemas, y en esos hay que demostrarlo, por ejemplo con un argumento de intercambio.
```
