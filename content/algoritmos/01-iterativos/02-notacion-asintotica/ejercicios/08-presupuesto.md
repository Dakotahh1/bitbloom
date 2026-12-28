---
title: ¿Hasta qué tamaño alcanza?
difficulty: dificil
minutes: 25
tags:
  - órdenes de crecimiento
  - búsqueda binaria
summary: Calcula el mayor tamaño de entrada que cabe en un presupuesto de operaciones para cada clase.
forbid:
  - raiz
hints:
  - Todas estas funciones crecen con n, así que la pregunta «¿cuál es el mayor n con f(n) ≤ B?» se puede responder con búsqueda binaria sobre n.
  - text: 'Mantén dos valores: lo, que cumple f(lo) ≤ B, y hi, que no cumple. Mientras hi − lo > 1, prueba el punto medio y reemplaza el extremo que corresponda. Con B ≤ 10^18, hi = B + 1 sirve de partida.'
    after: 2
  - text: 'Las raíces con decimales, como B ** (1/3), fallan con números de 18 cifras: el resultado puede quedar corrido en 1. Trabaja solo con enteros.'
    after: 3
tests:
  - in: |-
      6
      100000000 n
      100000000 n log n
      100000000 n^2
      100000000 n^3
      100000000 2^n
      100000000 n!
    out: |
      100000000 n: 100000000
      100000000 n log n: 4545454
      100000000 n^2: 10000
      100000000 n^3: 464
      100000000 2^n: 26
      100000000 n!: 11
  - in: |-
      3
      1 n log n
      7 n^3
      1 n!
    out: |
      1 n log n: 1
      7 n^3: 1
      1 n!: 1
  - in: |-
      6
      1000000000000000000 n log n
      1000000000000000000 n^2
      1000000000000000000 n^3
      999999999999999999 n^3
      1000000000000000000 2^n
      1000000000000000000 n!
    hidden: true
    out: |
      1000000000000000000 n log n: 18518518518518518
      1000000000000000000 n^2: 1000000000
      1000000000000000000 n^3: 1000000
      999999999999999999 n^3: 999999
      1000000000000000000 2^n: 59
      1000000000000000000 n!: 19
  - in: |-
      4
      8 n log n
      9 n log n
      26 n^3
      27 n^3
    hidden: true
    out: |
      8 n log n: 4
      9 n log n: 4
      26 n^3: 2
      27 n^3: 3
---

Tienes un presupuesto de `B` operaciones. Para cada clase, encuentra el mayor `n ≥ 1` cuya cantidad de operaciones `f(n)` no pasa de `B`:

| Clase | f(n) |
| --- | --- |
| `n` | n |
| `n log n` | n · ⌊log₂ n⌋, donde ⌊log₂ n⌋ es `n.bit_length() - 1` |
| `n^2` | n² |
| `n^3` | n³ |
| `2^n` | 2ⁿ |
| `n!` | n! |

La primera línea trae cuántas consultas vienen, y cada consulta un `B` (entre 1 y 10¹⁸) y una clase. Con la entrada:

```
6
100000000 n
100000000 n log n
100000000 n^2
100000000 n^3
100000000 2^n
100000000 n!
```

La salida es:

```output
100000000 n: 100000000
100000000 n log n: 4545454
100000000 n^2: 10000
100000000 n^3: 464
100000000 2^n: 26
100000000 n!: 11
```

Calcula las raíces con enteros: no se puede usar `sqrt`, `isqrt` ni potencias con exponentes fraccionarios.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    b, clase = input().split(maxsplit=1)
    b = int(b)
```

<!-- solucion -->
```python
def f(n, clase):
    if clase == "n":
        return n
    if clase == "n log n":
        return n * (n.bit_length() - 1)
    if clase == "n^2":
        return n * n
    if clase == "n^3":
        return n * n * n
    # 2^n y n! se cortan apenas pasan de 10^18, el mayor presupuesto posible.
    if clase == "2^n":
        return 1 << min(n, 61)
    resultado = 1
    for i in range(2, n + 1):
        resultado *= i
        if resultado > 10 ** 18:
            break
    return resultado


def mayor_n(b, clase):
    lo, hi = 1, b + 1          # f(lo) <= b y f(hi) > b
    while hi - lo > 1:
        medio = (lo + hi) // 2
        if f(medio, clase) <= b:
            lo = medio
        else:
            hi = medio
    return lo


q = int(input())
for _ in range(q):
    b, clase = input().split(maxsplit=1)
    b = int(b)
    print(f"{b} {clase}: {mayor_n(b, clase)}")
```

<!-- explicacion -->
La búsqueda binaria necesita solo que f sea creciente: mantiene un valor que cabe (lo) y uno que no (hi), y en cada paso parte el intervalo por la mitad. Con B = 10¹⁸ basta con unas 60 evaluaciones de f, sin importar la clase.

Hay que cuidar que f no se vuelva gigante: 2ⁿ o n! con n cercano a 10¹⁸ tendrían trillones de dígitos. La solución corta el cálculo apenas el valor seguro supera a B. Y los resultados resumen el tema: con cien millones de operaciones caben cien millones de datos en un algoritmo lineal, 464 en uno cúbico y apenas 11 en uno factorial.

<!-- pasos -->
1. Escribe una función que calcule las operaciones según la clase.
2. Todas crecen con n, así que puedes buscar el n por mitades.
3. Parte con un n que alcanza, el 1, y con otro que seguro se pasa, más grande que B.
4. Prueba el del medio. Si no pasa de B, reemplaza al de abajo. Si pasa, reemplaza al de arriba.
5. Cuando quedan juntos, el de abajo es la respuesta.
6. Con 2^n y n!, deja de multiplicar apenas pases de 10^18, o los números se vuelven gigantes.

<!-- ojo -->
En n log n, el logaritmo se redondea hacia abajo antes de multiplicar.
