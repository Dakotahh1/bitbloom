---
title: Fibonacci a lo grande
difficulty: media
minutes: 18
tags:
  - divide y vencerás
  - matrices
  - aritmética modular
summary: Calcula números de Fibonacci con índices de hasta 10^18 reduciendo el problema a la mitad en cada paso.
hints:
  - La matriz M = [[1, 1], [1, 0]] cumple que Mⁿ = [[F(n+1), F(n)], [F(n), F(n−1)]]. Calcular Mⁿ es una potencia, y una potencia se puede calcular elevando al cuadrado.
  - text: 'Escribe una función que multiplique dos matrices de 2 × 2 módulo 10⁹ + 7, y úsala en la potencia rápida del primer tema: si n es par, Mⁿ = (M^(n/2))².'
    after: 2
  - text: 'Otra forma, sin matrices: F(2k) = F(k) · (2F(k+1) − F(k)) y F(2k+1) = F(k)² + F(k+1)². Una función recursiva que devuelva el par (F(k), F(k+1)) también divide n por 2 en cada llamada.'
    after: 3
tests:
  - in: |-
      4
      0
      1
      10
      50
    out: |
      F(0) = 0
      F(1) = 1
      F(10) = 55
      F(50) = 586268941
  - in: |-
      2
      2
      100
    out: |
      F(2) = 1
      F(100) = 687995182
  - in: |-
      3
      1000000000000000000
      999999999999999999
      123456789123456789
    hidden: true
    out: |
      F(1000000000000000000) = 209783453
      F(999999999999999999) = 470273943
      F(123456789123456789) = 210677523
  - in: |-
      2
      1000006
      2000016
    hidden: true
    out: |
      F(1000006) = 865661578
      F(2000016) = 143854827
---

Los números de Fibonacci son F(0) = 0, F(1) = 1 y F(n) = F(n − 1) + F(n − 2). Lee cuántos valores vienen y después cada `n`, con `n` hasta 10¹⁸, y muestra F(n) módulo 1 000 000 007.

Con la entrada:

```
4
0
1
10
50
```

La salida es:

```output
F(0) = 0
F(1) = 1
F(10) = 55
F(50) = 586268941
```

Sumar los términos uno por uno da un trillón de vueltas para n = 10¹⁸.

<!-- plantilla -->
```python
MOD = 1_000_000_007

q = int(input())
for _ in range(q):
    n = int(input())
```

<!-- solucion -->
```python
MOD = 1_000_000_007


def fib(n):
    """Devuelve el par (F(n), F(n + 1)) módulo MOD."""
    if n == 0:
        return 0, 1
    a, b = fib(n // 2)          # a = F(k), b = F(k + 1), con k = n // 2
    c = a * (2 * b - a) % MOD   # F(2k)
    d = (a * a + b * b) % MOD   # F(2k + 1)
    if n % 2 == 0:
        return c, d
    return d, (c + d) % MOD


q = int(input())
for _ in range(q):
    n = int(input())
    print(f"F({n}) = {fib(n)[0]}")
```

<!-- explicacion -->
La solución usa las fórmulas de duplicación: conociendo F(k) y F(k + 1) se obtienen F(2k) y F(2k + 1) con unas pocas multiplicaciones. Cada llamada reduce n a la mitad, así que con n = 10¹⁸ hay unas 60 llamadas. Esta forma de divide y vencerás, con un solo subproblema, a veces se llama **reducir y vencerás**, como la búsqueda binaria.

La versión con matrices es la misma idea con otra notación: Mⁿ con M = [[1, 1], [1, 0]] contiene F(n), y la potencia rápida la calcula en O(log n) multiplicaciones de matrices.

<!-- pasos -->
1. Busca cómo llegar a n desde su mitad. Con k la mitad de n, los valores F(k) y F(k + 1) bastan para calcular los de 2k y 2k + 1.
2. F(2k) es F(k) por la resta entre el doble de F(k + 1) y F(k). F(2k + 1) es la suma de los cuadrados de los dos.
3. Haz una función que devuelva el par: el de n y el siguiente. El caso base es n = 0.
4. Si n es par, ese par ya sirve. Si es impar, avanza uno más con la definición.
5. Toma el módulo después de cada operación.

<!-- ojo -->
La cuenta parte en F(0), que vale 0, y no en F(1).

<!-- pregunta -->
```quiz
question: ¿Cuánto vale F(6)?
options:
  - "5"
  - "8"
  - "13"
answer: 1
explain: La lista desde F(0) es 0 1 1 2 3 5 8.
```
