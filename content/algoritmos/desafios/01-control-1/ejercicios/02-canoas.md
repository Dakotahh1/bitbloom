---
title: Parejas para las canoas
difficulty: media
minutes: 20
tags:
  - iterativos
  - dos índices
  - invariantes
summary: Cuenta las parejas de personas que caben juntas en una canoa recorriendo la lista ordenada con dos índices.
tests:
  - in: |-
      8 150
      70 85 60 95 40 75 90 55
    out: |
      Parejas posibles: 18
      Pareja más pesada: 150 kilos
  - in: |-
      3 100
      60 70 80
    out: |
      Parejas posibles: 0
      Pareja más pesada: ninguna
  - in: 200000 200 5
    hidden: true
    out: |
      Parejas posibles: 17489748089
      Pareja más pesada: 200 kilos
  - in: 1000 120 2
    hidden: true
    out: |
      Parejas posibles: 60323
      Pareja más pesada: 120 kilos
  - in: |-
      2 80
      40 40
    hidden: true
    out: |
      Parejas posibles: 1
      Pareja más pesada: 80 kilos
  - in: |-
      6 130
      65 65 65 65 65 65
    hidden: true
    out: |
      Parejas posibles: 15
      Pareja más pesada: 130 kilos
---

En un paseo, cada canoa lleva a dos personas y resiste a lo más `T` kilos. Dados los pesos de `n` personas, cuenta cuántas parejas distintas podrían ir juntas en una canoa y encuentra cuánto pesa la pareja más pesada que cabe, o `ninguna` si no cabe ninguna.

La primera línea trae `n` y `T`, y la segunda, los pesos; si la primera línea trae además una semilla, la plantilla genera pesos entre 40 y 120 kilos. Con la entrada:

```
8 150
70 85 60 95 40 75 90 55
```

La salida es:

```output
Parejas posibles: 18
Pareja más pesada: 150 kilos
```

Con 200 000 personas hay casi 20 mil millones de parejas: revisarlas todas no termina. Ordena los pesos y recórrelos con dos índices, uno desde cada extremo.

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


def leer_pesos():
    """Lee n, T y los pesos. Si la primera línea trae una semilla, los pesos se generan."""
    primera = list(map(int, input().split()))
    n, T = primera[0], primera[1]
    if len(primera) == 3:
        return T, [40 + x for x in generar(n, primera[2], 81)]
    return T, list(map(int, input().split()))


T, pesos = leer_pesos()
n = len(pesos)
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


def leer_pesos():
    """Lee n, T y los pesos. Si la primera línea trae una semilla, los pesos se generan."""
    primera = list(map(int, input().split()))
    n, T = primera[0], primera[1]
    if len(primera) == 3:
        return T, [40 + x for x in generar(n, primera[2], 81)]
    return T, list(map(int, input().split()))


T, pesos = leer_pesos()
n = len(pesos)

pesos.sort()
parejas = 0
mas_pesada = None
izq, der = 0, n - 1
while izq < der:
    if pesos[izq] + pesos[der] <= T:
        parejas += der - izq             # izq cabe con todos los de izq + 1 a der
        if mas_pesada is None or pesos[izq] + pesos[der] > mas_pesada:
            mas_pesada = pesos[izq] + pesos[der]
        izq += 1
    else:
        der -= 1                         # der no cabe con nadie que quede

print("Parejas posibles:", parejas)
print("Pareja más pesada:", "ninguna" if mas_pesada is None else f"{mas_pesada} kilos")
```

<!-- explicacion -->
Ordenar cuesta O(n log n) y el recorrido, O(n), porque en cada vuelta un índice avanza. La invariante es que todas las parejas que incluyen a alguien fuera del tramo entre `izq` y `der` ya se contaron o no caben. Si `izq` y `der` caben juntos, `izq` también cabe con todos los que están entre ellos, que pesan a lo más lo que pesa `der`: son der − izq parejas de una vez. Si no caben, `der` tampoco cabe con nadie que quede, porque todos pesan al menos lo que pesa `izq`, y se descarta.

Cuando `izq` y `der` caben, `der` es el compañero más pesado posible para `izq`, así que la pareja más pesada sale del mismo recorrido.
