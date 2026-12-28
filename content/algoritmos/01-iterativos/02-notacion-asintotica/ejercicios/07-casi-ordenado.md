---
title: Casi en orden
difficulty: media
minutes: 15
tags:
  - ordenamiento
  - mejor caso
  - inversiones
summary: Ordena listas grandes donde cada número está cerca de su lugar, y comprueba que InsertionSort aprovecha ese orden.
forbid:
  - ordenar
hints:
  - InsertionSort hace una comparación por cada elemento más una por cada movimiento. Si cada número está a lo más k posiciones de su lugar, cada clave se corre a lo más k veces.
  - text: Un algoritmo que siempre recorre todo lo que falta, como buscar el mínimo de lo que queda, hace unos n²/2 pasos aunque la lista ya esté casi ordenada. Con n = 100 000 eso no termina a tiempo.
    after: 2
tests:
  - in: 10 2 7
    out: |
      Datos: 3 2 1 6 5 4 7 8 9 10
      Comparaciones: 13
      Movimientos: 6
  - in: 12 0 3
    out: |
      Datos: 1 2 3 4 5 6 7 8 9 10 11 12
      Comparaciones: 11
      Movimientos: 0
  - in: 100000 3 11
    hidden: true
    out: |
      Comparaciones: 156285
      Movimientos: 56286
  - in: 100000 10 5
    hidden: true
    out: |
      Comparaciones: 182092
      Movimientos: 82095
  - in: 20 19 9
    hidden: true
    out: |
      Datos: 4 2 3 1 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
      Comparaciones: 22
      Movimientos: 5
---

Una lista con los números del 1 al `n` está **casi ordenada**: cada número está a lo más `k` posiciones de su lugar. La entrada trae `n`, `k` y una semilla, y la función `casi_ordenada` de la plantilla genera la lista. Si `n` es 20 o menos, la plantilla la muestra.

Ordénala con InsertionSort y muestra cuántas comparaciones y movimientos hizo, contados como en «Ordenar contando». Con la entrada `10 2 7`:

```output
Datos: 3 2 1 6 5 4 7 8 9 10
Comparaciones: 13
Movimientos: 6
```

Las pruebas grandes tienen `n` = 100 000. Un ordenamiento que haga del orden de n² pasos no alcanza a terminar.

<!-- plantilla -->
```python
def casi_ordenada(n, k, semilla):
    """Los números del 1 al n, cada uno a lo más k posiciones de su lugar."""
    a = list(range(1, n + 1))
    x = semilla
    for i in range(0, n - k, k + 1):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        j = i + (x >> 33) % (k + 1)
        a[i], a[j] = a[j], a[i]
    return a


n, k, semilla = map(int, input().split())
a = casi_ordenada(n, k, semilla)
if n <= 20:
    print("Datos:", *a)
```

<!-- solucion -->
```python
def casi_ordenada(n, k, semilla):
    """Los números del 1 al n, cada uno a lo más k posiciones de su lugar."""
    a = list(range(1, n + 1))
    x = semilla
    for i in range(0, n - k, k + 1):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        j = i + (x >> 33) % (k + 1)
        a[i], a[j] = a[j], a[i]
    return a


n, k, semilla = map(int, input().split())
a = casi_ordenada(n, k, semilla)
if n <= 20:
    print("Datos:", *a)

comparaciones = 0
movimientos = 0
for i in range(1, n):
    clave = a[i]
    j = i - 1
    while j >= 0:
        comparaciones += 1
        if a[j] <= clave:
            break
        a[j + 1] = a[j]
        movimientos += 1
        j -= 1
    a[j + 1] = clave

print("Comparaciones:", comparaciones)
print("Movimientos:", movimientos)
```

<!-- explicacion -->
InsertionSort hace O(n + I) pasos, donde I es la cantidad de inversiones. En una lista donde cada número está a lo más k lugares del suyo, cada elemento forma inversión con a lo más k vecinos, así que I ≤ n · k y el algoritmo es O(n · k): lineal si k es una constante.

Esta es la razón práctica de mirar el mejor caso. Un algoritmo O(n²) y Ω(n) puede ser excelente para datos que llegan casi ordenados, como un registro que se actualiza de a poco. Algunas bibliotecas lo usan justamente así: para tramos cortos o casi ordenados.

<!-- pasos -->
1. Usa InsertionSort como en «Ordenar contando».
2. Suma una comparación cada vez que miras un elemento contra la clave, y un movimiento cada vez que corres uno.
3. Detén el ciclo de adentro apenas encuentres uno que no es mayor que la clave.
4. No hace falta nada más: cada número está cerca de su lugar, así que el ciclo de adentro da pocas vueltas.

<!-- ojo -->
Si el ciclo de adentro llega siempre hasta el comienzo de la lista, se pierde toda la ventaja.
