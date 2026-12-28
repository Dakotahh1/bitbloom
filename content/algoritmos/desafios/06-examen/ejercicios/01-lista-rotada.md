---
title: La lista rotada
difficulty: media
minutes: 25
tags:
  - búsqueda binaria
  - invariantes
  - divide y vencerás
summary: Encuentra dónde empieza una lista ordenada que fue rotada y responde consultas con búsqueda binaria.
forbid:
  - ordenar
  - buscar
  - bisect
  - min-max
tests:
  - in: |-
      8 6
      31 38 44 52 7 13 20 26
      15 52 53 1 31 40
    out: |
      Menor elemento: 7, en la posición 4
      15: 6
      52: 3
      53: ninguno
      1: 4
      31: 0
      40: 2
  - in: |-
      5 3
      2 4 6 8 10
      5 10 11
    out: |
      Menor elemento: 2, en la posición 0
      5: 2
      10: 4
      11: ninguno
  - in: 40000 20000 7
    hidden: true
    out: |
      Menor elemento: 9, en la posición 18375
      Suma de las posiciones: 422120637
      Consultas sin respuesta: 0
  - in: 30000 15000 3
    hidden: true
    out: |
      Menor elemento: 10, en la posición 27023
      Suma de las posiciones: 227750659
      Consultas sin respuesta: 0
  - in: |-
      1 3
      9
      8 9 10
    hidden: true
    out: |
      Menor elemento: 9, en la posición 0
      8: 0
      9: 0
      10: ninguno
  - in: |-
      2 4
      20 10
      5 10 15 25
    hidden: true
    out: |
      Menor elemento: 10, en la posición 1
      5: 1
      10: 1
      15: 0
      25: ninguno
---

Una lista de `n` números distintos estaba ordenada de menor a mayor, pero se **rotó**: se cortó en algún punto y el trozo inicial pasó al final. Por ejemplo, [12, 15, 21, 3, 5, 8] viene de rotar [3, 5, 8, 12, 15, 21]. Puede que el corte haya sido al principio y la lista siga ordenada.

Primero encuentra con búsqueda binaria la posición del menor elemento. Después responde las consultas: para cada número `x`, la posición del menor elemento de la lista que es mayor o igual que `x`, o `ninguno` si `x` es mayor que todos. Las posiciones se cuentan desde 0.

La primera línea trae `n` y la cantidad de consultas, la segunda la lista y la tercera las consultas; si la primera línea trae además una semilla, la plantilla genera ambas. Muestra el menor elemento y su posición y, si hay a lo más 20 consultas, la respuesta de cada una; si hay más, dos líneas: la suma de las posiciones encontradas, como en `Suma de las posiciones: 5210`, y cuántas consultas no tienen respuesta, como en `Consultas sin respuesta: 3`. Con la entrada:

```
8 6
31 38 44 52 7 13 20 26
15 52 53 1 31 40
```

La salida es:

```output
Menor elemento: 7, en la posición 4
15: 6
52: 3
53: ninguno
1: 4
31: 0
40: 2
```

Las pruebas grandes tienen 40 000 números y 20 000 consultas.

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


def leer_datos():
    """Lee la lista y las consultas. Si la primera línea trae una semilla, se generan."""
    primera = list(map(int, input().split()))
    n, q = primera[0], primera[1]
    if len(primera) == 2:
        return list(map(int, input().split())), list(map(int, input().split()))
    d = generar(n + q + 1, primera[2], 1000000)
    ordenada = []
    valor = 0
    for i in range(n):
        valor += 1 + d[i] % 10
        ordenada.append(valor)
    r = d[n] % n
    return ordenada[r:] + ordenada[:r], [d[n + 1 + k] % (valor + 10) for k in range(q)]


lista, consultas = leer_datos()
n = len(lista)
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


def leer_datos():
    """Lee la lista y las consultas. Si la primera línea trae una semilla, se generan."""
    primera = list(map(int, input().split()))
    n, q = primera[0], primera[1]
    if len(primera) == 2:
        return list(map(int, input().split())), list(map(int, input().split()))
    d = generar(n + q + 1, primera[2], 1000000)
    ordenada = []
    valor = 0
    for i in range(n):
        valor += 1 + d[i] % 10
        ordenada.append(valor)
    r = d[n] % n
    return ordenada[r:] + ordenada[:r], [d[n + 1 + k] % (valor + 10) for k in range(q)]


lista, consultas = leer_datos()
n = len(lista)

# El menor elemento es el primero menor que lista[0]; si no hay ninguno, la lista no se rotó.
lo, hi = 1, n                  # invariante: lista[1:lo] >= lista[0] y lista[hi:] < lista[0]
while lo < hi:
    mid = (lo + hi) // 2
    if lista[mid] < lista[0]:
        hi = mid
    else:
        lo = mid + 1
p = lo % n


def respuesta(x):
    """La posición del menor elemento >= x, buscando en la lista ordenada lista[(p + k) % n]."""
    lo, hi = 0, n              # invariante: los k < lo son < x y los k >= hi son >= x
    while lo < hi:
        mid = (lo + hi) // 2
        if lista[(p + mid) % n] < x:
            lo = mid + 1
        else:
            hi = mid
    return None if lo == n else (p + lo) % n


print(f"Menor elemento: {lista[p]}, en la posición {p}")
respuestas = [respuesta(x) for x in consultas]
if len(consultas) <= 20:
    for x, r in zip(consultas, respuestas):
        print(f"{x}: {'ninguno' if r is None else r}")
else:
    print("Suma de las posiciones:", sum(r for r in respuestas if r is not None))
    print("Consultas sin respuesta:", sum(1 for r in respuestas if r is None))
```

<!-- explicacion -->
Los elementos antes del corte son todos mayores o iguales que `lista[0]` y los de después, todos menores: esa propiedad es monótona, así que la búsqueda binaria encuentra el primer elemento menor que `lista[0]`, que es el menor de la lista. Si no hay ninguno, `lo` termina en n y `p = n % n = 0`.

Con `p` conocido, la lista ordenada es `lista[(p + k) % n]` para k de 0 a n − 1, y cada consulta es una búsqueda binaria sobre esas posiciones virtuales, sin copiar la lista. Todo cuesta O(log n) por consulta. Revisar la lista completa por cada consulta haría 5 000 millones de pasos en las pruebas grandes.
