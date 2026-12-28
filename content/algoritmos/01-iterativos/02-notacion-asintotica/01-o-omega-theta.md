---
title: O, Ω y Θ
minutes: 14
---

En el tema anterior usaste la receta de la O grande: contar operaciones, quedarse con el término dominante y botar la constante. Ahora toca la definición que hay detrás de la receta, y sus dos compañeras.

## La O grande es una cota superior

Decimos que f(n) = O(g(n)) si existen dos constantes positivas, c y n₀, tales que

f(n) ≤ c · g(n) para todo n ≥ n₀.

En palabras: desde cierto tamaño en adelante, f nunca supera a g multiplicada por una constante. Las constantes c y n₀ se llaman **testigos**: si encuentras un par que funciona, demostraste la cota.

Tomemos f(n) = 3n² + 10n + 5. Para probar que es O(n²) con c = 4 hay que encontrar desde dónde 3n² + 10n + 5 ≤ 4n², es decir, desde dónde n² ≥ 10n + 5. Eso ocurre desde n = 11:

```python run
def f(n):
    return 3 * n * n + 10 * n + 5

for n in [5, 10, 11, 12, 100, 1000]:
    print(n, f(n) <= 4 * n * n)
```

```output
5 False
10 False
11 True
12 True
100 True
1000 True
```

Los testigos no son únicos. Con c = 18 basta n₀ = 1, porque 3n² + 10n + 5 ≤ 3n² + 10n² + 5n² para todo n ≥ 1. Cualquier par válido sirve.

```pip
idea: La O grande no mira los n chicos. Lo que pase antes de n₀ da lo mismo, siempre que después la cota se cumpla para todos.
question: ¿Es cierto que 100n = O(n²)?
options:
  - Sí
  - No, porque con n = 10 es mayor
answer: 0
explain: "Con c = 1 y n₀ = 100 se cumple: desde ahí, 100n nunca supera a n²."
```

> [!NOTE]
> Probar algunos valores no demuestra la cota, porque la definición habla de **todos** los n ≥ n₀. El programa de arriba solo ilustra. La demostración es el razonamiento algebraico: n² − 10n − 5 ≥ 0 desde n = 11, porque n(n − 10) ≥ 11 > 5.

## Ω es una cota inferior y Θ, una ajustada

- f(n) = **Ω(g(n))** si existen c > 0 y n₀ tales que f(n) ≥ c · g(n) para todo n ≥ n₀. La función crece **al menos** como g.
- f(n) = **Θ(g(n))** si es O(g(n)) y también Ω(g(n)). Crece **exactamente** como g, salvo constantes.

Para f(n) = 3n² + 10n + 5 vale Ω(n²) con c = 3 y n₀ = 1, así que f(n) = Θ(n²).

Fíjate en que la O es solo un techo: también es cierto que 3n² + 10n + 5 = O(n³), aunque esa cota sea poco informativa. Por eso, cuando se puede, conviene dar la cota más ajustada.

```pip
idea: O es un techo y Ω es un piso. Cuando el techo y el piso crecen igual, se escribe Θ.
```

```quiz
question: "¿Cuál de estas afirmaciones es falsa?"
options:
  - 5n + 3 = O(n²)
  - n² = O(5n + 3)
  - 5n + 3 = Θ(n)
answer: 1
explain: n² termina superando a c · (5n + 3) para cualquier constante c, así que no está acotada por arriba por una función lineal. Las otras dos son verdaderas; la primera es solo una cota holgada.
```

## La convención de este curso

Un algoritmo no tiene una sola función de costo: InsertionSort hace n − 1 comparaciones con una lista ordenada y n(n − 1)/2 con una al revés. Para hablar del algoritmo completo, en este curso usamos esta convención:

| Notación | Describe |
| --- | --- |
| O | el peor caso: el algoritmo nunca tarda más que esto |
| Ω | el mejor caso: el algoritmo nunca tarda menos que esto |
| Θ | cuando el mejor y el peor caso crecen igual |

Con ella, InsertionSort es **O(n²)** y **Ω(n)**, y no tiene una cota Θ que valga para todas las entradas. En cambio, sumar los elementos de una lista es Θ(n): siempre recorre todo.

```quiz
question: Un algoritmo revisa una lista hasta encontrar un cero; si no hay, la recorre entera. ¿Cómo se describe con la convención del curso?
options:
  - O(n) y Ω(1)
  - Θ(n)
  - O(1) y Ω(n)
answer: 0
explain: En el peor caso no hay ceros y recorre los n elementos, O(n). En el mejor, el primero es cero y termina de inmediato, Ω(1). Como no coinciden, no hay Θ.
```
