---
title: El algoritmo de Graham
difficulty: facil
minutes: 15
tags:
  - greedy
  - makespan
  - montículos
summary: Reparte trabajos entre máquinas iguales enviando cada uno a la menos cargada, y compara con la cota inferior.
hints:
  - 'Guarda las máquinas en un montículo de pares `(carga, máquina)`: `heappop` entrega la menos cargada y, si empatan, la de menor número.'
  - text: Lleva además una lista de trabajos por máquina. La cota inferior es el mayor entre el trabajo más largo y el promedio por máquina redondeado hacia arriba, `-(-total // m)`.
    after: 2
tests:
  - in: |-
      8 3
      5 2 7 4 6 3 8 1
    out: |
      Máquina 0: trabajos 0 4, carga 11
      Máquina 1: trabajos 1 3 5 7, carga 10
      Máquina 2: trabajos 2 6, carga 15
      Makespan: 15
      Cota inferior: 12
  - in: |-
      3 5
      4 4 4
    out: |
      Máquina 0: trabajos 0, carga 4
      Máquina 1: trabajos 1, carga 4
      Máquina 2: trabajos 2, carga 4
      Máquina 3: sin trabajos
      Máquina 4: sin trabajos
      Makespan: 4
      Cota inferior: 4
  - in: |-
      15 4
      3 30 7 5 10 23 29 8 16 1 24 2 4 11 17
    hidden: true
    out: |
      Máquina 0: trabajos 0 4 7 8, carga 37
      Máquina 1: trabajos 1 11 12 13, carga 47
      Máquina 2: trabajos 2 6 14, carga 53
      Máquina 3: trabajos 3 5 9 10, carga 53
      Makespan: 53
      Cota inferior: 48
  - in: 200000 50 7
    hidden: true
    out: |
      Makespan: 202051
      Cota inferior: 201992
  - in: 100000 1000 3
    hidden: true
    out: |
      Makespan: 5114
      Cota inferior: 5050
  - in: |-
      13 4
      1 1 1 1 1 1 1 1 1 1 1 1 4
    hidden: true
    out: |
      Máquina 0: trabajos 0 4 8 12, carga 7
      Máquina 1: trabajos 1 5 9, carga 3
      Máquina 2: trabajos 2 6 10, carga 3
      Máquina 3: trabajos 3 7 11, carga 3
      Makespan: 7
      Cota inferior: 4
---

Una imprenta tiene `m` máquinas iguales, numeradas desde 0, y `n` trabajos que llegan en orden, también numerados desde 0. Aplica el algoritmo de Graham: cada trabajo va a la máquina menos cargada en ese momento y, si empatan, a la de menor número.

La primera línea trae `n` y `m`, y la segunda, las duraciones; si la primera línea trae además una semilla, la plantilla genera duraciones entre 1 y 100. Si `n` es a lo más 20, muestra por cada máquina sus trabajos y su carga, o `sin trabajos`. Después muestra el makespan y la cota inferior de la lección: el mayor entre el trabajo más largo y el promedio por máquina redondeado hacia arriba. Con la entrada:

```
8 3
5 2 7 4 6 3 8 1
```

La salida es:

```output
Máquina 0: trabajos 0 4, carga 11
Máquina 1: trabajos 1 3 5 7, carga 10
Máquina 2: trabajos 2 6, carga 15
Makespan: 15
Cota inferior: 12
```

Las pruebas grandes tienen 200 000 trabajos.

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


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)
```

<!-- solucion -->
```python
import heapq

def generar(n, semilla, tope):
    """n enteros entre 0 y tope - 1. La misma semilla da siempre los mismos datos."""
    x = semilla
    datos = []
    for _ in range(n):
        x = (x * 6364136223846793005 + 1442695040888963407) & 0xFFFFFFFFFFFFFFFF
        datos.append((x >> 33) % tope)
    return datos


def leer_trabajos():
    """Lee n, m y las duraciones. Si la primera línea trae una semilla, las duraciones se generan."""
    primera = list(map(int, input().split()))
    n, m = primera[0], primera[1]
    if len(primera) == 3:
        return m, [1 + x for x in generar(n, primera[2], 100)]
    return m, list(map(int, input().split()))


m, duraciones = leer_trabajos()
n = len(duraciones)

cargas = [(0, j) for j in range(m)]
trabajos = [[] for _ in range(m)]
for i, d in enumerate(duraciones):
    carga, j = heapq.heappop(cargas)
    trabajos[j].append(i)
    heapq.heappush(cargas, (carga + d, j))

carga_de = [0] * m
for carga, j in cargas:
    carga_de[j] = carga

if n <= 20:
    for j in range(m):
        if trabajos[j]:
            print(f"Máquina {j}: trabajos {' '.join(map(str, trabajos[j]))}, carga {carga_de[j]}")
        else:
            print(f"Máquina {j}: sin trabajos")
print("Makespan:", max(carga_de))
print("Cota inferior:", max(max(duraciones), -(-sum(duraciones) // m)))
```

<!-- explicacion -->
Con un montículo de pares (carga, máquina), elegir la menos cargada y actualizarla cuesta O(log m), así que Graham completo cuesta O(n log m). La lista de trabajos de cada máquina se arma en el mismo recorrido.

La cota inferior no dice cuánto mide el óptimo, pero sí cuánto mide como mínimo: si Graham la alcanza, su solución es óptima, y si no, la diferencia acota cuánto se podría mejorar. La garantía de la lección asegura además que Graham nunca pasa de 2 − 1/m veces el óptimo.

<!-- pasos -->
1. Guarda la carga de cada máquina en un montículo, junto con su número.
2. Para cada trabajo, saca la menos cargada, súmale la duración y devuélvela.
3. Anota en qué máquina quedó cada trabajo.
4. El makespan es la mayor de las cargas.
5. Para la cota, toma el mayor entre el trabajo más largo y el promedio por máquina, redondeado hacia arriba.

<!-- ojo -->
Los trabajos se asignan en el orden en que llegan: aquí no se ordenan.

<!-- pregunta -->
```quiz
question: Hay 2 máquinas y los trabajos duran 3, 1, 1 y 4. ¿Con qué carga termina cada una?
options:
  - La 0 con 3 y la 1 con 6
  - La 0 con 7 y la 1 con 2
  - La 0 con 4 y la 1 con 5
answer: 0
explain: Los dos de 1 van a la máquina 1. Como lleva 2 y la otra lleva 3, el último también.
```
