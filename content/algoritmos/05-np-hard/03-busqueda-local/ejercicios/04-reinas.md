---
title: Las reinas, una columna a la vez
difficulty: media
minutes: 25
tags:
  - búsqueda local
  - n reinas
  - evaluación incremental
summary: Busca una ubicación de n reinas sin ataques con mejor mejora y evaluación incremental de los movimientos.
hints:
  - Cuenta las reinas de cada fila y de cada diagonal en listas. Las diagonales que bajan se identifican con `fila - columna`, y las que suben, con `fila + columna`; suma `n - 1` al primer índice para que no sea negativo.
  - text: Si una línea tiene x reinas, aporta x(x − 1)/2 pares en conflicto. Al sacar la reina de la columna c de su fila v, los conflictos bajan en las otras reinas de su fila y sus dos diagonales; al ponerla en la fila f, suben en las reinas que ya están en la fila f y sus diagonales.
    after: 2
  - text: 'Guarda el mejor movimiento como `(cambio, columna, fila)` y reemplázalo solo si el cambio es estrictamente menor: así el empate queda resuelto por el orden de revisión.'
    after: 3
tests:
  - in: |-
      8
      5 5 5 4 3 1 2 1
    out: |
      Inicial: 10 conflictos
      Movimientos: 5
      Final: 0 conflictos, es una solución
      Filas: 1 5 0 6 3 7 2 4
  - in: |-
      8
      0 0 0 0 0 0 0 0
    out: |
      Inicial: 28 conflictos
      Movimientos: 6
      Final: 1 conflicto, es un óptimo local
      Filas: 1 7 0 6 3 5 0 4
  - in: 60 5
    hidden: true
    out: |
      Inicial: 55 conflictos
      Movimientos: 25
      Final: 3 conflictos, es un óptimo local
  - in: 30 2
    hidden: true
    out: |
      Inicial: 36 conflictos
      Movimientos: 14
      Final: 1 conflicto, es un óptimo local
      Filas: 10 17 19 0 5 9 26 18 15 21 23 1 4 28 13 11 24 3 27 25 2 8 16 14 22 6 29 12 23 7
  - in: |-
      4
      1 3 0 2
    hidden: true
    out: |
      Inicial: 0 conflictos
      Movimientos: 0
      Final: 0 conflictos, es una solución
      Filas: 1 3 0 2
  - in: |-
      3
      0 1 2
    hidden: true
    out: |
      Inicial: 3 conflictos
      Movimientos: 2
      Final: 1 conflicto, es un óptimo local
      Filas: 1 0 2
---

Resuelve el problema de las `n` reinas con búsqueda local: hay una reina por columna, numeradas desde 0, y la función objetivo es la cantidad de pares de reinas que se atacan por fila o por diagonal. Un movimiento cambia de fila a una reina, dentro de su columna.

Usa **mejor mejora**: en cada paso, revisa todos los movimientos y aplica el que más baja los conflictos; si empatan, el de la columna menor y, después, el de la fila menor. Detente cuando ningún movimiento baje los conflictos: o encontraste una solución, o llegaste a un óptimo local. Calcula el cambio de cada movimiento en O(1), contando las reinas de cada fila y de cada diagonal, como en la lección.

La entrada trae `n` y la fila inicial de cada reina, o `n` y una semilla con la que la plantilla genera las filas. Muestra los conflictos iniciales, los movimientos, los conflictos finales con su diagnóstico (`es una solución` o `es un óptimo local`) y, si `n` es a lo más 30, la fila final de cada reina. Con la entrada:

```
8
5 5 5 4 3 1 2 1
```

La salida es:

```output
Inicial: 10 conflictos
Movimientos: 5
Final: 0 conflictos, es una solución
Filas: 1 5 0 6 3 7 2 4
```

Hay hasta 60 reinas: recalcular los conflictos desde cero para cada uno de los casi 3600 vecinos sería demasiado lento.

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


def leer_filas():
    """Lee n y las filas iniciales. Si la primera línea trae una semilla, las filas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        return generar(n, primera[1], n)
    return list(map(int, input().split()))


filas = leer_filas()
n = len(filas)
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


def leer_filas():
    """Lee n y las filas iniciales. Si la primera línea trae una semilla, las filas se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        return generar(n, primera[1], n)
    return list(map(int, input().split()))


filas = leer_filas()
n = len(filas)


def buscar(filas):
    """Mejor mejora desde filas, que se modifica. Devuelve los conflictos finales y los movimientos."""
    n = len(filas)
    en_fila = [0] * n
    en_diag = [0] * (2 * n - 1)      # índice: fila - columna + n - 1
    en_anti = [0] * (2 * n - 1)      # índice: fila + columna
    for c, f in enumerate(filas):
        en_fila[f] += 1
        en_diag[f - c + n - 1] += 1
        en_anti[f + c] += 1
    conflictos = sum(x * (x - 1) // 2 for x in en_fila + en_diag + en_anti)
    movimientos = 0
    while True:
        mejor = (0, -1, -1)
        for c in range(n):
            v = filas[c]
            sale = en_fila[v] + en_diag[v - c + n - 1] + en_anti[v + c] - 3
            for f in range(n):
                if f != v:
                    cambio = en_fila[f] + en_diag[f - c + n - 1] + en_anti[f + c] - sale
                    if cambio < mejor[0]:
                        mejor = (cambio, c, f)
        cambio, c, f = mejor
        if c == -1:
            return conflictos, movimientos
        v = filas[c]
        en_fila[v] -= 1
        en_diag[v - c + n - 1] -= 1
        en_anti[v + c] -= 1
        en_fila[f] += 1
        en_diag[f - c + n - 1] += 1
        en_anti[f + c] += 1
        filas[c] = f
        conflictos += cambio
        movimientos += 1


def contar(x, palabra):
    return f"{x} {palabra}" + ("" if x == 1 else "s")


en_fila = [0] * n
en_diag = [0] * (2 * n - 1)
en_anti = [0] * (2 * n - 1)
for c, f in enumerate(filas):
    en_fila[f] += 1
    en_diag[f - c + n - 1] += 1
    en_anti[f + c] += 1
print("Inicial:", contar(sum(x * (x - 1) // 2 for x in en_fila + en_diag + en_anti), "conflicto"))

conflictos, movimientos = buscar(filas)
print("Movimientos:", movimientos)
diagnostico = "es una solución" if conflictos == 0 else "es un óptimo local"
print(f"Final: {contar(conflictos, 'conflicto')}, {diagnostico}")
if n <= 30:
    print("Filas:", *filas)
```

<!-- explicacion -->
Con los contadores, cada vecino se evalúa en O(1) y cada paso revisa los n(n − 1) vecinos: O(n²) por paso. Recalcular los conflictos desde cero costaría O(n²) por vecino, O(n⁴) por paso: con 60 reinas, unos 6 millones de comparaciones en cada paso en vez de 3540 evaluaciones.

Cada movimiento baja los conflictos en al menos 1, así que hay a lo más tantos pasos como conflictos iniciales. Con 2 o 3 reinas no existe ninguna solución, y la búsqueda solo puede terminar en un óptimo local; con más reinas, que termine en una solución o en un óptimo local depende de la posición inicial, como verás en el ejercicio de los reinicios.

<!-- pasos -->
1. Cuenta cuántas reinas hay en cada fila, en cada diagonal que baja y en cada una que sube.
2. Con esas cuentas salen los conflictos iniciales: en cada línea, cuántos pares se forman.
3. Para un movimiento, resta los conflictos que la reina deja y suma los que encuentra en la fila nueva.
4. Revisa todos y guarda el que más baja. Reemplázalo solo por uno estrictamente mejor.
5. Al mover una reina, actualiza las tres cuentas.
6. Detente cuando ninguno baje, y mira si quedaron conflictos.

<!-- ojo -->
Cuando queda un solo conflicto, se escribe en singular.

<!-- pregunta -->
```quiz
question: Las reinas de las columnas 0, 1 y 2 están en las filas 0, 2 y 2. ¿Cuántos conflictos hay?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: La 1 y la 2 comparten la fila. La 0 y la 2 están en la misma diagonal.
```
