---
title: 'Parte 3: el experimento'
difficulty: media
minutes: 40
tags:
  - divide y vencerás
  - experimentos
  - razón de duplicación
summary: Compara cuántas operaciones hacen ambos algoritmos al duplicar la cantidad de edificios.
tests:
  - in: 1000 7
    out: |
      1000 edificios: fuerza bruta 1797000, divide y vencerás 17904
      2000 edificios: fuerza bruta 7180000 (4.00 veces), divide y vencerás 39708 (2.22 veces)
      4000 edificios: fuerza bruta 28956000 (4.03 veces), divide y vencerás 87656 (2.21 veces)
      8000 edificios: fuerza bruta 115904000 (4.00 veces), divide y vencerás 191443 (2.18 veces)
      Con 8000 edificios, la fuerza bruta haría 605 veces más operaciones
  - in: 50 5
    out: |
      50 edificios: fuerza bruta 4450, divide y vencerás 504
      100 edificios: fuerza bruta 18500 (4.16 veces), divide y vencerás 1175 (2.33 veces)
      200 edificios: fuerza bruta 72600 (3.92 veces), divide y vencerás 2715 (2.31 veces)
      400 edificios: fuerza bruta 293600 (4.04 veces), divide y vencerás 6189 (2.28 veces)
      Con 400 edificios, la fuerza bruta haría 47 veces más operaciones
  - in: 500 3
    hidden: true
    out: |
      500 edificios: fuerza bruta 453000, divide y vencerás 7950
      1000 edificios: fuerza bruta 1805000 (3.98 veces), divide y vencerás 17965 (2.26 veces)
      2000 edificios: fuerza bruta 7222000 (4.00 veces), divide y vencerás 39843 (2.22 veces)
      4000 edificios: fuerza bruta 29060000 (4.02 veces), divide y vencerás 87437 (2.19 veces)
      Con 4000 edificios, la fuerza bruta haría 332 veces más operaciones
  - in: 200 11
    hidden: true
    out: |
      200 edificios: fuerza bruta 71400, divide y vencerás 2753
      400 edificios: fuerza bruta 286000 (4.01 veces), divide y vencerás 6186 (2.25 veces)
      800 edificios: fuerza bruta 1147200 (4.01 veces), divide y vencerás 13977 (2.26 veces)
      1600 edificios: fuerza bruta 4649600 (4.05 veces), divide y vencerás 31081 (2.22 veces)
      Con 1600 edificios, la fuerza bruta haría 149 veces más operaciones
---

Compara los dos algoritmos con un experimento que no depende del reloj: contando operaciones. La entrada trae un tamaño `n` y una semilla. Para cada tamaño `n`, `2n`, `4n` y `8n`, genera los edificios con la función `generar_edificios` de la plantilla y la misma semilla, y calcula:

- las **revisiones** que haría la fuerza bruta, sin ejecutarla: la cantidad de bordes distintos por la cantidad de edificios;
- los **puntos procesados al mezclar** de divide y vencerás, ejecutándolo.

La plantilla es la solución de la parte 2. Muestra una línea por tamaño, con la razón respecto del tamaño anterior con dos decimales, y termina con cuántas veces más operaciones haría la fuerza bruta con el tamaño mayor, redondeado hacia abajo. Con la entrada `1000 7`:

```output
1000 edificios: fuerza bruta 1797000, divide y vencerás 17904
2000 edificios: fuerza bruta 7180000 (4.00 veces), divide y vencerás 39708 (2.22 veces)
4000 edificios: fuerza bruta 28956000 (4.03 veces), divide y vencerás 87656 (2.21 veces)
8000 edificios: fuerza bruta 115904000 (4.00 veces), divide y vencerás 191443 (2.18 veces)
Con 8000 edificios, la fuerza bruta haría 605 veces más operaciones
```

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


n, semilla = map(int, input().split())
anterior = None
for tam in (n, 2 * n, 4 * n, 8 * n):
    edificios = generar_edificios(tam, semilla)
    bruta = len({x for izq, der, _ in edificios for x in (izq, der)}) * tam
    procesados = 0
    silueta_dyv(0, tam)
    if anterior is None:
        print(f"{tam} edificios: fuerza bruta {bruta}, divide y vencerás {procesados}")
    else:
        print(f"{tam} edificios: fuerza bruta {bruta} ({bruta / anterior[0]:.2f} veces),"
              f" divide y vencerás {procesados} ({procesados / anterior[1]:.2f} veces)")
    anterior = (bruta, procesados)
print(f"Con {8 * n} edificios, la fuerza bruta haría {anterior[0] // anterior[1]} veces más operaciones")
```

<!-- explicacion -->
Al duplicar la cantidad de edificios, la razón de la fuerza bruta se acerca a 4: es cuadrática. La de divide y vencerás queda un poco sobre 2, por el factor log n, como se espera de O(n log n): (2n log 2n) / (n log n) = 2 · (1 + 1/log₂ n). La diferencia crece con el tamaño: con 8000 edificios, la fuerza bruta ya haría cientos de veces más operaciones.

Contar operaciones da resultados exactos y repetibles, y permite calcular el costo de un algoritmo lento sin esperar a que termine. Pero no incluye todo: el tiempo real también depende de la memoria, del intérprete y de cuánto cuesta cada operación. Por eso, en un informe conviene combinar los conteos con mediciones de tiempo repetidas.
