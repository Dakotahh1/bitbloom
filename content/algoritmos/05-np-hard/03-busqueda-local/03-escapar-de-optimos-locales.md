---
title: Escapar de los óptimos locales
minutes: 18
---

Una búsqueda local se detiene en el primer óptimo local que encuentra, y ese óptimo puede ser malo. Las técnicas de esta lección, llamadas **metaheurísticas**, permiten seguir buscando después de ese punto. Todas buscan un equilibrio entre **intensificar**, mejorar la solución actual, y **diversificar**, explorar zonas nuevas.

## Reiniciar

La idea más simple es repetir la búsqueda desde muchas soluciones iniciales al azar y quedarse con la mejor. Cada repetición es independiente, así que también se pueden correr en paralelo.

```python run
import random

def busqueda_local(filas):
    n = len(filas)
    def conflictos(f):
        return sum(1 for a in range(n) for b in range(a + 1, n)
                   if f[a] == f[b] or abs(f[a] - f[b]) == b - a)
    actual = conflictos(filas)
    while True:
        mejor = min((conflictos(filas[:c] + [f] + filas[c + 1:]), c, f)
                    for c in range(n) for f in range(n) if f != filas[c])
        if mejor[0] >= actual:
            return filas, actual
        actual, c, f = mejor
        filas[c] = f

azar = random.Random(4)
exitos = []
for intento in range(1, 41):
    filas, c = busqueda_local([azar.randrange(8) for _ in range(8)])
    if c == 0:
        exitos.append(intento)
print("soluciones:", len(exitos), "de 40, en los intentos", exitos)
```

```output
soluciones: 4 de 40, en los intentos [26, 29, 30, 31]
```

Cada búsqueda por separado rara vez encuentra una solución: aquí, 4 de 40, un 10 %. Pero basta con que una lo logre, y si cada intento tiene una probabilidad p de éxito, se necesitan en promedio 1/p intentos.

```pip
idea: "Repetir conviene cuando cada intento es rápido. No importa que casi todos fallen: basta con uno bueno."
question: Cada intento falla 9 de cada 10 veces. ¿Qué tan probable es que fallen 20 seguidos?
options:
  - Cerca de un 12 %
  - Cerca de un 50 %
  - Cerca de un 90 %
answer: 0
explain: Es 0,9 multiplicado 20 veces por sí mismo.
```

## Búsqueda local iterada

Reiniciar desde cero desperdicia lo aprendido. La **búsqueda local iterada** perturba el óptimo local con un cambio más grande que un movimiento, por ejemplo, mover varias reinas al azar, y vuelve a hacer búsqueda local desde ahí. Si el nuevo óptimo es mejor, lo adopta; si no, vuelve al anterior y prueba otra perturbación.

## Recocido simulado

El **recocido simulado** toma su nombre del recocido de los metales, que se calientan y se enfrían lentamente para que sus átomos se ordenen. En cada paso elige un vecino al azar: si mejora, se mueve; si empeora en Δ, se mueve igual con probabilidad e^(−Δ/T), donde T es la **temperatura**. Con T alta acepta casi cualquier cosa y explora; a medida que T baja, acepta cada vez menos empeoramientos y termina comportándose como una búsqueda local.

```python run
import math
import random

azar = random.Random(4)
n = 8
filas = [azar.randrange(n) for _ in range(n)]

def conflictos(f):
    return sum(1 for a in range(n) for b in range(a + 1, n)
               if f[a] == f[b] or abs(f[a] - f[b]) == b - a)

actual = conflictos(filas)
T = 2.0
for paso in range(3000):
    c, f = azar.randrange(n), azar.randrange(n)
    vecino = filas[:c] + [f] + filas[c + 1:]
    delta = conflictos(vecino) - actual
    if delta <= 0 or azar.random() < math.exp(-delta / T):
        filas, actual = vecino, actual + delta
    if actual == 0:
        break
    T *= 0.998
print("paso", paso, "conflictos", actual, filas)
```

```output
paso 674 conflictos 0 [2, 5, 7, 1, 3, 0, 6, 4]
```

La temperatura inicial y la velocidad de enfriamiento se ajustan con experimentos: si se enfría demasiado rápido, el recocido se queda en un óptimo local, y si se enfría demasiado lento, gasta tiempo explorando al azar.

## Búsqueda tabú

La **búsqueda tabú** se mueve en cada paso al mejor vecino, aunque sea peor que la solución actual. Para no volver de inmediato al óptimo que acaba de dejar, guarda una **lista tabú** con los movimientos recientes y prohíbe deshacerlos durante algunas iteraciones. Un movimiento tabú se permite igual si lleva a una solución mejor que todas las vistas, lo que se llama **criterio de aspiración**.

```pip
idea: Si la búsqueda acepta empeorar, la última solución puede no ser la mejor que viste. Guarda una copia cada vez que aparece una mejor.
```

## Permitir soluciones inválidas

A veces conviene que la búsqueda pase por soluciones que no cumplen las restricciones. Para colorear un grafo con pocos colores, en vez de exigir que dos vecinos nunca compartan color, se permite que lo hagan y se penaliza en la función objetivo, por ejemplo con A · colores + B · conflictos. El peso B controla cuánto se castigan los conflictos; al final, si quedó alguno, se **repara** la solución, por ejemplo dándole un color nuevo a un nodo en conflicto.

## Poblaciones

Otras metaheurísticas trabajan con muchas soluciones a la vez, como los **algoritmos genéticos**, que combinan partes de dos buenas soluciones para formar otras nuevas. Todas comparten la idea de esta lección: aceptar cierto desorden controlado para no quedarse atrapado.

```quiz
question: En el recocido simulado, ¿qué pasa cuando la temperatura es muy baja?
options:
  - Acepta casi todos los movimientos, incluso los que empeoran mucho
  - Casi nunca acepta empeorar, así que se comporta como una búsqueda local
  - Vuelve a la solución inicial
answer: 1
explain: La probabilidad de aceptar un empeoramiento Δ es e^(−Δ/T), que tiende a 0 cuando T baja. Por eso el recocido explora al principio y al final solo mejora.
```
