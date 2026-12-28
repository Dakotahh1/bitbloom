---
title: Testigos de la O grande
difficulty: media
minutes: 15
tags:
  - notación asintótica
  - testigos
summary: Revisa, busca y calcula constantes c y n₀ que demuestran que un polinomio es O(n^d).
hints:
  - 'Con coeficientes no negativos, f(n) / n^d nunca aumenta cuando n crece: cada término a·nⁱ / n^d con i ≤ d se achica o se mantiene. Por eso, si la desigualdad vale en n₀, vale para todos los n mayores.'
  - text: 'Entonces `sirve c n0` solo necesita revisar n₀, y `constante n0` es el menor entero mayor o igual que f(n₀) / n₀^d. Calcula ese techo con enteros: -(-f // g).'
    after: 2
  - text: Para `desde c`, si c es menor que el coeficiente principal no hay n₀. Si es igual, solo sirve cuando todos los demás coeficientes son 0. Si es mayor, prueba n = 1, 2, 3… hasta que la desigualdad se cumpla.
    after: 3
tests:
  - in: |-
      2 3 10 5
      5
      sirve 4 11
      sirve 4 10
      desde 4
      constante 1
      desde 3
    out: |
      sí
      no
      11
      18
      ninguno
  - in: |-
      3 1 0 0 0
      2
      desde 1
      constante 5
    out: |
      1
      1
  - in: |-
      0 7
      4
      constante 3
      desde 7
      desde 6
      sirve 7 1
    hidden: true
    out: |
      7
      1
      ninguno
      sí
  - in: |-
      4 2 1000 0 999 1000
      5
      desde 3
      desde 2
      constante 1
      constante 1000
      sirve 3 1001
    hidden: true
    out: |
      1001
      ninguno
      3001
      4
      sí
  - in: |-
      1 5 0
      3
      desde 5
      constante 1
      sirve 4 100
    hidden: true
    out: |
      1
      5
      no
---

Un polinomio f(n) = a_d·n^d + … + a₁·n + a₀ tiene coeficientes enteros no negativos y a_d > 0. Queremos demostrar que f(n) = O(n^d), y para eso hay que dar dos testigos: un entero c ≥ 1 y un entero n₀ ≥ 1 tales que f(n) ≤ c · n^d para todo n ≥ n₀.

La primera línea trae `d` y los coeficientes, desde a_d hasta a₀. Después viene la cantidad de consultas, y cada consulta es de uno de estos tres tipos:

- `sirve c n0`: ¿son c y n₀ testigos válidos? Responde `sí` o `no`.
- `desde c`: el menor n₀ con el que c sirve, o `ninguno` si no existe.
- `constante n0`: el menor c que sirve con ese n₀.

Con f(n) = 3n² + 10n + 5:

```
2 3 10 5
5
sirve 4 11
sirve 4 10
desde 4
constante 1
desde 3
```

La salida es:

```output
sí
no
11
18
ninguno
```

Con c = 3 no hay n₀: 3n² + 10n + 5 siempre es mayor que 3n².

<!-- plantilla -->
```python
datos = list(map(int, input().split()))
d = datos[0]
coef = datos[1:]          # coef[0] es a_d y coef[-1] es a_0


def f(n):
    total = 0
    for a in coef:
        total = total * n + a
    return total


q = int(input())
for _ in range(q):
    partes = input().split()
```

<!-- solucion -->
```python
datos = list(map(int, input().split()))
d = datos[0]
coef = datos[1:]          # coef[0] es a_d y coef[-1] es a_0


def f(n):
    total = 0
    for a in coef:
        total = total * n + a
    return total


def sirve(c, n0):
    # f(n) / n^d no crece, así que basta revisar n0.
    return f(n0) <= c * n0 ** d


q = int(input())
for _ in range(q):
    partes = input().split()
    if partes[0] == "sirve":
        print("sí" if sirve(int(partes[1]), int(partes[2])) else "no")
    elif partes[0] == "desde":
        c = int(partes[1])
        if c < coef[0] or (c == coef[0] and any(coef[1:])):
            print("ninguno")
        else:
            n0 = 1
            while not sirve(c, n0):
                n0 += 1
            print(n0)
    else:
        n0 = int(partes[1])
        print(-(-f(n0) // n0 ** d))
```

<!-- explicacion -->
Todo el ejercicio descansa en una observación: con coeficientes no negativos, f(n) / n^d = a_d + a_(d−1)/n + … + a₀/n^d solo puede bajar cuando n crece. Por eso un par (c, n₀) que funciona en n₀ funciona para siempre, y revisar ese único valor es una demostración, no una prueba con ejemplos.

La misma observación explica cuándo no hay n₀: f(n) / n^d se acerca a a_d pero nunca baja de él, así que una constante menor que a_d no sirve con ningún n₀, y una igual solo sirve si el resto del polinomio es cero.

<!-- pasos -->
1. Escribe una función que calcule el polinomio para un n.
2. Dividido por n^d, el polinomio nunca crece. Si la cota se cumple en un n, se cumple en todos los que siguen.
3. Por eso, para saber si dos testigos sirven, basta revisar la desigualdad en n₀.
4. Para el menor n₀, descarta primero lo imposible: c tiene que superar al primer coeficiente, o igualarlo si los demás son cero.
5. Si se puede, avanza n₀ desde 1 hasta que sirva.
6. Para la menor constante, divide el valor del polinomio en n₀ por n₀^d y redondea hacia arriba.

<!-- ojo -->
La cota tiene que cumplirse para todos los n desde n₀, no solo para ese.

<!-- pregunta -->
```quiz
question: f(n) es 2n² + 6 y c es 3. ¿Cuál es el menor n₀ que sirve?
options:
  - "2"
  - "3"
  - "6"
answer: 1
explain: Hace falta que n² sea al menos 6, y eso ocurre desde n = 3.
```
