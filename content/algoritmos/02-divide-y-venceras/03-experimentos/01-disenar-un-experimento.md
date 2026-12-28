---
title: Diseñar un experimento
minutes: 15
---

El análisis asintótico dice cómo crece el costo de un algoritmo, pero deja cosas fuera: las constantes, el lenguaje, la memoria caché, el tipo de datos que llega en la práctica. Para saber cuál de dos algoritmos conviene usar hay que complementar la teoría con **experimentos**. Y un experimento mal diseñado puede convencerte de algo falso.

## Partir por una hipótesis

Un experimento responde una pregunta concreta. «Ver cuál es más rápido» no es una pregunta; esto sí:

> MergeSort es más rápido que InsertionSort para listas aleatorias desde unos 100 elementos, pero InsertionSort gana con listas casi ordenadas de cualquier tamaño.

Una buena hipótesis se puede verificar o refutar con datos, y dice para qué entradas vale. Escribirla antes de medir evita el error de mirar los resultados y después inventar la explicación.

También hay que comparar cosas comparables: las dos implementaciones en el mismo lenguaje, con el mismo cuidado, leyendo los datos de la misma forma. Comparar un algoritmo propio contra `sorted`, escrito en C dentro de Python, mide el lenguaje y no el algoritmo.

```pip
idea: Si puedes cambiar la pregunta después de ver los datos, siempre vas a tener razón. Por eso la hipótesis se escribe antes.
question: ¿Cuál es una buena hipótesis?
options:
  - Quicksort es mejor
  - Quicksort supera a MergeSort con listas aleatorias de más de 1000 elementos
  - Quiero saber cuál es más rápido
answer: 1
explain: Dice qué se compara, con qué entradas y desde qué tamaño, y los datos pueden desmentirla.
```

## La receta de casos de prueba

| Qué incluir | Por qué |
| --- | --- |
| El mejor, el peor y el caso promedio | El análisis los distingue; el experimento tiene que mostrarlos |
| Entradas que rompen los supuestos | Datos ordenados, claves que chocan en una tabla hash, pesos negativos |
| Tamaños extremos | n = 0 y n = 1 para la correctitud; una serie que se duplica (1000, 2000, 4000…) para el crecimiento |
| Escenarios realistas | Los datos que el programa va a recibir de verdad |
| Semillas registradas | Para que cualquiera pueda repetir el experimento con los mismos datos |

## Casos de borde según el problema

- **Ordenamiento:** listas ordenadas, al revés, aleatorias, con muchos repetidos y casi ordenadas. Un Quicksort que usa el primer elemento como pivote cae a O(n²) con una lista ya ordenada.
- **Búsqueda:** el valor al principio, al medio, al final o ausente; listas pequeñas, donde la búsqueda lineal puede ganar; listas con repetidos.
- **Tablas hash contra árboles de búsqueda:** claves insertadas en orden, que convierten un árbol sin balancear en una lista; muchas colisiones; distintas mezclas de inserciones y búsquedas.
- **Grafos:** dispersos y densos, una línea, una estrella, varios componentes desconectados.
- **Texto:** patrones que casi coinciden muchas veces, como buscar «aaaab» en «aaaaaaaa…a».

```pip
idea: Los mejores casos de prueba buscan que tu algoritmo falle o se demore. Los que siempre salen bien no enseñan nada.
```

## Datos reproducibles

Generar los casos con una semilla fija permite repetir el experimento exactamente:

```python run
import random

def caso(tipo, n, semilla):
    rng = random.Random(semilla)
    if tipo == "ordenado":
        return list(range(n))
    if tipo == "inverso":
        return list(range(n, 0, -1))
    if tipo == "repetidos":
        return [rng.randrange(5) for _ in range(n)]
    return [rng.randrange(1000) for _ in range(n)]

for tipo in ["ordenado", "inverso", "repetidos", "aleatorio"]:
    print(tipo, caso(tipo, 8, 42))
```

```output
ordenado [0, 1, 2, 3, 4, 5, 6, 7]
inverso [8, 7, 6, 5, 4, 3, 2, 1]
repetidos [0, 0, 2, 1, 1, 1, 0, 4]
aleatorio [654, 114, 25, 759, 281, 250, 228, 142]
```

`random.Random(semilla)` crea un generador propio: otra parte del programa que use `random` no cambia la secuencia. Anota la semilla en el informe junto con los resultados.

```quiz
question: Quieres comparar dos algoritmos de búsqueda. ¿Qué conjunto de casos es mejor?
options:
  - Mil búsquedas de valores elegidos al azar en una lista de un millón
  - Búsquedas de valores al principio, al medio, al final y ausentes, en listas de varios tamaños, con la semilla anotada
  - Una sola búsqueda en una lista muy grande, repetida muchas veces
answer: 1
explain: La posición del valor buscado cambia el costo de la búsqueda lineal de 1 a n. Si no separas los casos, el promedio esconde justamente en qué situación gana cada algoritmo.
```
