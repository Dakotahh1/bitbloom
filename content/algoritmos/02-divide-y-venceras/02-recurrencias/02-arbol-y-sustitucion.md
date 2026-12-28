---
title: Árbol de recursión y sustitución
minutes: 16
---

Una recurrencia describe el costo, pero no lo dice directamente. Resolverla es encontrar una expresión sin T, como Θ(n log n). Esta lección muestra dos métodos: uno para descubrir la respuesta y otro para demostrarla.

## El árbol de recursión

El árbol de recursión dibuja cada llamada como un nodo con el costo que hace por su cuenta. Para T(n) = 2T(n/2) + cn:

| Nivel | Nodos | Tamaño de cada uno | Costo del nivel |
| --- | --- | --- | --- |
| 0 | 1 | n | cn |
| 1 | 2 | n/2 | 2 · c(n/2) = cn |
| 2 | 4 | n/4 | 4 · c(n/4) = cn |
| … | … | … | … |
| i | 2ⁱ | n/2ⁱ | cn |

El tamaño llega a 1 cuando n/2ⁱ = 1, es decir, en el nivel log₂ n. Hay log₂ n niveles que cuestan cn cada uno, más n hojas de costo constante: el total es cn log₂ n + Θ(n) = **Θ(n log n)**.

Las cuatro preguntas del método son siempre las mismas: ¿cuál es la altura del árbol?, ¿cuántos nodos hay en el nivel i?, ¿cuánto cuesta cada nodo del nivel i?, y ¿cuánto suman todos los niveles?

```pip
idea: No confundas los niveles con los nodos. Los niveles aumentan de a uno, y los nodos se multiplican en cada nivel.
question: En el árbol de T(n) = 3T(n/2) + n, ¿cuántos nodos hay en el nivel 4?
options:
  - "12"
  - "16"
  - "81"
answer: 2
explain: "Cada nodo tiene 3 hijos: son 3 · 3 · 3 · 3."
```

## Cuando los niveles no cuestan lo mismo

Para T(n) = 3T(n/4) + cn², en el nivel i hay 3ⁱ nodos de tamaño n/4ⁱ, y cada uno cuesta c(n/4ⁱ)²:

costo del nivel i = 3ⁱ · c · n² / 16ⁱ = (3/16)ⁱ · cn²

Los costos bajan geométricamente: cn², (3/16)cn², (3/16)²cn²… Una serie geométrica con razón menor que 1 suma una constante por su primer término, así que el total es **Θ(n²)**: la raíz hace la mayor parte del trabajo.

```python run
def T(n):
    return 1 if n < 4 else 3 * T(n // 4) + n * n

for n in [4 ** 5, 4 ** 8, 4 ** 11]:
    print(f"n = {n}: T(n) / n² = {T(n) / (n * n):.4f}")
```

```output
n = 1024: T(n) / n² = 1.2307
n = 65536: T(n) / n² = 1.2308
n = 4194304: T(n) / n² = 1.2308
```

La razón T(n)/n² se acerca a una constante: 16/13 ≈ 1,23, la suma de la serie 1 + 3/16 + (3/16)² + …

```pip
idea: "Mira si el costo de los niveles baja, se mantiene o sube. De eso depende quién hace el trabajo: la raíz, todos o las hojas."
```

## El método de sustitución

El árbol sugiere una respuesta; la sustitución la demuestra. Consiste en adivinar la forma de la solución y probarla por inducción.

Para T(n) = 2T(⌊n/2⌋) + n, adivinemos que T(n) ≤ c · n log₂ n para alguna constante c. Supongamos que se cumple para ⌊n/2⌋ (hipótesis inductiva):

T(n) ≤ 2 · c · (n/2) · log₂(n/2) + n = cn log₂ n − cn + n ≤ cn log₂ n, si c ≥ 1.

Falta el caso base. Con T(1) = 1, la cota falla en n = 1 porque 1 · log₂ 1 = 0. Pero la notación asintótica solo pide que valga desde algún n₀, así que se puede partir en n = 2 y n = 3: T(2) = 4 ≤ c · 2 y T(3) = 5 ≤ c · 3 · log₂ 3 se cumplen con c = 2. Con c = 2 se cumplen la base y el paso, así que T(n) = O(n log n).

> [!WARNING]
> En la sustitución hay que demostrar exactamente la forma supuesta, con la misma constante. Llegar a «T(n) ≤ cn + n, que es O(n)» no demuestra T(n) ≤ cn: la constante creció en cada paso y la inducción no se cierra.

```quiz
question: "En el árbol de T(n) = 2T(n/2) + cn, ¿cuánto cuesta el nivel i y cuántos niveles hay?"
options:
  - cn cada uno, y log₂ n niveles
  - c(n/2ⁱ) cada uno, y n niveles
  - 2ⁱ · cn cada uno, y log₂ n niveles
answer: 0
explain: El nivel i tiene 2ⁱ nodos de tamaño n/2ⁱ, y 2ⁱ · c(n/2ⁱ) = cn. El tamaño llega a 1 en el nivel log₂ n.
```
