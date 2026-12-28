---
title: Primera y mejor mejora
minutes: 17
---

Una búsqueda local tiene varias decisiones de diseño además de los movimientos: cómo elegir entre los vecinos que mejoran, cómo evaluar cada vecino sin recalcular todo, desde dónde partir y qué función objetivo usar. Esta lección las recorre con el problema de las **n reinas**: ubicar n reinas en un tablero de n × n sin que dos se ataquen.

## Las reinas como búsqueda local

Una solución pone una reina en cada columna, así que basta guardar la fila de cada una. La función objetivo es la cantidad de pares de reinas que se atacan, por fila o por diagonal, y un movimiento cambia de fila a una reina, dentro de su columna. Una solución con cero conflictos resuelve el problema.

```python run
def conflictos(filas):
    n = len(filas)
    return sum(1 for a in range(n) for b in range(a + 1, n)
               if filas[a] == filas[b] or abs(filas[a] - filas[b]) == b - a)

filas = [0, 0, 0, 0, 0, 0, 0, 0]
print("inicial:", conflictos(filas))
while True:
    actual = conflictos(filas)
    mejor = None
    for col in range(8):
        for fila in range(8):
            if fila != filas[col]:
                vecino = filas[:col] + [fila] + filas[col + 1:]
                c = conflictos(vecino)
                if c < actual and (mejor is None or c < mejor[0]):
                    mejor = (c, col, fila)
    if mejor is None:
        break
    c, col, fila = mejor
    filas[col] = fila
    print(f"reina {col} a la fila {fila}:", c, "conflicto" if c == 1 else "conflictos")
print(filas)
```

```output
inicial: 28
reina 1 a la fila 7: 21 conflictos
reina 0 a la fila 1: 15 conflictos
reina 3 a la fila 6: 10 conflictos
reina 5 a la fila 5: 6 conflictos
reina 7 a la fila 4: 3 conflictos
reina 4 a la fila 3: 1 conflicto
[1, 7, 0, 6, 3, 5, 0, 4]
```

La búsqueda se detiene con un conflicto, el de las reinas 2 y 6, que comparten la fila 0: ningún movimiento de una sola reina lo elimina sin crear otro. Es un óptimo local, y la próxima lección muestra cómo salir de ahí.

## Primera mejora y mejor mejora

El código anterior usa **mejor mejora**: revisa todo el vecindario y se mueve al mejor vecino. La alternativa es la **primera mejora**: revisar los vecinos en algún orden y moverse al primero que mejore.

| Estrategia | Cada paso | Cantidad de pasos |
| --- | --- | --- |
| Mejor mejora | caro: revisa todos los vecinos | menos, porque cada paso mejora mucho |
| Primera mejora | barato: se detiene en el primero que mejora | más, porque cada paso mejora poco |

Ninguna gana siempre. Con vecindarios grandes, la primera mejora suele llegar antes a un óptimo local; además, si se revisa en un orden al azar, distintas ejecuciones llegan a óptimos distintos, lo que sirve para repetir la búsqueda.

## Evaluar solo lo que cambia

Calcular los conflictos desde cero cuesta O(n²), y la mejor mejora lo hace para los n(n − 1) vecinos: O(n⁴) por paso. Pero mover una reina solo cambia los conflictos de su fila y sus diagonales. Si se lleva la cuenta de cuántas reinas hay en cada fila y en cada diagonal, el cambio de un movimiento se calcula en O(1):

```python run
from collections import Counter

def conflictos(f):
    n = len(f)
    return sum(1 for a in range(n) for b in range(a + 1, n)
               if f[a] == f[b] or abs(f[a] - f[b]) == b - a)

filas = [3, 1, 4, 1, 5, 2, 6, 0]
en_fila = Counter(filas)
en_diag = Counter(f - c for c, f in enumerate(filas))       # diagonales que bajan
en_anti = Counter(f + c for c, f in enumerate(filas))       # diagonales que suben

def cambio(col, nueva):
    vieja = filas[col]
    sale = (en_fila[vieja] - 1) + (en_diag[vieja - col] - 1) + (en_anti[vieja + col] - 1)
    entra = en_fila[nueva] + en_diag[nueva - col] + en_anti[nueva + col]
    return entra - sale

for col, nueva in [(3, 7), (0, 0)]:
    vecino = filas[:col] + [nueva] + filas[col + 1:]
    print("incremental:", cambio(col, nueva), "desde cero:", conflictos(vecino) - conflictos(filas))
```

```output
incremental: -1 desde cero: -1
incremental: 3 desde cero: 3
```

Esta **evaluación incremental** es lo que hace práctica a una búsqueda local: con ella, revisar todo el vecindario de las reinas cuesta O(n²) en vez de O(n⁴). Lo mismo pasó con 2-opt, cuyo cambio se calcula con cuatro distancias.

```pip
idea: Antes de recalcular todo, pregunta qué partes de la suma cambian con el movimiento. Casi siempre son muy pocas.
question: Mueves la reina de la columna 3 a otra fila. ¿Qué conflictos pueden cambiar?
options:
  - Solo los de esa reina
  - Los de las columnas vecinas
  - Los de todo el tablero
answer: 0
explain: Las demás no se movieron, así que los conflictos entre ellas siguen igual.
```

## Desde dónde partir

La solución inicial puede ser **voraz**, que suele llegar antes a una buena solución, o **al azar**, que permite repetir la búsqueda desde muchos puntos distintos. Una combinación frecuente es partir de la voraz y, si sobra tiempo, probar también desde soluciones al azar.

## Diseñar la función objetivo

En el **empaquetamiento** se quiere guardar objetos de distintos tamaños en la menor cantidad de cajas de capacidad fija, y un movimiento cambia un objeto de caja. La función objetivo obvia, la cantidad de cajas, es demasiado **gruesa**: casi ningún movimiento la cambia, porque una caja solo se vacía cuando sale su último objeto. Para la búsqueda, todos los vecinos se ven iguales y no hay hacia dónde avanzar.

Una función más **fina** distingue soluciones con la misma cantidad de cajas. Maximizar la suma de los cuadrados de las cargas premia las distribuciones desequilibradas, con cajas llenas y cajas casi vacías, y una caja casi vacía está a pocos movimientos de desaparecer:

```python run
def cuadrados(cajas):
    return sum(sum(caja) ** 2 for caja in cajas)

cajas = [[6, 2], [6, 2], [2, 2]]             # capacidad 10
print(len(cajas), cuadrados(cajas))
cajas = [[6, 2, 2], [6, 2], [2]]             # un 2 pasa de la tercera caja a la primera
print(len(cajas), cuadrados(cajas))
cajas = [[6, 2, 2], [6, 2, 2]]               # el otro 2 pasa a la segunda y la tercera desaparece
print(len(cajas), cuadrados(cajas))
```

```output
3 144
3 168
2 200
```

Con la cantidad de cajas como objetivo, el primer movimiento no mejora nada y la búsqueda se detiene en 3 cajas. Con la suma de cuadrados, los dos movimientos mejoran y se llega a 2.

```pip
idea: Una buena función objetivo te dice si vas por buen camino, aunque todavía falten varios pasos para llegar.
```

```quiz
question: ¿Por qué la cantidad de cajas es una mala función objetivo para una búsqueda local de empaquetamiento?
options:
  - Porque es difícil de calcular
  - Porque casi ningún movimiento la cambia, así que la búsqueda no distingue entre vecinos y se detiene pronto
  - Porque no mide la calidad de la solución
answer: 1
explain: Sí mide lo que importa, pero es demasiado gruesa. Una función más fina, como la suma de los cuadrados de las cargas, distingue soluciones con igual cantidad de cajas y guía la búsqueda hacia las que pueden vaciar una caja.
```
