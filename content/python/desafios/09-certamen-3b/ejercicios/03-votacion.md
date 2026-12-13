---
title: Dos formas de contar votos
difficulty: dificil
minutes: 35
tags:
  - listas
  - tuplas
  - sort
summary: Cuenta los mismos votos por mayoría simple y con el conteo de Borda, y compara los ganadores.
tests:
  - in: |-
      3
      Ana Bruno Carla
      7
      Bruno Ana Carla
      Bruno Ana Carla
      Bruno Ana Carla
      Carla Ana Bruno
      Carla Ana Bruno
      Ana Carla Bruno
      Ana Carla Bruno
    out: |
      Ana: 9 (2 en primer lugar)
      Bruno: 6 (3 en primer lugar)
      Carla: 6 (2 en primer lugar)
      Mayoría simple: Bruno
      Borda: Ana
  - in: |-
      2
      Sol Luna
      3
      Sol Luna
      Luna Sol
      Sol Luna
    out: |
      Sol: 2 (2 en primer lugar)
      Luna: 1 (1 en primer lugar)
      Mayoría simple: Sol
      Borda: Sol
  - in: |-
      4
      Pia Ema Rut Ivo
      4
      Pia Ema Rut Ivo
      Ema Pia Ivo Rut
      Rut Ivo Pia Ema
      Ivo Rut Ema Pia
    hidden: true
    out: |
      Ema: 6 (1 en primer lugar)
      Ivo: 6 (1 en primer lugar)
      Pia: 6 (1 en primer lugar)
      Rut: 6 (1 en primer lugar)
      Mayoría simple: Ema
      Borda: Ema
  - in: |-
      3
      Zeta Alfa Beta
      1
      Beta Zeta Alfa
    hidden: true
    out: |
      Beta: 2 (1 en primer lugar)
      Zeta: 1 (0 en primer lugar)
      Alfa: 0 (0 en primer lugar)
      Mayoría simple: Beta
      Borda: Beta
  - in: |-
      4
      A B C D
      5
      A B C D
      A C B D
      B C D A
      C B D A
      D B C A
    hidden: true
    out: |
      B: 10 (1 en primer lugar)
      C: 9 (1 en primer lugar)
      A: 6 (2 en primer lugar)
      D: 5 (1 en primer lugar)
      Mayoría simple: A
      Borda: B
---

En una elección con `c` candidatos, cada votante ordena a todos los candidatos, de su favorito al que menos le gusta. Hay dos formas de decidir quién gana:

- **Mayoría simple:** gana quien queda primero en más votos.
- **Conteo de Borda:** en cada voto, el primero recibe `c - 1` puntos, el segundo `c - 2` y así hasta el último, que recibe 0. Gana quien suma más puntos.

Lee `c`, los nombres de los candidatos en una línea separados por espacios, la cantidad de votos `v` y los `v` votos, cada uno con los nombres en orden. Muestra la tabla de Borda de mayor a menor puntaje con cuántas veces quedó primero cada candidato, y después el ganador de cada método. En un empate, ya sea en la tabla o en un ganador, va primero el nombre que está antes en orden alfabético.

Con la entrada:

```
3
Ana Bruno Carla
7
Bruno Ana Carla
Bruno Ana Carla
Bruno Ana Carla
Carla Ana Bruno
Carla Ana Bruno
Ana Carla Bruno
Ana Carla Bruno
```

La salida es:

```output
Ana: 9 (2 en primer lugar)
Bruno: 6 (3 en primer lugar)
Carla: 6 (2 en primer lugar)
Mayoría simple: Bruno
Borda: Ana
```

<!-- plantilla -->
```python
c = int(input())
nombres = input().split()

```

<!-- solucion -->
```python
c = int(input())
nombres = input().split()
puntos = []
primeros = []
for i in range(c):
    puntos.append(0)
    primeros.append(0)

v = int(input())
for k in range(v):
    voto = input().split()
    for lugar in range(c):
        pos = nombres.index(voto[lugar])
        puntos[pos] += c - 1 - lugar
    primeros[nombres.index(voto[0])] += 1

tabla = []
for i in range(c):
    tabla.append((-puntos[i], nombres[i], primeros[i]))
tabla.sort()
for negativo, nombre, veces in tabla:
    print(f"{nombre}: {-negativo} ({veces} en primer lugar)")

mayoria = []
for i in range(c):
    mayoria.append((-primeros[i], nombres[i]))
mayoria.sort()
print(f"Mayoría simple: {mayoria[0][1]}")
print(f"Borda: {tabla[0][1]}")
```

<!-- explicacion -->
Dos listas paralelas a `nombres` acumulan los puntos de Borda y los primeros lugares, y `index` traduce cada nombre del voto a su posición. El candidato que va en el lugar `lugar` (desde 0) recibe `c - 1 - lugar` puntos. Ordenar tuplas con el puntaje en negativo deja el mayor primero y desempata por nombre; lo mismo sirve para encontrar al ganador por mayoría.
