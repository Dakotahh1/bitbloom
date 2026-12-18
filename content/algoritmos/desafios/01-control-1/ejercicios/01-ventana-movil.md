---
title: La ventana móvil
difficulty: facil
minutes: 15
tags:
  - iterativos
  - invariantes
  - conteo de operaciones
summary: Encuentra el tramo de k mediciones con la mayor suma y compara cuántas operaciones hacen dos algoritmos.
tests:
  - in: |-
      12 5
      3 -1 4 1 -5 9 2 -6 5 3 -5 8
    out: |
      Mayor suma: 13, desde la posición 5
      Directo: 32 operaciones
      Ventana móvil: 18 operaciones
  - in: |-
      6 3
      2 2 2 2 2 2
    out: |
      Mayor suma: 6, desde la posición 0
      Directo: 8 operaciones
      Ventana móvil: 8 operaciones
  - in: 200000 5000 7
    hidden: true
    out: |
      Mayor suma: 98088, desde la posición 189880
      Directo: 974809999 operaciones
      Ventana móvil: 394999 operaciones
  - in: 1000 1 3
    hidden: true
    out: |
      Mayor suma: 997, desde la posición 126
      Directo: 0 operaciones
      Ventana móvil: 1998 operaciones
  - in: 50 50 9
    hidden: true
    out: |
      Mayor suma: -3270, desde la posición 0
      Directo: 49 operaciones
      Ventana móvil: 49 operaciones
  - in: |-
      6 2
      -8 -3 -9 -4 -3 -7
    hidden: true
    out: |
      Mayor suma: -7, desde la posición 3
      Directo: 5 operaciones
      Ventana móvil: 9 operaciones
---

Una estación registra `n` mediciones y se busca el tramo de `k` mediciones consecutivas con la mayor suma. Muestra esa suma y la posición donde empieza el tramo, contando desde 0; si varios tramos empatan, el que empieza primero.

Muestra también cuántas operaciones hace cada uno de estos dos algoritmos, contando cada suma y cada resta como una operación:

- el **directo** suma desde cero cada uno de los n − k + 1 tramos, con k − 1 sumas por tramo;
- la **ventana móvil** suma el primer tramo con k − 1 sumas y obtiene cada tramo siguiente a partir del anterior, con una suma y una resta.

La primera línea trae `n` y `k`, y la segunda, las mediciones; si la primera línea trae además una semilla, la plantilla genera mediciones entre −1000 y 1000. Con la entrada:

```
12 5
3 -1 4 1 -5 9 2 -6 5 3 -5 8
```

La salida es:

```output
Mayor suma: 13, desde la posición 5
Directo: 32 operaciones
Ventana móvil: 18 operaciones
```

Las pruebas grandes tienen 200 000 mediciones y tramos de 5000.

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


def leer_mediciones():
    """Lee n, k y las mediciones. Si la primera línea trae una semilla, las mediciones se generan."""
    primera = list(map(int, input().split()))
    n, k = primera[0], primera[1]
    if len(primera) == 3:
        return k, [x - 1000 for x in generar(n, primera[2], 2001)]
    return k, list(map(int, input().split()))


k, mediciones = leer_mediciones()
n = len(mediciones)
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


def leer_mediciones():
    """Lee n, k y las mediciones. Si la primera línea trae una semilla, las mediciones se generan."""
    primera = list(map(int, input().split()))
    n, k = primera[0], primera[1]
    if len(primera) == 3:
        return k, [x - 1000 for x in generar(n, primera[2], 2001)]
    return k, list(map(int, input().split()))


k, mediciones = leer_mediciones()
n = len(mediciones)


def operaciones(x):
    return f"{x} operación" if x == 1 else f"{x} operaciones"


suma = 0
for i in range(k):
    suma += mediciones[i]
mejor, inicio = suma, 0
for i in range(k, n):
    suma += mediciones[i] - mediciones[i - k]      # entra la posición i y sale la i - k
    if suma > mejor:
        mejor, inicio = suma, i - k + 1

print(f"Mayor suma: {mejor}, desde la posición {inicio}")
print("Directo:", operaciones((n - k + 1) * (k - 1)))
print("Ventana móvil:", operaciones((k - 1) + 2 * (n - k)))
```

<!-- explicacion -->
La ventana móvil mantiene una invariante: después de procesar la posición `i`, `suma` es la suma del tramo que termina en `i`. Pasar al tramo siguiente solo agrega el elemento que entra y quita el que sale, así que el algoritmo cuesta O(n), mientras que el directo cuesta O(n · k). Con 200 000 mediciones y tramos de 5000, el directo haría casi mil millones de operaciones; la ventana móvil, unas 400 000.

Como el mejor se reemplaza solo cuando la suma es estrictamente mayor, el empate queda a favor del tramo que empieza primero. Las cantidades de operaciones no dependen de los datos, solo de `n` y `k`, y por eso se calculan con una fórmula sin ejecutar el algoritmo directo.
