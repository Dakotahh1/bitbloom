---
title: Órdenes de crecimiento
minutes: 12
---

Saber que un algoritmo es O(n log n) y otro O(n²) solo sirve si tienes intuición de qué tan distintas son esas funciones. Esta lección arma esa intuición.

## La escalera de funciones

Estas son las clases que más aparecen, de la que crece más lento a la que crece más rápido:

1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!

```python run
import math

print(f"{'n':>6} {'log n':>6} {'n log n':>9} {'n²':>9} {'2ⁿ (dígitos)':>13}")
for n in [10, 100, 1000, 10000]:
    print(f"{n:>6} {math.log2(n):>6.1f} {n * math.log2(n):>9.0f} {n * n:>9} {len(str(2 ** n)):>13}")
```

```output
     n  log n   n log n        n²  2ⁿ (dígitos)
    10    3.3        33       100             4
   100    6.6       664     10000            31
  1000   10.0      9966   1000000           302
 10000   13.3    132877 100000000          3011
```

Con n = 10 000, n² ya es cien millones, y 2ⁿ es un número de más de tres mil dígitos. Ningún computador va a dar 2¹⁰⁰⁰⁰ pasos.

## Lo que cabe en un segundo

Python ejecuta del orden de diez millones de operaciones simples por segundo (un programa en C, unas cien veces más). Con esa cifra se puede estimar qué tamaño de entrada alcanza a procesar cada clase en un segundo:

| Clase | n que alcanza en ~1 segundo |
| --- | --- |
| O(log n) | cualquiera |
| O(n) | unos 10 millones |
| O(n log n) | unos 500 mil |
| O(n²) | unos 3 mil |
| O(n³) | unos 200 |
| O(2ⁿ) | unos 23 |
| O(n!) | unos 10 |

Esta tabla es la primera herramienta para elegir un algoritmo: si el problema trae n = 100 000, un algoritmo O(n²) no sirve, por bien programado que esté.

```pip
idea: Mira el límite de n antes de programar. Casi siempre te dice qué clase de algoritmo hace falta.
question: Un enunciado dice que n llega a 200 000. ¿Qué clase alcanza en pocos segundos?
options:
  - O(n log n)
  - O(n²)
  - O(n³)
answer: 0
explain: "n log n son unos 3,5 millones de operaciones. n² son 40 000 millones: más de una hora."
```

## Tres reglas para comparar

- **Las constantes no cambian la clase.** 100n sigue siendo O(n), y para n mayor que 10 000 ya es menor que n²/100.
- **La base del logaritmo no importa.** log₂ n y log₁₀ n difieren en una constante (log₂ n ≈ 3,32 · log₁₀ n), así que se escribe solo log n.
- **Cualquier potencia le gana a cualquier logaritmo, y cualquier exponencial a cualquier potencia.** n^0.1 termina superando a (log n)¹⁰, y 1,01ⁿ termina superando a n¹⁰⁰, aunque en ambos casos haya que esperar a valores de n enormes.

```pip
idea: Para comparar dos funciones, divide una por la otra. Si el resultado crece sin parar, la de arriba crece más rápido.
```

```quiz
question: Ordena de menor a mayor crecimiento estas funciones. ¿Qué opción es correcta?
options:
  - n log n < n^1,5 < n² < 2ⁿ
  - n^1,5 < n log n < n² < 2ⁿ
  - n log n < n² < n^1,5 < 2ⁿ
answer: 0
explain: n^1,5 = n · √n, y √n crece más rápido que log n. Por eso n log n < n^1,5 < n².
```

```quiz
question: Un problema trae n = 2000. ¿Qué algoritmo conviene descartar sin probarlo?
options:
  - Uno O(n²)
  - Uno O(n log n)
  - Uno O(2ⁿ)
answer: 2
explain: 2²⁰⁰⁰ es un número de más de 600 dígitos. Un O(n²) da unos 4 millones de pasos, que en Python toman menos de un segundo.
```
