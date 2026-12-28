---
title: 'Parte 1: fuerza bruta'
difficulty: media
minutes: 40
tags:
  - divide y vencerás
  - fuerza bruta
  - correctitud
summary: Calcula la silueta de un grupo de edificios revisando todos los edificios en cada borde.
tests:
  - in: |-
      6
      1 5 11
      2 7 6
      3 9 13
      12 16 7
      14 25 3
      19 22 18
    out: |
      Puntos: 8
      (1, 11) (3, 13) (9, 0) (12, 7) (16, 3) (19, 18) (22, 3) (25, 0)
      Altura máxima: 18
      Área: 200
      Revisiones: 72
  - in: |-
      2
      1 5 3
      5 8 3
    out: |
      Puntos: 2
      (1, 3) (8, 0)
      Altura máxima: 3
      Área: 21
      Revisiones: 6
  - in: |-
      5
      0 20 5
      2 18 8
      4 16 12
      6 14 15
      8 12 20
    hidden: true
    out: |
      Puntos: 10
      (0, 5) (2, 8) (4, 12) (6, 15) (8, 20) (12, 15) (14, 12) (16, 8) (18, 5) (20, 0)
      Altura máxima: 20
      Área: 240
      Revisiones: 50
  - in: 15 3
    hidden: true
    out: |
      Puntos: 13
      (31, 84) (36, 107) (38, 84) (39, 172) (54, 139) (56, 0) (59, 143) (61, 269) (85, 75) (109, 69) (115, 10) (145, 80) (175, 0)
      Altura máxima: 269
      Área: 15232
      Revisiones: 360
  - in: 300 5
    hidden: true
    out: |
      Puntos: 237
      Altura máxima: 299
      Área: 566954
      Revisiones: 165000
  - in: |-
      1
      4 9 7
    hidden: true
    out: |
      Puntos: 2
      (4, 7) (9, 0)
      Altura máxima: 7
      Área: 35
      Revisiones: 2
---

La **silueta** de un grupo de edificios es el contorno que se ve contra el cielo. Cada edificio es un rectángulo apoyado en el suelo: ocupa desde la coordenada `izq` hasta la `der`, sin incluirla, y tiene altura `alto`. La altura de la silueta en un punto x es la del edificio más alto que cubre x, o 0 si ninguno lo cubre.

La silueta se describe con sus **puntos de cambio**: pares (x, h) que dicen que en x la altura pasa a ser h, en orden creciente de x. Dos puntos seguidos nunca tienen la misma altura, y el último siempre tiene altura 0.

Calcula la silueta por **fuerza bruta**: la altura solo puede cambiar en un borde de algún edificio, así que basta recorrer los bordes distintos de menor a mayor y, en cada uno, revisar todos los edificios para saber cuál es el más alto que lo cubre. Cuenta cada edificio revisado como una revisión.

La entrada trae `n` y una línea por edificio con `izq`, `der` y `alto`; si la primera línea trae además una semilla, la plantilla genera los edificios. Muestra la cantidad de puntos de cambio y, si `n` es a lo más 20, los puntos. Después muestra la altura máxima, el área bajo la silueta y las revisiones. Con la entrada:

```
6
1 5 11
2 7 6
3 9 13
12 16 7
14 25 3
19 22 18
```

La salida es:

```output
Puntos: 8
(1, 11) (3, 13) (9, 0) (12, 7) (16, 3) (19, 18) (22, 3) (25, 0)
Altura máxima: 18
Área: 200
Revisiones: 72
```

Si dos edificios de la misma altura se tocan, como en la segunda prueba, la silueta no cambia en el borde donde se juntan.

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


def generar_edificios(n, semilla):
    """n edificios al azar, en una ciudad de ancho 10n."""
    d = generar(3 * n, semilla, 1000000)
    edificios = []
    for i in range(n):
        izq = d[3 * i] % (10 * n)
        edificios.append((izq, izq + 1 + d[3 * i + 1] % 50, 1 + d[3 * i + 2] % 300))
    return edificios


def leer_edificios():
    """Lee los edificios. Si la primera línea trae una semilla, los edificios se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        return generar_edificios(n, primera[1])
    return [tuple(map(int, input().split())) for _ in range(n)]


edificios = leer_edificios()
n = len(edificios)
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


def generar_edificios(n, semilla):
    """n edificios al azar, en una ciudad de ancho 10n."""
    d = generar(3 * n, semilla, 1000000)
    edificios = []
    for i in range(n):
        izq = d[3 * i] % (10 * n)
        edificios.append((izq, izq + 1 + d[3 * i + 1] % 50, 1 + d[3 * i + 2] % 300))
    return edificios


def leer_edificios():
    """Lee los edificios. Si la primera línea trae una semilla, los edificios se generan."""
    primera = list(map(int, input().split()))
    n = primera[0]
    if len(primera) == 2:
        return generar_edificios(n, primera[1])
    return [tuple(map(int, input().split())) for _ in range(n)]


def fuerza_bruta(edificios):
    """La silueta como lista de (x, altura), y las revisiones hechas."""
    xs = sorted({x for izq, der, _ in edificios for x in (izq, der)})
    silueta, revisiones = [], 0
    for x in xs:
        altura = 0
        for izq, der, alto in edificios:
            revisiones += 1
            if izq <= x < der and alto > altura:
                altura = alto
        if altura != (silueta[-1][1] if silueta else 0):
            silueta.append((x, altura))
    return silueta, revisiones


def informe(silueta):
    print("Puntos:", len(silueta))
    if n <= 20:
        print(*[f"({x}, {h})" for x, h in silueta])
    print("Altura máxima:", max(h for _, h in silueta))
    area = sum((silueta[k + 1][0] - silueta[k][0]) * silueta[k][1] for k in range(len(silueta) - 1))
    print("Área:", area)


edificios = leer_edificios()
n = len(edificios)
silueta, revisiones = fuerza_bruta(edificios)
informe(silueta)
print("Revisiones:", revisiones)
```

<!-- explicacion -->
La fuerza bruta es correcta casi por definición: entre dos bordes consecutivos ningún edificio empieza ni termina, así que la altura no cambia, y en cada borde se revisan todos los edificios para encontrar el más alto que lo cubre. Agregar un punto solo cuando la altura cambia deja la silueta sin puntos repetidos.

Cuesta O(n²): hay hasta 2n bordes distintos y en cada uno se revisan los n edificios. Es lenta, pero es fácil convencerse de que es correcta, y por eso sirve como referencia para comprobar el algoritmo más rápido de la parte 2 en casos chicos.
