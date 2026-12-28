---
title: Potencias gigantes
difficulty: media
minutes: 12
tags:
  - exponenciación rápida
  - aritmética modular
summary: Calcula potencias con exponentes de hasta 10^18 usando el truco de elevar al cuadrado.
forbid:
  - potencia
hints:
  - 'Multiplicar n veces no termina con n = 10^18. Usa la idea de la lección: si n es par, aⁿ = (a^(n/2))².'
  - text: 'En la versión iterativa, mientras n > 0: si n es impar, multiplica el resultado por a; después eleva a al cuadrado y divide n por 2. Aplica % m en cada multiplicación.'
    after: 2
  - text: Con n = 0 la potencia es 1, pero si m = 1 el resto es 0. Partir con `resultado = 1 % m` cubre los dos casos.
    after: 3
tests:
  - in: |-
      3
      2 10 1000
      3 200 13
      7 0 5
    out: |
      24
      9
      1
  - in: |-
      2
      5 3 1
      0 0 7
    out: |
      0
      1
  - in: |-
      3
      2 1000000000000000000 1000000007
      999999999 999999999999999999 998244353
      123456789 987654321987654321 1000000000
    hidden: true
    out: |
      719476260
      992073075
      974933589
  - in: |-
      2
      10 18 1000000000
      1 1000000000000000000 2
    hidden: true
    out: |
      0
      1
---

Lee `k` y después `k` líneas, cada una con `a`, `n` y `m`. Para cada línea, muestra el resto de aⁿ dividido por `m`. Los valores cumplen 0 ≤ a < 10⁹, 0 ≤ n ≤ 10¹⁸ y 1 ≤ m ≤ 10⁹. Por convención, a⁰ = 1, también cuando a = 0.

Con la entrada:

```
3
2 10 1000
3 200 13
7 0 5
```

La salida es:

```output
24
9
1
```

Calcula las potencias con multiplicaciones: no se puede usar `pow` ni el operador `**`.

<!-- plantilla -->
```python
def potencia(a, n, m):
    # Devuelve a elevado a n, módulo m.
    return 0


k = int(input())
for _ in range(k):
    a, n, m = map(int, input().split())
    print(potencia(a, n, m))
```

<!-- solucion -->
```python
def potencia(a, n, m):
    resultado = 1 % m
    a %= m
    while n > 0:
        if n % 2 == 1:
            resultado = resultado * a % m
        a = a * a % m
        n //= 2
    return resultado


k = int(input())
for _ in range(k):
    a, n, m = map(int, input().split())
    print(potencia(a, n, m))
```

<!-- explicacion -->
El ciclo da una vuelta por cada bit de n, así que con n = 10¹⁸ son 60 vueltas en vez de un trillón de multiplicaciones. Mientras se ejecuta se mantiene una igualdad: resultado · aⁿ, con los valores de ese momento, es siempre la potencia pedida. Al final n vale 0 y queda solo el resultado.

Aplicar `% m` en cada paso mantiene los números menores que m², y eso es válido porque el resto de un producto depende solo de los restos de los factores.

<!-- pasos -->
1. El resultado parte en 1, tomado ya módulo m.
2. Mientras quede exponente, mira si es impar. Si lo es, multiplica el resultado por la base.
3. Eleva la base al cuadrado y divide el exponente por 2.
4. Toma el módulo después de cada multiplicación, para que los números no crezcan.

<!-- ojo -->
El exponente llega a 10^18. Multiplicar de a una vez no termina nunca.
