---
title: ¿Cuántos hay entre l y r?
difficulty: media
minutes: 18
tags:
  - búsqueda binaria
  - repetidos
summary: Cuenta los elementos de una lista ordenada con repetidos que caen entre dos valores, con dos búsquedas binarias.
forbid:
  - bisect
hints:
  - 'La cantidad de elementos entre l y r es: (cuántos son menores o iguales que r) − (cuántos son menores que l).'
  - text: La función `primera_mayor_o_igual(a, x)` de la lección devuelve cuántos elementos son menores que x. Cuántos son menores o iguales que r es lo mismo que cuántos son menores que r + 1.
    after: 2
tests:
  - in: 12 4 1
    out: |
      Lista: 2 2 2 2 2 4 6 7 7 8 8 9
      Consultas: 4-6 0-8 11-11 0-6
      Total: 20
  - in: 20 5 4
    out: |
      Lista: 2 3 4 6 8 10 11 13 15 16 17 19 21 23 25 26 26 27 27 28
      Consultas: 14-26 1-27 10-16 1-6 8-10
      Total: 39
  - in: 100000 50000 8
    hidden: true
    out: |
      Total: 1661598093
  - in: 1 3 6
    hidden: true
    out: |
      Lista: 2
      Consultas: 1-3 3-3 0-4
      Total: 2
---

La entrada trae `n`, `q` y una semilla. La plantilla genera una lista ordenada de `n` enteros, que **puede tener repetidos**, y `q` consultas `(l, r)` con `l ≤ r`. Si `n` es 20 o menos, las muestra.

Para cada consulta, cuenta cuántos elementos de la lista están entre `l` y `r`, ambos incluidos, y muestra la suma de todas esas cantidades. Con la entrada `12 4 1`:

```output
Lista: 2 2 2 2 2 4 6 7 7 8 8 9
Consultas: 4-6 0-8 11-11 0-6
Total: 20
```

Las pruebas grandes tienen 100 000 elementos y 50 000 consultas. Calcula las búsquedas tú mismo, sin `bisect`.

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


n, q, semilla = map(int, input().split())
lista = []
valor = 0
for s in generar(n, semilla, 3):
    valor += s
    lista.append(valor)
consultas = []
extremos = generar(2 * q, semilla + 1, valor + 3)
for t in range(q):
    l, r = extremos[2 * t], extremos[2 * t + 1]
    consultas.append((l, r) if l <= r else (r, l))
if n <= 20:
    print("Lista:", *lista)
    print("Consultas:", *[f"{l}-{r}" for l, r in consultas])

total = 0
# Suma, para cada consulta, cuántos elementos hay entre l y r.

print("Total:", total)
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


n, q, semilla = map(int, input().split())
lista = []
valor = 0
for s in generar(n, semilla, 3):
    valor += s
    lista.append(valor)
consultas = []
extremos = generar(2 * q, semilla + 1, valor + 3)
for t in range(q):
    l, r = extremos[2 * t], extremos[2 * t + 1]
    consultas.append((l, r) if l <= r else (r, l))
if n <= 20:
    print("Lista:", *lista)
    print("Consultas:", *[f"{l}-{r}" for l, r in consultas])


def primera_mayor_o_igual(a, x):
    lo, hi = 0, len(a)
    # Invariante: a[0..lo-1] < x y a[hi..n-1] >= x
    while lo < hi:
        medio = (lo + hi) // 2
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio
    return lo


total = 0
for l, r in consultas:
    total += primera_mayor_o_igual(lista, r + 1) - primera_mayor_o_igual(lista, l)

print("Total:", total)
```

<!-- explicacion -->
Con repetidos, buscar «un» elemento igual a l no basta: hay que saber dónde empieza el bloque. La búsqueda de la primera posición con `a[i] >= x` lo resuelve, y su invariante, todo lo de la izquierda es menor que x y todo lo de la derecha es mayor o igual, dice que la posición final es exactamente la cantidad de elementos menores que x.

Restar dos de esas posiciones da la cantidad en el rango, en O(log n) por consulta. Es el mismo truco de la resta que en «Primos por tramos», pero sin tabla: la propia lista ordenada hace de lista acumulada.

<!-- pasos -->
1. Escribe la búsqueda que entrega la primera posición con un valor mayor o igual que x. Esa posición dice cuántos son menores.
2. Con ella, cuenta cuántos son menores que l.
3. Cuenta también cuántos son menores o iguales que r. Como son enteros, son los menores que r + 1.
4. La resta es lo que hay en el tramo.
5. Suma los resultados de todas las consultas.

<!-- ojo -->
La lista puede tener repetidos: encontrar un l no dice cuántos hay.

<!-- pregunta -->
```quiz
question: La lista es 2 2 4 6 7 y la consulta es 2-6. ¿Cuántos elementos cuenta?
options:
  - "3"
  - "4"
  - "5"
answer: 1
explain: Son 2, 2, 4 y 6. Los extremos entran, y los repetidos se cuentan todos.
```
