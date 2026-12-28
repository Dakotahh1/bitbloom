---
title: Un algoritmo simple y uno eficiente
minutes: 14
---

Un mismo problema puede tener algoritmos muy distintos. Casi siempre el primero que se te ocurre es correcto y lento; con un poco de análisis aparece otro que hace muchísimo menos trabajo. Dos ejemplos clásicos lo muestran.

## Potencia: de n multiplicaciones a unas pocas

Calcular aⁿ multiplicando a por sí mismo hace n − 1 multiplicaciones. Pero hay un atajo:

- si n es par, aⁿ = (a^(n/2))²
- si n es impar, aⁿ = a · aⁿ⁻¹

Cada vez que n es par se reduce a la mitad con una sola multiplicación, así que la cantidad de multiplicaciones queda cerca de 2·log₂ n. La versión iterativa recorre los bits de n:

```python run
def potencia_rapida(a, n, m):
    resultado = 1
    multiplicaciones = 0
    while n > 0:
        if n % 2 == 1:
            resultado = resultado * a % m
            multiplicaciones += 1
        a = a * a % m
        multiplicaciones += 1
        n //= 2
    return resultado, multiplicaciones


m = 1_000_000_007
for n in [10, 1000, 1_000_000, 10**18]:
    valor, mult = potencia_rapida(3, n, m)
    print(f"n = {n}: {mult} multiplicaciones en vez de {n - 1}")
```

```output
n = 10: 6 multiplicaciones en vez de 9
n = 1000: 16 multiplicaciones en vez de 999
n = 1000000: 27 multiplicaciones en vez de 999999
n = 1000000000000000000: 84 multiplicaciones en vez de 999999999999999999
```

Con n = 10¹⁸ la versión simple necesitaría un trillón de multiplicaciones: a mil millones por segundo serían más de 30 años. La rápida hace 84.

```pip
idea: "Un buen algoritmo no hace los mismos pasos más rápido: hace muchos menos pasos."
question: Con n = 1000 se puede dividir por 2 unas 10 veces hasta llegar a 1. ¿Y con n = 1 000 000?
options:
  - Unas 10 000 veces
  - Unas 1000 veces
  - Unas 20 veces
answer: 2
explain: Multiplicar n por 1000 agrega solo 10 divisiones más.
```

El `% m` mantiene los números chicos. Python acepta enteros enormes, pero multiplicar números de millones de dígitos también cuesta, y en muchos problemas se pide el resultado módulo un primo grande justamente por eso.

## Máximo común divisor: probar o razonar

El algoritmo simple prueba candidatos desde min(a, b) hacia abajo hasta encontrar uno que divida a ambos. En el peor caso, cuando el MCD es 1, prueba min(a, b) números.

El **algoritmo de Euclides** usa una propiedad: mcd(a, b) = mcd(b, a mod b), y mcd(a, 0) = a. Cada paso reemplaza el par por otro mucho más chico:

```python run
def euclides(a, b):
    pasos = 0
    while b != 0:
        a, b = b, a % b
        pasos += 1
    return a, pasos


def por_prueba(a, b):
    intentos = 0
    d = min(a, b)
    while True:
        intentos += 1
        if a % d == 0 and b % d == 0:
            return d, intentos
        d -= 1


print(euclides(1_000_000, 999_999), por_prueba(1_000_000, 999_999))
print(euclides(832_040, 514_229), por_prueba(832_040, 514_229))
```

```output
(1, 2) (1, 999999)
(1, 28) (1, 514229)
```

El primer par tiene MCD 1, así que la prueba de divisores recorre un millón de candidatos; Euclides termina en 2 pasos. El segundo par es especial: son dos números de Fibonacci consecutivos, el peor caso de Euclides, y aun así le bastan 28 pasos. En el próximo tema vas a ver por qué Euclides es O(log b).

```pip
idea: Para encontrar un algoritmo mejor, busca una propiedad del problema que te ahorre trabajo. Aquí fue una igualdad entre dos MCD.
```

## La lección

Las dos versiones de cada problema son correctas. La diferencia aparece cuando n crece, y es gigantesca: lineal contra logarítmico. Analizar un algoritmo es justamente predecir esa diferencia antes de ejecutar nada.

```quiz
question: ¿Por qué la potencia rápida hace cerca de 2·log₂ n multiplicaciones?
options:
  - Porque n se divide por 2 en cada vuelta y cada vuelta hace a lo más dos multiplicaciones
  - Porque multiplica siempre dos veces el mismo número
  - Porque usa el operador módulo
answer: 0
explain: El ciclo da una vuelta por cada bit de n (log₂ n vueltas) y en cada una eleva al cuadrado y, si el bit es 1, multiplica el resultado. Eso da a lo más 2 multiplicaciones por vuelta.
```
