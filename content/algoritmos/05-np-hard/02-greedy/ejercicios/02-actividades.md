---
title: Un escenario, muchas bandas
difficulty: facil
minutes: 15
tags:
  - greedy
  - selección de actividades
summary: Elige la mayor cantidad de bandas que pueden tocar en un mismo escenario sin traslaparse.
hints:
  - 'Ordena los números de las bandas por hora de término: `sorted(range(n), key=lambda i: (bandas[i][1], i))` también resuelve los empates.'
  - text: 'Recorre ese orden recordando a qué hora termina la última banda elegida: una banda entra si empieza a esa hora o después.'
    after: 2
tests:
  - in: |-
      8
      10 40
      5 20
      25 35
      30 60
      20 25
      50 70
      35 55
      60 80
    out: |
      Bandas: 5
      Termina la última: 80
      Elegidas: 1 4 2 6 7
  - in: |-
      5
      0 10
      2 10
      10 12
      5 12
      12 15
    out: |
      Bandas: 3
      Termina la última: 15
      Elegidas: 0 2 4
  - in: |-
      18
      35 55
      6 50
      114 130
      179 191
      189 235
      88 143
      20 39
      68 76
      81 124
      45 85
      175 226
      110 160
      12 53
      5 47
      67 91
      107 124
      46 105
      28 70
    hidden: true
    out: |
      Bandas: 4
      Termina la última: 191
      Elegidas: 6 7 8 3
  - in: 100000 7
    hidden: true
    out: |
      Bandas: 4588
      Termina la última: 99999
  - in: 30000 3
    hidden: true
    out: |
      Bandas: 2525
      Termina la última: 100006
  - in: |-
      3
      4 9
      4 9
      4 9
    hidden: true
    out: |
      Bandas: 1
      Termina la última: 9
      Elegidas: 0
---

Un festival tiene un solo escenario y `n` bandas que quieren tocar, numeradas desde 0, cada una en un intervalo fijo de minutos: empieza en `inicio` y termina en `fin`. Dos bandas son compatibles si una termina antes de que la otra empiece, o justo cuando empieza. Elige la mayor cantidad posible de bandas compatibles entre sí.

Usa la heurística de la lección: entre las bandas compatibles con las ya elegidas, la que termina primero; si dos terminan a la misma hora, la de menor número. La entrada trae `n` y una línea por banda con `inicio` y `fin`; si la primera línea trae además una semilla, la plantilla genera los intervalos. Muestra cuántas bandas elegiste y a qué hora termina la última y, si `n` es a lo más 20, los números de las elegidas en el orden en que tocan. Con la entrada:

```
8
10 40
5 20
25 35
30 60
20 25
50 70
35 55
60 80
```

La salida es:

```output
Bandas: 5
Termina la última: 80
Elegidas: 1 4 2 6 7
```

Las pruebas grandes tienen 100 000 bandas.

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


def leer_bandas():
    """Lee n y los intervalos. Si la primera línea trae una semilla, los intervalos se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000000)
        return [(d[2 * i] % 100000, d[2 * i] % 100000 + 1 + d[2 * i + 1] % 300) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


bandas = leer_bandas()
n = len(bandas)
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


def leer_bandas():
    """Lee n y los intervalos. Si la primera línea trae una semilla, los intervalos se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        d = generar(2 * n, primera[1], 1000000)
        return [(d[2 * i] % 100000, d[2 * i] % 100000 + 1 + d[2 * i + 1] % 300) for i in range(n)]
    return [tuple(map(int, input().split())) for _ in range(n)]


bandas = leer_bandas()
n = len(bandas)

orden = sorted(range(n), key=lambda i: (bandas[i][1], i))
elegidas = []
ultimo_fin = 0                      # las horas parten en 0
for i in orden:
    inicio, fin = bandas[i]
    if inicio >= ultimo_fin:
        elegidas.append(i)
        ultimo_fin = fin

print("Bandas:", len(elegidas))
print("Termina la última:", ultimo_fin)
if n <= 20:
    print("Elegidas:", *elegidas)
```

<!-- explicacion -->
La banda que termina primero deja el escenario libre lo antes posible. Si una solución óptima empieza con otra banda, se puede cambiar por la que termina primero sin chocar con las demás, y la cantidad no cambia: repitiendo el argumento se llega a la solución voraz, así que el voraz es óptimo.

El costo lo domina el ordenamiento, O(n log n); la pasada que elige es O(n). Una banda que empieza justo cuando termina la anterior es compatible: por eso la comparación es `inicio >= ultimo_fin`.

<!-- pasos -->
1. Ordena las bandas por la hora en que terminan. Si empatan, por número.
2. Recórrelas en ese orden, recordando a qué hora termina la última que elegiste.
3. Si la banda empieza a esa hora o después, elígela y actualiza la hora.
4. Si empieza antes, sáltatela y no vuelvas a mirarla.
5. Muestra cuántas elegiste y a qué hora termina la última.

<!-- ojo -->
Una banda puede empezar justo cuando termina la anterior.
