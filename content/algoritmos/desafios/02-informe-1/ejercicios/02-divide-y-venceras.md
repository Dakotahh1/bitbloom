---
title: 'Parte 2: divide y vencerás'
difficulty: media
minutes: 50
tags:
  - divide y vencerás
  - mezcla
  - recurrencias
summary: Calcula la silueta dividiendo los edificios en dos mitades y mezclando sus siluetas como en mergesort.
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
      Puntos procesados al mezclar: 27
  - in: |-
      2
      1 5 3
      5 8 3
    out: |
      Puntos: 2
      (1, 3) (8, 0)
      Altura máxima: 3
      Área: 21
      Puntos procesados al mezclar: 4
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
      Puntos procesados al mezclar: 24
  - in: 15 3
    hidden: true
    out: |
      Puntos: 13
      (31, 84) (36, 107) (38, 84) (39, 172) (54, 139) (56, 0) (59, 143) (61, 269) (85, 75) (109, 69) (115, 10) (145, 80) (175, 0)
      Altura máxima: 269
      Área: 15232
      Puntos procesados al mezclar: 106
  - in: 10000 7
    hidden: true
    out: |
      Puntos: 7039
      Altura máxima: 300
      Área: 19309516
      Puntos procesados al mezclar: 246832
  - in: 5000 2
    hidden: true
    out: |
      Puntos: 3547
      Altura máxima: 300
      Área: 9655453
      Puntos procesados al mezclar: 113664
  - in: |-
      1
      4 9 7
    hidden: true
    out: |
      Puntos: 2
      (4, 7) (9, 0)
      Altura máxima: 7
      Área: 35
      Puntos procesados al mezclar: 0
---

La **silueta** de un grupo de edificios es el contorno que se ve contra el cielo. Cada edificio es un rectángulo apoyado en el suelo: ocupa desde la coordenada `izq` hasta la `der`, sin incluirla, y tiene altura `alto`. La altura de la silueta en un punto x es la del edificio más alto que cubre x, o 0 si ninguno lo cubre.

La silueta se describe con sus **puntos de cambio**: pares (x, h) que dicen que en x la altura pasa a ser h, en orden creciente de x. Dos puntos seguidos nunca tienen la misma altura, y el último siempre tiene altura 0.

La plantilla es la solución de la parte 1. Cámbiala para calcular la silueta con **divide y vencerás**: la silueta de un solo edificio son dos puntos, (izq, alto) y (der, 0); la de un grupo de edificios, en el orden de la entrada, se obtiene dividiéndolo en dos mitades, con la mitad izquierda hasta la posición (lo + hi) // 2 sin incluirla, calculando la silueta de cada mitad y **mezclándolas**.

La mezcla recorre los puntos de ambas siluetas en orden de x, como la mezcla de mergesort, llevando la altura actual de cada una; la altura de la silueta mezclada es la mayor de las dos. Si las dos cambian en el mismo x, se procesan juntas. Igual que antes, solo se agrega un punto cuando la altura cambia.

La salida es igual a la de la parte 1, salvo la última línea: en vez de las revisiones, muestra los **puntos procesados al mezclar**, la suma de los largos de las dos siluetas en cada mezcla. Con la entrada:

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
Puntos procesados al mezclar: 27
```

Las pruebas grandes tienen 10 000 edificios: la fuerza bruta haría cerca de 200 millones de revisiones.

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


procesados = 0


def mezclar(a, b):
    """Mezcla dos siluetas como en mergesort, llevando la altura actual de cada una."""
    global procesados
    procesados += len(a) + len(b)
    res = []
    i = j = 0
    ha = hb = 0
    while i < len(a) or j < len(b):
        if j == len(b) or (i < len(a) and a[i][0] < b[j][0]):
            x, ha = a[i]
            i += 1
        elif i == len(a) or b[j][0] < a[i][0]:
            x, hb = b[j]
            j += 1
        else:                                  # las dos siluetas cambian en el mismo x
            x, ha = a[i]
            hb = b[j][1]
            i += 1
            j += 1
        altura = max(ha, hb)
        if altura != (res[-1][1] if res else 0):
            res.append((x, altura))
    return res


def silueta_dyv(lo, hi):
    """La silueta de los edificios lo a hi - 1."""
    if hi - lo == 1:
        izq, der, alto = edificios[lo]
        return [(izq, alto), (der, 0)]
    mid = (lo + hi) // 2
    return mezclar(silueta_dyv(lo, mid), silueta_dyv(mid, hi))


def informe(silueta):
    print("Puntos:", len(silueta))
    if n <= 20:
        print(*[f"({x}, {h})" for x, h in silueta])
    print("Altura máxima:", max(h for _, h in silueta))
    area = sum((silueta[k + 1][0] - silueta[k][0]) * silueta[k][1] for k in range(len(silueta) - 1))
    print("Área:", area)


edificios = leer_edificios()
n = len(edificios)
silueta = silueta_dyv(0, n)
informe(silueta)
print("Puntos procesados al mezclar:", procesados)
```

<!-- explicacion -->
La correctitud se demuestra por inducción en la cantidad de edificios. Un edificio solo tiene la silueta de dos puntos. Si las siluetas de las dos mitades son correctas, la altura del grupo en cada x es la mayor de las dos alturas, y la mezcla recorre en orden todos los x donde alguna de las dos cambia, que son los únicos donde puede cambiar la mayor.

La silueta de k edificios tiene a lo más 2k puntos, así que mezclar dos mitades cuesta O(k), y el tiempo cumple T(n) = 2T(n/2) + O(n): O(n log n) por el teorema maestro, igual que mergesort. La recursión tiene profundidad cercana a log₂ n, unos 14 niveles con 10 000 edificios, muy lejos del límite de Python.
