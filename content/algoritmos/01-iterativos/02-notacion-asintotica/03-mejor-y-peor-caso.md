---
title: Mejor caso, peor caso y Euclides
minutes: 14
---

Para analizar un algoritmo hay que preguntarse qué entradas lo hacen trabajar menos y cuáles lo hacen trabajar más. Encontrar esas entradas es parte del análisis, y a veces es lo más interesante.

## Buscar los casos extremos

Para InsertionSort ya los conoces: la lista ordenada es el mejor caso y la lista al revés, el peor. Pero no siempre son tan evidentes. Este algoritmo cuenta los elementos que son mayores que todos los anteriores:

```python run
def records(a):
    cuenta = 0
    mayor = None
    for x in a:
        if mayor is None or x > mayor:
            mayor = x
            cuenta += 1
    return cuenta

print(records([1, 2, 3, 4, 5]), records([5, 4, 3, 2, 1]), records([3, 1, 4, 1, 5]))
```

```output
5 1 3
```

Recorrer la lista es siempre Θ(n), pero la cantidad de actualizaciones de `mayor` va de 1 a n según el orden. Si el análisis cuenta asignaciones en vez de vueltas, el mejor y el peor caso son distintos.

```pip
idea: Para encontrar el peor caso, pregúntate qué entrada obliga al algoritmo a hacer lo máximo en cada paso.
question: Un programa compara todos los pares hasta encontrar dos números iguales. ¿Cuál es su peor caso?
options:
  - Que todos sean iguales
  - Que no haya ninguno repetido
  - Que los iguales estén al comienzo
answer: 1
explain: "Sin repetidos, nunca se detiene antes: compara todos los pares."
```

## Euclides: el mejor caso

En el algoritmo de Euclides, el mejor caso es que `b` divida a `a`: termina en un paso. Por ejemplo, mcd(1000, 10) o mcd(7, 7). Eso es Ω(1).

## Euclides: el peor caso

Para encontrar el peor caso, conviene preguntarse qué pares hacen avanzar lo menos posible a Euclides. Avanza poco cuando el cociente es 1, es decir, cuando `a` es menos que el doble de `b`. Si todos los cocientes son 1, cada paso es a = b + resto, la misma regla que genera los números de Fibonacci:

```python run
def pasos(a, b):
    p = 0
    while b != 0:
        a, b = b, a % b
        p += 1
    return p

fib = [1, 1]
while len(fib) < 32:
    fib.append(fib[-1] + fib[-2])

for k in [10, 20, 30]:
    a, b = fib[k + 1], fib[k]
    print(f"({a}, {b}): {pasos(a, b)} pasos")
print(f"(1000000, 999999): {pasos(1000000, 999999)} pasos")
```

```output
(144, 89): 10 pasos
(17711, 10946): 20 pasos
(2178309, 1346269): 30 pasos
(1000000, 999999): 2 pasos
```

Dos números de Fibonacci consecutivos son el peor caso. Un resultado clásico (el teorema de Lamé) dice que si Euclides necesita k pasos, entonces b es al menos el (k + 1)-ésimo número de Fibonacci. Como los números de Fibonacci crecen como φᵏ, con φ ≈ 1,618, la cantidad de pasos es a lo más proporcional a log b.

Con la convención del curso, Euclides es **O(log b)** y **Ω(1)**.

```pip
idea: Los peores casos casi nunca salen probando al azar. Hay que construirlos, mirando qué hace avanzar poco al algoritmo.
```

## ¿Y el caso promedio?

Entre el mejor y el peor caso está el **caso promedio**: el costo esperado cuando la entrada se elige al azar. Es más difícil de calcular porque exige decir qué significa «al azar», y por eso en este curso se usa poco. Pero no hay que olvidarlo: Quicksort tiene un peor caso O(n²) y aun así es de los ordenamientos más usados, porque en promedio es O(n log n).

```quiz
question: ¿Por qué los números de Fibonacci consecutivos son el peor caso de Euclides?
options:
  - Porque son primos
  - Porque cada división tiene cociente 1, así que los números bajan lo más lento posible
  - Porque son números muy grandes
answer: 1
explain: Con cociente 1 cada paso le resta b a a, la reducción más pequeña posible. Esa secuencia de restas, recorrida al revés, es exactamente la regla de Fibonacci.
```
