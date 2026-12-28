---
title: Cortar para multiplicar
difficulty: media
minutes: 16
tags:
  - programación dinámica
  - recurrencias
summary: Corta una cuerda en al menos dos trozos de largo entero para que el producto de sus largos sea máximo.
hints:
  - La decisión es el largo i del primer trozo. Lo que queda, de largo n − i, puede quedar entero o cortarse más.
  - text: P(n) = máx entre i · (n − i) y i · P(n − i), para i entre 1 y n − 1. La primera opción deja el resto entero; la segunda lo sigue cortando.
    after: 2
tests:
  - in: |-
      3
      2
      8
      10
    out: |
      Largo 2: 1
      Largo 8: 18
      Largo 10: 36
  - in: |-
      2
      5
      6
    out: |
      Largo 5: 6
      Largo 6: 9
  - in: |-
      4
      3
      4
      15
      17
    hidden: true
    out: |
      Largo 3: 2
      Largo 4: 4
      Largo 15: 243
      Largo 17: 486
  - in: |-
      1
      12
    hidden: true
    out: |
      Largo 12: 81
  - in: |-
      2
      16
      7
    hidden: true
    out: |
      Largo 16: 324
      Largo 7: 12
---

Una cuerda de largo `n` se corta en al menos dos trozos de largo entero, y el puntaje es el producto de los largos de los trozos. Por ejemplo, una cuerda de largo 8 cortada en 3 + 3 + 2 da 3 · 3 · 2 = 18.

La primera línea trae la cantidad de cuerdas, y después viene el largo de cada una, entre 2 y 17. Para cada una, muestra el mayor producto posible. Con la entrada:

```
3
2
8
10
```

La salida es:

```output
Largo 2: 1
Largo 8: 18
Largo 10: 36
```

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    n = int(input())
```

<!-- solucion -->
```python
def P(n):
    """Mayor producto cortando una cuerda de largo n en al menos dos trozos."""
    mejor = 0
    for i in range(1, n):
        mejor = max(mejor, i * (n - i), i * P(n - i))
    return mejor


q = int(input())
for _ in range(q):
    n = int(input())
    print(f"Largo {n}: {P(n)}")
```

<!-- explicacion -->
La condición de cortar al menos una vez obliga a separar dos casos: el resto puede quedar entero, con valor n − i, o cortarse más, con valor P(n − i). P(n − i) exige otro corte, así que por sí solo no cubre la opción de dejar el resto entero; sin el término i · (n − i), la recurrencia pierde alternativas válidas.

Mirando las respuestas aparece un patrón: conviene cortar en trozos de 3 y, a lo más, dos de 2. Se puede demostrar, pero la recurrencia encuentra el óptimo sin necesidad de adivinarlo.

<!-- pasos -->
1. Prueba todos los largos posibles para el primer trozo.
2. Lo que queda tiene dos opciones: dejarlo entero o seguir cortándolo.
3. En las dos, multiplica el primer trozo por lo que aporta el resto.
4. Quédate con el mayor producto.

<!-- ojo -->
Hay que cortar al menos una vez, aunque entera diera más.
