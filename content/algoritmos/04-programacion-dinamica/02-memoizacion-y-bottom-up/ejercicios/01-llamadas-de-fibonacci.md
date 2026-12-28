---
title: Contar llamadas sin hacerlas
difficulty: facil
minutes: 14
tags:
  - programación dinámica
  - memoización
  - Fibonacci
summary: Calcula cuántas llamadas haría el Fibonacci recursivo con y sin memoria, sin ejecutar las llamadas.
hints:
  - 'Las llamadas sin memoria cumplen su propia recurrencia: C(n) = 1 + C(n − 1) + C(n − 2), con C(0) = C(1) = 1. Calcúlala con una tabla, no con la recursión que cuenta.'
  - text: Con memoria, cada valor de 2 a n se calcula una vez y pide dos valores más; simula la función memoizada contando sus llamadas, o busca la fórmula.
    after: 2
tests:
  - in: |-
      4
      5
      10
      30
      90
    out: |
      fib(5) = 5: 15 llamadas sin memoria, 9 con memoria
      fib(10) = 55: 177 llamadas sin memoria, 19 con memoria
      fib(30) = 832040: 2692537 llamadas sin memoria, 59 con memoria
      fib(90) = 2880067194370816120: 9320093220751060617 llamadas sin memoria, 179 con memoria
  - in: |-
      2
      0
      1
    out: |
      fib(0) = 0: 1 llamadas sin memoria, 1 con memoria
      fib(1) = 1: 1 llamadas sin memoria, 1 con memoria
  - in: |-
      3
      2
      3
      60
    hidden: true
    out: |
      fib(2) = 1: 3 llamadas sin memoria, 3 con memoria
      fib(3) = 2: 5 llamadas sin memoria, 5 con memoria
      fib(60) = 1548008755920: 5009461563921 llamadas sin memoria, 119 con memoria
  - in: |-
      1
      75
    hidden: true
    out: |
      fib(75) = 2111485077978050: 6832909245813413 llamadas sin memoria, 149 con memoria
---

El Fibonacci recursivo es `fib(n) = fib(n - 1) + fib(n - 2)`, con `fib(0) = 0` y `fib(1) = 1`. Cada vez que se invoca la función cuenta como una llamada, también en la versión con memoria cuando la respuesta ya estaba guardada.

La primera línea trae la cantidad de consultas, y después viene un `n` por línea, entre 0 y 90. Para cada uno, muestra `fib(n)`, cuántas llamadas hace la versión sin memoria y cuántas la versión con memoria, empezando cada consulta con la memoria vacía. Con la entrada:

```
4
5
10
30
90
```

La salida es:

```output
fib(5) = 5: 15 llamadas sin memoria, 9 con memoria
fib(10) = 55: 177 llamadas sin memoria, 19 con memoria
fib(30) = 832040: 2692537 llamadas sin memoria, 59 con memoria
fib(90) = 2880067194370816120: 9320093220751060617 llamadas sin memoria, 179 con memoria
```

Sin memoria, `fib(90)` haría más de nueve trillones de llamadas: no se pueden hacer para contarlas.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    n = int(input())
```

<!-- solucion -->
```python
fib = [0, 1] + [0] * 89
sin_memo = [1, 1] + [0] * 89
for k in range(2, 91):
    fib[k] = fib[k - 1] + fib[k - 2]
    sin_memo[k] = 1 + sin_memo[k - 1] + sin_memo[k - 2]


def con_memo(n):
    memo = {}
    llamadas = 0

    def f(k):
        nonlocal llamadas
        llamadas += 1
        if k in memo:
            return memo[k]
        memo[k] = k if k < 2 else f(k - 1) + f(k - 2)
        return memo[k]

    f(n)
    return llamadas


q = int(input())
for _ in range(q):
    n = int(input())
    print(f"fib({n}) = {fib[n]}: {sin_memo[n]} llamadas sin memoria, {con_memo(n)} con memoria")
```

<!-- explicacion -->
La cantidad de llamadas sin memoria es otra recurrencia: una por la llamada misma, más las que hacen las dos llamadas internas. Su solución es C(n) = 2 · fib(n + 1) − 1, así que crece igual de rápido que la sucesión, cerca de 1,6ⁿ. Calcularla con una tabla cuesta O(n).

Con memoria, fib(k) se calcula una sola vez para cada k, y la segunda llamada a cada valor encuentra la respuesta guardada: son 2n − 1 llamadas para n ≥ 1. De exponencial a lineal, con un diccionario.

<!-- pasos -->
1. Calcula los valores de Fibonacci en una lista, de menor a mayor.
2. Las llamadas sin memoria siguen una recurrencia parecida: las de los dos anteriores, más la propia.
3. Para 0 y para 1 hay una sola llamada.
4. La versión con memoria sí la puedes escribir y ejecutar. Suma uno cada vez que se invoca.
5. Vacía la memoria antes de cada consulta.

<!-- ojo -->
Con memoria también cuenta la llamada que encuentra la respuesta guardada.

<!-- pregunta -->
```quiz
question: ¿Cuántas llamadas hace fib(3) sin memoria?
options:
  - "3"
  - "5"
  - "8"
answer: 1
explain: Se invocan fib(3), fib(2), fib(0) y dos veces fib(1).
```
