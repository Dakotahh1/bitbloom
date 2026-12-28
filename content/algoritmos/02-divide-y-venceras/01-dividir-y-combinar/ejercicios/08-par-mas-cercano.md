---
title: Los dos puntos más cercanos
difficulty: dificil
minutes: 30
tags:
  - divide y vencerás
  - geometría
summary: Encuentra la menor distancia entre dos de 20 000 puntos del plano sin revisar todos los pares.
hints:
  - Ordena los puntos por x y pártelos en dos mitades con una línea vertical. La respuesta es la mejor de la izquierda, la mejor de la derecha o un par con un punto a cada lado.
  - text: 'Sea d la mejor distancia al cuadrado de las dos mitades. Un par que cruza y mejora a d tiene sus dos puntos a menos de √d de la línea: quédate solo con esa franja.'
    after: 2
  - text: 'Ordena la franja por y. Para cada punto, basta compararlo con los siguientes mientras la diferencia en y al cuadrado sea menor que d: en una franja así caben pocos puntos por cada uno.'
    after: 3
  - text: Para no ordenar la franja en cada llamada, haz que la función devuelva también sus puntos ordenados por y y mézclalos como en MergeSort.
    after: 4
tests:
  - in: 6 1
    out: |
      Puntos: (834774, 944153) (341196, 192870) (211034, 839795) (567130, 486902) (298089, 146746) (520123, 530802)
      Distancia al cuadrado: 3985636825
  - in: 10 4
    out: |
      Puntos: (26, 103692) (598974, 955771) (386465, 48507) (120321, 51333) (334914, 16216) (574335, 900114) (462366, 542664) (116491, 116887) (317324, 682697) (301888, 951658)
      Distancia al cuadrado: 3700214282
  - in: 20000 3
    hidden: true
    out: |
      Distancia al cuadrado: 1170
  - in: 20000 77
    hidden: true
    out: |
      Distancia al cuadrado: 136
  - in: 2 9
    hidden: true
    out: |
      Puntos: (447563, 875041) (695272, 893940)
      Distancia al cuadrado: 61716920882
---

La entrada trae `n` (al menos 2) y una semilla. La plantilla genera `n` puntos con coordenadas enteras entre 0 y 999 999; puede haber puntos repetidos. Si `n` es 10 o menos, los muestra.

Muestra el menor cuadrado de la distancia entre dos puntos distintos de la lista, es decir, el menor valor de (x₁ − x₂)² + (y₁ − y₂)². Con la entrada `6 1`:

```output
Puntos: (834774, 944153) (341196, 192870) (211034, 839795) (567130, 486902) (298089, 146746) (520123, 530802)
Distancia al cuadrado: 3985636825
```

Las pruebas grandes tienen 20 000 puntos, unos 200 millones de pares.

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


n, semilla = map(int, input().split())
valores = generar(2 * n, semilla, 1000000)
puntos = [(valores[2 * i], valores[2 * i + 1]) for i in range(n)]
if n <= 10:
    print("Puntos:", *[f"({x}, {y})" for x, y in puntos])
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


n, semilla = map(int, input().split())
valores = generar(2 * n, semilla, 1000000)
puntos = [(valores[2 * i], valores[2 * i + 1]) for i in range(n)]
if n <= 10:
    print("Puntos:", *[f"({x}, {y})" for x, y in puntos])


def dist2(p, q):
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2


def resolver(p):
    """p ordenado por x. Devuelve la menor distancia al cuadrado y los puntos ordenados por y."""
    n = len(p)
    if n <= 3:
        mejor = float("inf")
        for i in range(n):
            for j in range(i + 1, n):
                mejor = min(mejor, dist2(p[i], p[j]))
        return mejor, sorted(p, key=lambda q: q[1])
    medio = n // 2
    x_medio = p[medio][0]
    d_izq, izq = resolver(p[:medio])
    d_der, der = resolver(p[medio:])
    d = min(d_izq, d_der)

    por_y = []
    i = j = 0
    while i < len(izq) and j < len(der):
        if izq[i][1] <= der[j][1]:
            por_y.append(izq[i])
            i += 1
        else:
            por_y.append(der[j])
            j += 1
    por_y.extend(izq[i:])
    por_y.extend(der[j:])

    franja = [q for q in por_y if (q[0] - x_medio) ** 2 < d]
    for i in range(len(franja)):
        j = i + 1
        while j < len(franja) and (franja[j][1] - franja[i][1]) ** 2 < d:
            d = min(d, dist2(franja[i], franja[j]))
            j += 1
    return d, por_y


d, _ = resolver(sorted(puntos))
print("Distancia al cuadrado:", d)
```

<!-- explicacion -->
Divide: una línea vertical parte los puntos en dos mitades. Resuelve: la mejor distancia de cada mitad. Combina: solo pueden mejorar los pares que cruzan la línea, y para eso ambos puntos tienen que estar en la franja de ancho √d a cada lado. Dentro de la franja, ordenada por y, un rectángulo de d × 2d contiene muy pocos puntos separados por al menos √d, así que cada punto se compara con una cantidad constante de vecinos.

Si la función devuelve también los puntos ordenados por y, la combinación es una mezcla lineal más ese recorrido, y el algoritmo queda en T(n) = 2T(n/2) + O(n) = O(n log n). Sin esa mezcla, ordenar la franja en cada llamada daría O(n log² n), que también alcanza, pero con menos margen.

<!-- pasos -->
1. Ordena los puntos por x y divídelos por la mitad.
2. Resuelve cada mitad. La menor de las dos distancias es la mejor hasta ahora.
3. Faltan los pares con un punto en cada mitad. Solo sirven los que están cerca de la línea que las separa.
4. Recórrelos ordenados por y, y compara cada uno con los siguientes mientras la diferencia en y sea menor que la mejor distancia.
5. Con 2 o 3 puntos, compara todos los pares.

<!-- ojo -->
Trabajas con distancias al cuadrado, así que compáralas con diferencias al cuadrado.

<!-- pregunta -->
```quiz
question: Los puntos son (0, 0), (3, 4) y (3, 4). ¿Qué distancia al cuadrado se muestra?
options:
  - "0"
  - "5"
  - "25"
answer: 0
explain: Dos puntos de la lista están en el mismo lugar, así que entre ellos no hay distancia.
```
