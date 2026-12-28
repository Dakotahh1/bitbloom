---
title: Dividir, resolver y combinar
minutes: 15
---

Los algoritmos del módulo anterior avanzaban de a un paso: un elemento por vuelta. **Divide y vencerás** es otra forma de pensar: partir el problema en problemas más pequeños del mismo tipo, resolverlos y armar con sus soluciones la solución del problema completo.

## Las tres etapas

1. **Dividir:** partir la instancia en subinstancias más pequeñas del mismo problema.
2. **Resolver:** resolver cada subinstancia de la misma forma, es decir, recursivamente. Cuando una es tan pequeña que la respuesta es evidente, se resuelve directo: ese es el **caso base**.
3. **Combinar:** juntar las soluciones de las subinstancias para obtener la solución de la instancia original.

## MergeSort

MergeSort ordena una lista así: la divide en dos mitades, ordena cada mitad recursivamente y mezcla las dos mitades ordenadas.

```python run
def merge(izq, der):
    resultado = []
    i = j = 0
    while i < len(izq) and j < len(der):
        if izq[i] <= der[j]:
            resultado.append(izq[i])
            i += 1
        else:
            resultado.append(der[j])
            j += 1
    resultado.extend(izq[i:])
    resultado.extend(der[j:])
    return resultado


def merge_sort(a, nivel=0):
    if len(a) <= 1:
        return a
    medio = len(a) // 2
    izq = merge_sort(a[:medio], nivel + 1)
    der = merge_sort(a[medio:], nivel + 1)
    mezcla = merge(izq, der)
    print("  " * nivel + f"{izq} + {der} -> {mezcla}")
    return mezcla


merge_sort([38, 27, 43, 3, 9, 82, 10])
```

```output
    [27] + [43] -> [27, 43]
  [38] + [27, 43] -> [27, 38, 43]
    [3] + [9] -> [3, 9]
    [82] + [10] -> [10, 82]
  [3, 9] + [10, 82] -> [3, 9, 10, 82]
[27, 38, 43] + [3, 9, 10, 82] -> [3, 9, 10, 27, 38, 43, 82]
```

Cada línea es una mezcla, con más sangría mientras más profunda es la llamada. Las mezclas de listas pequeñas aparecen primero, porque cada llamada mezcla recién cuando sus dos mitades volvieron ordenadas, y la última línea es la mezcla final.

| Etapa | En MergeSort | Costo |
| --- | --- | --- |
| Dividir | partir la lista por la mitad | O(n) por las copias, O(1) con índices |
| Resolver | ordenar cada mitad recursivamente | dos subproblemas de tamaño n/2 |
| Combinar | mezclar dos listas ordenadas | O(n) |

Mezclar es barato porque las dos listas ya vienen ordenadas: el menor de todos está al principio de una de ellas, así que basta comparar los dos primeros, sacar el menor y repetir.

```pip
idea: "Para diseñar con divide y vencerás, empieza por el final: si ya tuvieras resueltas las dos mitades, ¿cómo armarías la respuesta?"
question: Buscas el mayor de una lista con divide y vencerás. ¿Cómo combinas las dos mitades?
options:
  - Comparas los dos mayores
  - Sumas los dos mayores
  - Vuelves a buscar en toda la lista
answer: 0
explain: El mayor de la lista es uno de los dos. Combinar cuesta una sola comparación.
```

## Cómo explicar un algoritmo recursivo

Al explicar un algoritmo de divide y vencerás es tentador seguir cada llamada recursiva, pero eso no escala: MergeSort con mil elementos hace casi dos mil llamadas. La forma correcta es **confiar en la recursión**:

- Supón que las llamadas recursivas resuelven bien sus subinstancias (si son más pequeñas, eso se puede demostrar, como verás en la próxima lección).
- Explica solo qué hace la división y por qué la combinación arma una solución correcta a partir de soluciones correctas.
- Revisa aparte los casos base.

Si todavía no estás seguro, sigue a mano los tamaños más pequeños: 0, 1, 2 y 3. Casi todos los errores de un algoritmo recursivo aparecen ahí.

```pip
idea: Al leer una función recursiva, no entres en la llamada. Anota qué devuelve y sigue leyendo.
```

```quiz
question: En MergeSort, ¿qué etapa hace el trabajo de verdad de ordenar?
options:
  - Dividir, porque separa los elementos
  - Combinar, porque al mezclar deja los elementos en orden
  - Ninguna, ordenar ocurre en el caso base
answer: 1
explain: Dividir solo parte la lista por la mitad, sin mirar los valores. El orden aparece al mezclar, cuando se comparan los elementos de las dos mitades.
```
