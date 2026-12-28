---
title: Memoización
minutes: 15
---

La recursión del tema anterior es correcta, pero resuelve los mismos subproblemas una y otra vez. El ejemplo más simple es Fibonacci:

```python run
llamadas = 0

def fib(n):
    global llamadas
    llamadas += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

for n in [10, 20, 25]:
    llamadas = 0
    print(n, fib(n), llamadas)
```

```output
10 55 177
20 6765 21891
25 75025 242785
```

El árbol de llamadas muestra el desperdicio: `fib(3)` se calcula dos veces, `fib(2)` tres, y el número de repeticiones crece igual que la propia sucesión.

```text
                 fib(5)
             /           \
         fib(4)          fib(3)
        /     \          /    \
    fib(3)   fib(2)   fib(2)  fib(1)
    /    \    /   \    /   \
fib(2) fib(1) ...
```

La **programación dinámica** sirve cuando un problema tiene dos propiedades: una recurrencia correcta, que en los problemas de optimización sale de la subestructura óptima, y **subproblemas superpuestos**, es decir, la recursión pide muchas veces los mismos subproblemas. MergeSort también es recursivo, pero cada mitad se ordena una sola vez: ahí no hay nada que reaprovechar, y por eso es dividir y vencer.

## Guardar lo que ya se calculó

**Memoizar** es guardar cada resultado la primera vez que se calcula y devolverlo directamente cuando se vuelve a pedir:

```python run
memo = {}
llamadas = 0

def fib(n):
    global llamadas
    llamadas += 1
    if n in memo:
        return memo[n]
    resultado = n if n < 2 else fib(n - 1) + fib(n - 2)
    memo[n] = resultado
    return resultado

print(fib(90), llamadas)
```

```output
2880067194370816120 179
```

Sin memoria, `fib(90)` haría más de nueve trillones de llamadas; con memoria, 179. Python trae esto hecho en `functools.cache`, que se pone sobre la función y guarda cada resultado según sus argumentos:

```python run
from functools import cache

precio = [0, 2, 5, 7, 10, 11, 14, 16, 20] + [2 * i + 4 for i in range(9, 201)]

@cache
def varilla(n):
    if n == 0:
        return 0
    return max(precio[i] + varilla(n - i) for i in range(1, n + 1))

print(varilla(8), varilla(200))
```

```output
20 500
```

Los argumentos tienen que poder usarse como claves de un diccionario: números, textos o tuplas, pero no listas. Por eso los datos que no cambian, como `precio`, quedan fuera de los argumentos.

```pip
idea: Memoizar no cambia la recurrencia. Solo agrega una pregunta al principio, «¿esto ya lo calculé?», y una anotación al final.
```

## Cuánto cuesta ahora

Con memoria, cada subproblema se calcula una sola vez. Entonces el tiempo es

```
cantidad de subproblemas × trabajo de cada uno
```

donde el trabajo de cada uno no cuenta lo que cuestan los subproblemas que usa, porque ya están calculados. La varilla tiene n + 1 subproblemas y cada uno revisa hasta n largos: O(n²), en vez de 2ⁿ.

```pip
idea: Para saber cuánto ayuda la memoria, cuenta cuántos valores distintos pueden tomar los argumentos.
question: Una función recibe i, que va de 1 a 100, y j, que va de 1 a 50. ¿Cuántos resultados guarda a lo más?
options:
  - "150"
  - "5000"
  - "2¹⁰⁰"
answer: 1
explain: "Uno por cada par distinto: 100 · 50."
```

## El límite de recursión, otra vez

La memoización no quita la recursión: `varilla(5000)` anida 5000 llamadas antes de llegar al caso base, y Python se detiene con `RecursionError`. Se puede subir el límite con `sys.setrecursionlimit`, pero con límites muy altos el intérprete puede caerse sin aviso. La próxima lección muestra cómo evitar la recursión por completo.

```quiz
question: ¿En cuál de estos algoritmos ayuda memoizar?
options:
  - MergeSort, porque es recursivo
  - El Fibonacci recursivo, porque pide los mismos valores muchas veces
  - La búsqueda binaria, porque divide el problema
answer: 1
explain: Memoizar solo ayuda si los subproblemas se repiten. MergeSort y la búsqueda binaria nunca piden dos veces el mismo subproblema; Fibonacci pide fib(n − 2) desde fib(n) y otra vez desde fib(n − 1).
```
