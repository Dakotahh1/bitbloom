---
title: Asignar trabajos a máquinas
minutes: 16
---

Una imprenta tiene m máquinas iguales y n trabajos, cada uno con su duración. Cada trabajo se asigna a una máquina, y cada máquina hace sus trabajos uno tras otro. ¿Cómo repartirlos para que todo termine lo antes posible? El instante en que termina la última máquina se llama **makespan**, y minimizarlo es NP-hard incluso con dos máquinas: decidir si dos máquinas pueden terminar a la mitad del tiempo total es justamente el problema de partición.

## El algoritmo de Graham

La heurística más natural es asignar los trabajos en el orden en que llegan, cada uno a la máquina **menos cargada** en ese momento:

```python run
import heapq

def graham(duraciones, m):
    cargas = [(0, i) for i in range(m)]        # (carga, máquina)
    for d in duraciones:
        carga, i = heapq.heappop(cargas)       # la menos cargada; si empatan, la de menor número
        heapq.heappush(cargas, (carga + d, i))
    return max(c for c, _ in cargas)

trabajos = [3, 8, 4, 9, 6, 2, 7]
print("Graham:", graham(trabajos, 3))
print("Cota inferior:", max(max(trabajos), -(-sum(trabajos) // 3)))
```

```output
Graham: 17
Cota inferior: 13
```

Con un montículo, cada asignación cuesta O(log m). La cota inferior viene de dos hechos: ninguna solución termina antes que el trabajo más largo, ni antes que el promedio de trabajo por máquina.

```pip
idea: Una cota inferior te dice qué tan bien lo hiciste sin conocer el óptimo. Si tu solución la alcanza, no hay ninguna mejor.
question: Hay 2 máquinas y trabajos de 9, 2 y 3. ¿Cuál es la cota inferior?
options:
  - "7"
  - "9"
  - "14"
answer: 1
explain: El promedio es 7, pero ninguna solución termina antes que el trabajo más largo.
```

## Qué tan mal puede salir

Graham nunca entrega más de (2 − 1/m) veces el óptimo. Mira el trabajo que termina último, de duración d, y el instante s en que empezó. Hasta s, todas las máquinas estaban ocupadas, porque se eligió la menos cargada; entonces s ≤ (total − d) / m. Como el óptimo es al menos total / m y al menos d:

```
makespan = s + d ≤ total / m + (1 − 1/m) · d ≤ (2 − 1/m) · óptimo
```

Esta es una **garantía de aproximación**: no dice que Graham sea óptimo, pero sí que nunca se aleja más de ese factor.

```pip
idea: Una garantía habla del peor caso. En la práctica, la heurística suele quedar mucho más cerca del óptimo.
```

## LPT: los largos primero

El caso malo de Graham es que un trabajo largo llegue al final, cuando ya no se puede equilibrar. La heurística **LPT**, por *longest processing time*, ordena los trabajos de mayor a menor duración y después aplica Graham:

```python run
import heapq

def graham(duraciones, m):
    cargas = [(0, i) for i in range(m)]
    for d in duraciones:
        carga, i = heapq.heappop(cargas)
        heapq.heappush(cargas, (carga + d, i))
    return max(c for c, _ in cargas)

trabajos = [3, 8, 4, 9, 6, 2, 7]
print("LPT:", graham(sorted(trabajos, reverse=True), 3))
```

```output
LPT: 14
```

Con estos trabajos, el óptimo es 13, con las máquinas {9, 4}, {8, 3, 2} y {7, 6}: LPT queda a una unidad y Graham a cuatro. Con un argumento parecido al de Graham se prueba que LPT nunca pasa de 3/2 del óptimo. Si el trabajo que termina último es uno de los m primeros, está solo en su máquina y no pasa del óptimo. Si no, mide a lo más la mitad del óptimo, porque entre los m + 1 trabajos más largos hay dos que comparten máquina en cualquier solución. Con un análisis más fino se llega a 4/3. Ordenar cuesta O(n log n), así que LPT sigue siendo muy rápido.

```quiz
question: ¿Por qué LPT suele ser mejor que Graham con los trabajos en cualquier orden?
options:
  - Porque usa más máquinas
  - Porque los trabajos largos se asignan primero, y los cortos que quedan al final sirven para emparejar las cargas
  - Porque prueba todas las asignaciones posibles
answer: 1
explain: Un trabajo largo que llega al final puede caer en una máquina ya cargada y desequilibrar todo. Si los largos van primero, los últimos trabajos son cortos y solo pueden desequilibrar un poco.
```
