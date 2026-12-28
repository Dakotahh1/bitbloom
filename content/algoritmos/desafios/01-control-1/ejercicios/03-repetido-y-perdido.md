---
title: El repetido y el perdido
difficulty: media
minutes: 20
tags:
  - iterativos
  - invariantes
  - memoria constante
summary: Encuentra el número que se copió dos veces y el que se perdió en una sola pasada y sin estructuras auxiliares.
forbid:
  - ordenar
  - buscar
tests:
  - in: |-
      8
      4 7 1 3 7 2 8 6
    out: |
      Repetido: 7
      Perdido: 5
  - in: |-
      2
      2 2
    out: |
      Repetido: 2
      Perdido: 1
  - in: 200000 7
    hidden: true
    out: |
      Repetido: 1227
      Perdido: 141912
  - in: 1000 3
    hidden: true
    out: |
      Repetido: 925
      Perdido: 235
  - in: |-
      5
      1 2 3 4 4
    hidden: true
    out: |
      Repetido: 4
      Perdido: 5
  - in: |-
      6
      6 6 5 4 3 2
    hidden: true
    out: |
      Repetido: 6
      Perdido: 1
---

Una lista debería tener cada número del 1 al `n` exactamente una vez, en cualquier orden, pero al copiarla uno de los números se escribió dos veces y otro se perdió. Encuentra ambos recorriendo la lista una sola vez y sin listas, conjuntos ni diccionarios auxiliares: lleva la suma y la suma de los cuadrados de los números que has visto, y compáralas con las que tendría la lista correcta.

La primera línea trae `n` y la segunda, la lista; si la primera línea trae además una semilla, la plantilla genera la lista. Con la entrada:

```
8
4 7 1 3 7 2 8 6
```

La salida es:

```output
Repetido: 7
Perdido: 5
```

Las pruebas grandes tienen 200 000 números.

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


def leer_lista():
    """Lee n y la lista. Si la primera línea trae una semilla, la lista se genera."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 1:
        return list(map(int, input().split()))
    azar = generar(n, primera[1], 1000000000)
    lista = list(range(1, n + 1))
    for i in range(n - 1, 0, -1):            # desordena la lista
        j = azar[i] % (i + 1)
        lista[i], lista[j] = lista[j], lista[i]
    p = azar[0] % n
    lista[p] = lista[(p + 1) % n]            # copia un número sobre otro
    return lista


lista = leer_lista()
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


def leer_lista():
    """Lee n y la lista. Si la primera línea trae una semilla, la lista se genera."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 1:
        return list(map(int, input().split()))
    azar = generar(n, primera[1], 1000000000)
    lista = list(range(1, n + 1))
    for i in range(n - 1, 0, -1):            # desordena la lista
        j = azar[i] % (i + 1)
        lista[i], lista[j] = lista[j], lista[i]
    p = azar[0] % n
    lista[p] = lista[(p + 1) % n]            # copia un número sobre otro
    return lista


lista = leer_lista()
n = len(lista)

suma = cuadrados = 0
for x in lista:
    suma += x
    cuadrados += x * x

dif = suma - n * (n + 1) // 2                                   # repetido - perdido
dif_cuadrados = cuadrados - n * (n + 1) * (2 * n + 1) // 6      # repetido² - perdido²
total = dif_cuadrados // dif                                    # repetido + perdido
repetido = (total + dif) // 2
print("Repetido:", repetido)
print("Perdido:", repetido - dif)
```

<!-- explicacion -->
La invariante del ciclo es que, después de procesar los primeros `i` números, `suma` y `cuadrados` son la suma y la suma de cuadrados de esos números. Al terminar, comparadas con las de la lista correcta, 1 + 2 + … + n = n(n + 1)/2 y 1² + 2² + … + n² = n(n + 1)(2n + 1)/6, dan dos ecuaciones con el repetido r y el perdido p como incógnitas:

- r − p = diferencia de las sumas;
- r² − p² = (r − p)(r + p) = diferencia de las sumas de cuadrados.

Dividiendo la segunda por la primera, que no es 0 porque r ≠ p, sale r + p, y de ahí r y p. El algoritmo cuesta O(n) en tiempo y O(1) en memoria adicional. Con un conjunto también se resuelve en O(n), pero usando memoria proporcional a n.
