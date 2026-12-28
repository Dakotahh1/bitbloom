---
title: P, NP y los problemas difíciles
minutes: 16
---

Hasta ahora, cada problema del curso tuvo un algoritmo eficiente: ordenar, buscar caminos, comparar secuencias. Pero hay problemas, muy comunes en la práctica, para los que nadie conoce un algoritmo que funcione en tiempo razonable: armar horarios sin choques, repartir rutas de reparto, decidir dónde instalar bases de emergencia, empacar cajas. Esta lección da el vocabulario para hablar de ellos.

## Problemas de decisión

Para comparar problemas conviene mirar su versión de **decisión**, la que se responde con sí o no. Todo problema de optimización tiene una: en vez de «¿cuál es el mayor valor que cabe en la mochila?», se pregunta «¿se puede lograr un valor de al menos k?». Si se resuelve la versión de optimización, la de decisión sale gratis, y casi siempre vale también al revés, probando distintos valores de k.

## Las clases P y NP

- **P** es la clase de los problemas de decisión que se resuelven en tiempo polinomial, O(nᵏ) para algún k fijo. Ordenar, el camino más corto y la LCS están en P.
- **NP** es la clase de los problemas en que una respuesta «sí» se puede **verificar** en tiempo polinomial, si alguien entrega una prueba, llamada **certificado**.

Para saber si un sudoku tiene solución, buscarla puede costar mucho; pero si alguien entrega el tablero lleno, revisar que no se repita ningún número en filas, columnas y cajas es rapidísimo. El tablero lleno es el certificado. Lo mismo pasa con un subconjunto de números que suma un valor dado, o con un recorrido que visita todas las ciudades: comprobar es fácil, encontrar parece difícil.

```pip
idea: Un certificado es lo que le mostrarías a alguien para convencerlo de que la respuesta es sí, sin que tenga que buscar nada.
question: Dices que un grafo tiene un camino del nodo 0 al 9. ¿Qué sirve como certificado?
options:
  - La cantidad de arcos del grafo
  - La lista de nodos de ese camino
  - El nodo con más vecinos
answer: 1
explain: Con la lista, basta revisar que exista cada arco.
```

```python run
from itertools import combinations

numeros = [41, 34, 21, 20, 8, 7, 7, 4, 3, 3]
meta = 50

certificado = [21, 8, 7, 7, 4, 3]
print("verificar:", sum(certificado) == meta)       # una suma: O(n)

revisados = 0
for k in range(len(numeros) + 1):
    for sub in combinations(numeros, k):
        revisados += 1
        if sum(sub) == meta:
            print("encontrado:", sub, "después de revisar", revisados, "subconjuntos")
            break
    else:
        continue
    break
```

```output
verificar: True
encontrado: (21, 8, 7, 7, 4, 3) después de revisar 836 subconjuntos
```

Todo problema de P está en NP: si se puede resolver rápido, también se puede verificar rápido, resolviéndolo. La gran pregunta abierta de la computación es si **P = NP**: si todo lo que se verifica rápido también se puede resolver rápido. Casi todos creen que no, pero nadie lo ha demostrado.

## NP-completo y NP-hard

- Un problema es **NP-hard** si es al menos tan difícil como todos los problemas de NP: si se resolviera rápido, todos los de NP se resolverían rápido.
- Es **NP-completo** si además está en NP.

La satisfacibilidad de fórmulas lógicas, el conjunto independiente máximo, el ciclo hamiltoniano, la suma de subconjuntos y la versión de decisión de la mochila y del vendedor viajero son NP-completos. Sus versiones de optimización son NP-hard. La herramienta para mostrar que un problema es tan difícil como otro es la **reducción**, el tema de la próxima lección.

## Qué significa en la práctica

Para un problema NP-hard no se conoce ningún algoritmo polinomial, y los algoritmos exactos conocidos son exponenciales. La diferencia es brutal:

| n | n³ | 2ⁿ |
| --- | --- | --- |
| 20 | 8000 | un millón |
| 40 | 64 000 | un billón |
| 60 | 216 000 | un trillón |
| 80 | 512 000 | un cuatrillón |

Con mil millones de operaciones por segundo, 2⁸⁰ tarda decenas de millones de años. Por eso, frente a un problema NP-hard se usan algoritmos exactos solo si la instancia es pequeña, y para las grandes se usan **heurísticas**: algoritmos rápidos que entregan buenas soluciones sin garantizar la óptima. Los dos últimos temas del curso tratan sobre ellas.

```pip
idea: Cada dato que agregas duplica 2ⁿ. Un computador mil veces más rápido apenas alcanza para unos 10 datos más.
question: Un programa revisa 2ⁿ casos y tarda 1 segundo con n = 30. ¿Cuánto tarda, más o menos, con n = 40?
options:
  - "10 segundos"
  - "17 minutos"
  - "3 días"
answer: 1
explain: "Son 10 datos más, y cada uno duplica el trabajo: 1024 veces."
```

```quiz
question: ¿Qué significa que un problema esté en NP?
options:
  - Que no se puede resolver en tiempo polinomial
  - Que, si la respuesta es sí, existe un certificado que se puede verificar en tiempo polinomial
  - Que es un problema de optimización
answer: 1
explain: NP no significa «no polinomial». Todos los problemas de P están en NP. Lo que define a NP es que una respuesta afirmativa se puede comprobar rápido con la prueba adecuada.
```
