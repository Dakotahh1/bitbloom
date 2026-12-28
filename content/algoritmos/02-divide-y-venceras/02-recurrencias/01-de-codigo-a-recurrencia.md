---
title: De código a recurrencia
minutes: 14
---

Contar las operaciones de un algoritmo recursivo no se puede hacer sumando vueltas de ciclos, porque el trabajo está repartido entre llamadas. Lo que sí se puede es escribir una ecuación que describe ese trabajo en función de sí mismo: una **función de recurrencia**.

## Las dos partes de una recurrencia

Una recurrencia T(n) dice cuánto trabajo hace el algoritmo con una entrada de tamaño n, y tiene dos partes:

- el **caso base**: el costo cuando n es tan pequeño que no hay recursión, casi siempre una constante;
- el **caso recursivo**: el costo de las llamadas recursivas, escrito con T, más el trabajo que la llamada hace por su cuenta.

Para MergeSort:

T(n) = Θ(1) si n ≤ 1
T(n) = 2T(n/2) + Θ(n) si n > 1

El término 2T(n/2) corresponde a **resolver**: dos llamadas con la mitad de los datos. El Θ(n) corresponde a **dividir** y **combinar**: partir la lista y mezclar las dos mitades ordenadas.

## Leer cada término

La receta para escribir la recurrencia de un algoritmo de divide y vencerás:

1. Cuenta las llamadas recursivas y el tamaño de la entrada de cada una: cada llamada es un término T(tamaño).
2. Suma el costo de todo lo demás que hace la llamada: dividir, combinar, preparar los datos.
3. Escribe el caso base.

| Algoritmo | Recurrencia | De dónde sale |
| --- | --- | --- |
| Búsqueda binaria | T(n) = T(n/2) + Θ(1) | una llamada con la mitad; comparar con el medio |
| MergeSort | T(n) = 2T(n/2) + Θ(n) | dos mitades; mezclar |
| Subarreglo máximo | T(n) = 2T(n/2) + Θ(n) | dos mitades; el tramo que cruza |
| Multiplicación por mitades | T(n) = 4T(n/2) + Θ(n) | ac, ad, bc y bd; sumas de números grandes |
| Karatsuba | T(n) = 3T(n/2) + Θ(n) | ac, bd y (a + b)(c + d); sumas y restas |
| Quicksort, si el pivote deja 1/5 y 4/5 | T(n) = T(n/5) + T(4n/5) + Θ(n) | dos partes desiguales; la partición |
| Quicksort, si el pivote es el mínimo | T(n) = T(n − 1) + Θ(n) | una parte con todo menos el pivote |

Los términos se leen uno por uno. Una recurrencia como

T(n) = 2T(n/3) + T(n − 1) + n²

describe un algoritmo que hace dos llamadas con un tercio de los datos, una llamada con un dato menos, y además un trabajo cuadrático propio.

```pip
idea: Escribe un término por cada llamada que de verdad se ejecuta. Si la función elige entre dos, cuenta solo una.
question: "Una función tiene dos llamadas con la mitad: una en el `if` y otra en el `else`. ¿Cuántas cuenta su recurrencia?"
options:
  - Una
  - Dos
answer: 0
explain: En cada ejecución ocurre solo una. Es lo que pasa en la búsqueda binaria.
```

## Verla en el código

Este algoritmo cuenta cuántos elementos de una lista son pares, partiéndola en mitades. Para escribir su recurrencia no hace falta ejecutarlo, sino mirar su estructura:

```python run
def pares(a, lo, hi):
    if lo == hi:                                 # caso base: Θ(1)
        return 1 if a[lo] % 2 == 0 else 0
    medio = (lo + hi) // 2                       # dividir: Θ(1)
    return pares(a, lo, medio) + pares(a, medio + 1, hi)   # 2T(n/2) + Θ(1)

print(pares([3, 8, 6, 1, 4, 7, 2], 0, 6))
```

```output
4
```

Dos llamadas con la mitad y trabajo constante en cada una: T(n) = 2T(n/2) + Θ(1). Fíjate en que si la función recibiera sublistas copiadas con `a[:medio]` en vez de índices, la copia costaría Θ(n) y la recurrencia sería otra. Dividir no siempre es gratis.

```pip
idea: "Una línea corta puede esconder un ciclo: `sum`, `max`, `in` y los cortes de una lista recorren sus elementos."
```

```quiz
question: "Un algoritmo parte la entrada en cuatro cuartos, hace una llamada recursiva con tres de ellos y después recorre la entrada completa. ¿Cuál es su recurrencia?"
options:
  - T(n) = 3T(n/4) + Θ(n)
  - T(n) = 4T(n/4) + Θ(n)
  - T(n) = 3T(n) + Θ(n/4)
answer: 0
explain: Hay tres llamadas, cada una con un cuarto de los datos, así que el término recursivo es 3T(n/4). El recorrido completo es el Θ(n) de dividir y combinar.
```
