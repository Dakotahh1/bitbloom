---
title: Una mochila de verdad
difficulty: media
minutes: 22
tags:
  - programación dinámica
  - mochila
  - reconstrucción
summary: Resuelve una mochila con decenas de objetos y miles de unidades de capacidad, y di qué objetos llevar.
hints:
  - Usa la tabla V[i][c] de la lección, con los objetos i, …, n − 1 y capacidad c, llenándola desde la fila n hacia arriba.
  - text: 'Para reconstruir, recorre los objetos desde el 0 con la capacidad completa: si V[i][c] es distinto de V[i + 1][c], el objeto i va, y la capacidad baja en su peso.'
    after: 2
tests:
  - in: 6 50 4
    out: |
      Objeto 0: peso 27, valor 693
      Objeto 1: peso 75, valor 772
      Objeto 2: peso 66, valor 508
      Objeto 3: peso 22, valor 334
      Objeto 4: peso 15, valor 217
      Objeto 5: peso 36, valor 115
      Valor máximo: 1027
      Peso usado: 49
      Objetos: 0 3
  - in: 5 3 9
    out: |
      Objeto 0: peso 64, valor 42
      Objeto 1: peso 73, valor 941
      Objeto 2: peso 16, valor 28
      Objeto 3: peso 9, valor 268
      Objeto 4: peso 40, valor 902
      Valor máximo: 0
      Peso usado: 0
      Objetos: ninguno
  - in: 60 5000 7
    hidden: true
    out: |
      Valor máximo: 31470
      Peso usado: 2883
      Objetos: 0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59
  - in: 40 2000 13
    hidden: true
    out: |
      Valor máximo: 21105
      Peso usado: 1965
      Objetos: 0 1 2 3 4 5 6 7 8 9 10 11 13 14 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 36 37 38 39
  - in: 1 100 5
    hidden: true
    out: |
      Objeto 0: peso 93, valor 774
      Valor máximo: 774
      Peso usado: 93
      Objetos: 0
---

La entrada trae la cantidad de objetos `n`, la capacidad `W` y una semilla. La plantilla genera los objetos, con pesos entre 1 y 100 y valores entre 1 y 1000, y si `n` es 10 o menos los muestra.

Muestra el valor máximo, el peso que ocupa y los objetos que se llevan, en orden creciente. Para que la elección sea una sola, reconstrúyela como en la lección: recorre los objetos desde el 0 y lleva el objeto `i` solo si sin él ya no se alcanza el valor máximo con la capacidad que queda. Si no se lleva ninguno, muestra `Objetos: ninguno`. Con la entrada `6 50 4`:

```output
Objeto 0: peso 27, valor 693
Objeto 1: peso 75, valor 772
Objeto 2: peso 66, valor 508
Objeto 3: peso 22, valor 334
Objeto 4: peso 15, valor 217
Objeto 5: peso 36, valor 115
Valor máximo: 1027
Peso usado: 49
Objetos: 0 3
```

Las pruebas grandes tienen hasta 60 objetos y capacidad 5000: hay más de un trillón de subconjuntos, pero la tabla tiene unas 300 000 celdas.

<!-- plantilla -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, W, semilla = map(int, input().split())
datos = generar(2 * n, semilla, 1000000)
peso = [datos[2 * i] % 100 + 1 for i in range(n)]
valor = [datos[2 * i + 1] % 1000 + 1 for i in range(n)]
if n <= 10:
    for i in range(n):
        print(f"Objeto {i}: peso {peso[i]}, valor {valor[i]}")
```

<!-- solucion -->
```python
def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


n, W, semilla = map(int, input().split())
datos = generar(2 * n, semilla, 1000000)
peso = [datos[2 * i] % 100 + 1 for i in range(n)]
valor = [datos[2 * i + 1] % 1000 + 1 for i in range(n)]
if n <= 10:
    for i in range(n):
        print(f"Objeto {i}: peso {peso[i]}, valor {valor[i]}")

V = [[0] * (W + 1) for _ in range(n + 1)]
for i in range(n - 1, -1, -1):
    for c in range(W + 1):
        V[i][c] = V[i + 1][c]
        if peso[i] <= c and valor[i] + V[i + 1][c - peso[i]] > V[i][c]:
            V[i][c] = valor[i] + V[i + 1][c - peso[i]]

elegidos, c = [], W
for i in range(n):
    if V[i][c] != V[i + 1][c]:
        elegidos.append(i)
        c -= peso[i]

print("Valor máximo:", V[0][W])
print("Peso usado:", sum(peso[i] for i in elegidos))
if elegidos:
    print("Objetos:", *elegidos)
else:
    print("Objetos: ninguno")
```

<!-- explicacion -->
La tabla tiene (n + 1)(W + 1) celdas y cada una se calcula en O(1): O(nW). Con 60 objetos y capacidad 5000 son unas 300 000 celdas, contra los 2⁶⁰ subconjuntos de la fuerza bruta.

La reconstrucción no necesita otra tabla: si V[i][c] = V[i + 1][c], hay una solución óptima sin el objeto i y se puede seguir sin él; si no, el objeto es indispensable. Esa regla prefiere no llevar los objetos cuando da lo mismo, y por eso fija cuál de las soluciones óptimas aparece.

<!-- pasos -->
1. Arma la tabla del mejor valor con los objetos desde el i en adelante y capacidad c.
2. Llénala desde el último objeto hacia atrás. Cada celda mira la fila siguiente.
3. En cada celda compara no llevar el objeto con llevarlo, si cabe.
4. Para reconstruir, parte en el objeto 0 con toda la capacidad.
5. Si sin el objeto el valor baja, llévalo y descuenta su peso. Si no baja, sigue con el próximo.
6. Suma los pesos de los elegidos.

<!-- ojo -->
Puede que no quepa ninguno, y la última línea tiene que decirlo.

<!-- pregunta -->
```quiz
question: La capacidad es 5. El objeto 0 pesa 5 y vale 10, el 1 pesa 2 y vale 4, y el 2 pesa 3 y vale 6. ¿Qué objetos se muestran?
options:
  - "0"
  - "1 2"
  - "0 1 2"
answer: 1
explain: El máximo es 10. Sin el 0 todavía se alcanza, así que no se lleva.
```
