---
title: Bases de ambulancias
difficulty: media
minutes: 28
tags:
  - greedy
  - cobertura máxima
  - NP-hard
summary: Ubica bases para cubrir la mayor cantidad de personas con una heurística voraz y compárala con el óptimo.
hints:
  - Guarda los barrios que cubre cada sitio en un conjunto. Lo que agrega un sitio es la población de `cubre[s] - cubiertos`.
  - text: 'Para el óptimo, recorre los tamaños de 1 a k y, en cada uno, `combinations(range(m), tam)`. Reemplaza al mejor solo si cubre estrictamente más: así quedan las combinaciones más chicas y, entre ellas, la primera.'
    after: 2
tests:
  - in: |-
      8 5 2
      1200 800 1500 900 1100 700 1300 600
      5 1 2 3 4 5
      3 0 1 2
      4 3 4 5 6
      2 6 7
      2 0 7
    out: |
      Sitio 0: +5000 personas
      Sitio 3: +1900 personas
      Voraz: 6900 de 8100 personas
      Óptimo: 7500 personas con los sitios 1 2
  - in: |-
      5 4 3
      500 300 800 200 400
      2 0 1
      3 2 3 4
      2 1 2
      1 4
    out: |
      Sitio 1: +1400 personas
      Sitio 0: +800 personas
      Bases sin usar: 1
      Voraz: 2200 de 2200 personas
      Óptimo: 2200 personas con los sitios 0 1
  - in: |-
      30 18 5
      3300 3000 2200 3600 3500 2500 3100 200 1100 1000 2900 3900 100 2100 1900 2300 1500 2000 900 3900 500 1400 3300 2000 3800 3600 1200 2200 1200 2500
      3 14 20 26
      3 0 14 22
      6 11 13 22 23 26 29
      4 8 11 23 27
      6 1 3 5 11 23 24
      5 8 9 21 26 27
      3 7 27 29
      5 3 5 6 7 19
      7 0 1 9 12 17 27 28
      3 3 4 27
      5 1 7 11 12 18
      2 7 22
      4 9 13 14 28
      2 13 29
      7 0 1 3 6 13 16 26
      7 6 15 21 22 23 24 28
      4 9 18 27 28
      6 0 12 15 16 25 26
    hidden: true
    out: |
      Sitio 4: +18800 personas
      Sitio 17: +12000 personas
      Sitio 15: +9000 personas
      Sitio 9: +5700 personas
      Sitio 12: +5000 personas
      Voraz: 50500 de 66700 personas
      Óptimo: 53700 personas con los sitios 2 7 8 15 17
  - in: |-
      25 15 3
      1000 3200 3300 1900 1200 1100 1700 1100 300 2800 3100 3800 700 1300 2000 3600 900 800 3100 600 2100 2300 3200 600 3200
      3 0 7 11
      7 0 9 11 13 14 17 22
      5 8 9 12 20 21
      2 9 11
      2 7 22
      4 0 1 6 11
      2 2 21
      6 0 10 12 13 19 22
      2 9 11
      6 2 6 13 14 21 23
      2 3 16
      5 2 11 15 16 23
      4 2 13 14 21
      5 1 11 12 19 22
      7 7 11 15 16 20 22 24
    hidden: true
    out: |
      Sitio 14: +17900 personas
      Sitio 9: +11200 personas
      Sitio 7: +5400 personas
      Voraz: 34500 de 48900 personas
      Óptimo: 34500 personas con los sitios 7 9 14
  - in: |-
      20 12 1
      3200 3000 600 900 2500 300 400 1400 1300 1200 2000 600 400 2700 1000 2300 2000 3600 1300 3100
      7 0 1 5 7 12 14 15
      5 5 10 11 12 15
      5 4 7 10 14 19
      7 0 4 5 13 16 17 18
      5 1 3 6 14 15
      6 4 6 8 13 17 19
      2 2 10
      3 2 3 13
      3 8 14 19
      4 5 10 13 15
      7 0 6 7 8 9 17 18
      5 1 3 12 14 18
    hidden: true
    out: |
      Sitio 3: +15600 personas
      Voraz: 15600 de 33800 personas
      Óptimo: 15600 personas con los sitios 3
  - in: |-
      30 18 4
      1900 300 3200 100 3400 2100 1300 3000 3200 3600 2400 3900 1000 3500 1700 3400 3000 2600 2200 3900 1500 900 3100 300 3300 300 1000 300 3200 3400
      8 0 3 4 6 7 9 13 17
      5 3 8 22 23 29
      3 2 14 17
      7 0 4 22 23 24 25 27
      6 0 4 19 20 22 26
      7 5 6 8 10 19 26 29
      5 4 9 17 25 28
      6 0 5 13 17 20 26
      9 0 2 7 8 15 19 20 26 28
      9 4 8 12 13 16 19 20 25 26
      5 8 11 20 21 26
      3 0 25 29
      5 11 17 19 22 28
      5 2 7 18 22 29
      9 8 10 12 18 21 24 25 26 28
      7 0 8 12 15 26 27 29
      9 3 4 5 7 9 14 15 23 27
      6 2 3 8 19 25 26
    hidden: true
    out: |
      Sitio 8: +24300 personas
      Sitio 0: +14500 personas
      Sitio 14: +10100 personas
      Sitio 12: +7000 personas
      Voraz: 55900 de 67000 personas
      Óptimo: 57000 personas con los sitios 9 13 14 16
---

Una ciudad quiere instalar `k` bases de ambulancias. Hay `m` sitios posibles, numerados desde 0, y cada uno cubre algunos de los `b` barrios, cuyas poblaciones se conocen. Se quiere cubrir la mayor cantidad posible de personas, y un barrio cubierto por varias bases cuenta una sola vez. Es el problema de la **cobertura máxima**, que es NP-hard.

La heurística voraz instala una base a la vez, en el sitio que agrega más personas todavía no cubiertas; si empatan, en el de menor número, y si ningún sitio agrega a nadie, se detiene. Compárala con el óptimo: entre todas las formas de elegir a lo más `k` sitios, la que cubre más personas; si empatan, la que usa menos sitios y, entre esas, la que tiene el primer sitio más chico y, si también empatan, el segundo, y así.

La primera línea trae `b`, `m` y `k`; la segunda, la población de cada barrio, numerados desde 0, y cada una de las `m` líneas siguientes, la cantidad de barrios que cubre un sitio y sus números. Muestra cada base que instala el voraz con las personas que agrega, las bases que quedaron sin usar si se detuvo antes, el total del voraz y el óptimo con sus sitios. Con la entrada:

```
8 5 2
1200 800 1500 900 1100 700 1300 600
5 1 2 3 4 5
3 0 1 2
4 3 4 5 6
2 6 7
2 0 7
```

La salida es:

```output
Sitio 0: +5000 personas
Sitio 3: +1900 personas
Voraz: 6900 de 8100 personas
Óptimo: 7500 personas con los sitios 1 2
```

Con la entrada:

```
5 4 3
500 300 800 200 400
2 0 1
3 2 3 4
2 1 2
1 4
```

el voraz cubre a todos con dos bases y se detiene:

```output
Sitio 1: +1400 personas
Sitio 0: +800 personas
Bases sin usar: 1
Voraz: 2200 de 2200 personas
Óptimo: 2200 personas con los sitios 0 1
```

Hay hasta 30 barrios, 18 sitios y 5 bases.

<!-- plantilla -->
```python
from itertools import combinations

b, m, k = map(int, input().split())
poblacion = list(map(int, input().split()))
cubre = []
for _ in range(m):
    datos = list(map(int, input().split()))
```

<!-- solucion -->
```python
from itertools import combinations

b, m, k = map(int, input().split())
poblacion = list(map(int, input().split()))
cubre = []
for _ in range(m):
    datos = list(map(int, input().split()))
    cubre.append(set(datos[1:]))


def personas(barrios):
    return sum(poblacion[x] for x in barrios)


cubiertos = set()
elegidos = []
for _ in range(k):
    mejor_sitio, mejor_ganancia = None, 0
    for s in range(m):
        ganancia = personas(cubre[s] - cubiertos)
        if ganancia > mejor_ganancia:
            mejor_sitio, mejor_ganancia = s, ganancia
    if mejor_sitio is None:
        break
    print(f"Sitio {mejor_sitio}: +{mejor_ganancia} personas")
    cubiertos |= cubre[mejor_sitio]
    elegidos.append(mejor_sitio)
if len(elegidos) < k:
    print("Bases sin usar:", k - len(elegidos))
print(f"Voraz: {personas(cubiertos)} de {sum(poblacion)} personas")

optimo, sitios = -1, ()
for tam in range(1, k + 1):
    for grupo in combinations(range(m), tam):
        p = personas(set().union(*(cubre[s] for s in grupo)))
        if p > optimo:
            optimo, sitios = p, grupo
print(f"Óptimo: {optimo} personas con los sitios", *sitios)
```

<!-- explicacion -->
El voraz cuesta O(k · m · b). El óptimo revisa todas las combinaciones de hasta k sitios: con 18 sitios y 5 bases son unas 12 600, pero con 60 sitios y 10 bases serían más de 90 mil millones. En el ejemplo, el voraz instala primero el sitio 0, el que más cubre, y después ninguna base logra completar bien lo que falta; los sitios 1 y 2 juntos cubren más, aunque ninguno sea el mejor por sí solo.

Para la cobertura máxima se demuestra que el voraz siempre cubre al menos 1 − (1 − 1/k)ᵏ del óptimo, más del 63 % para cualquier k, y se sabe que ningún algoritmo polinomial puede garantizar más, salvo que P = NP.

<!-- pasos -->
1. Guarda en un conjunto los barrios que cubre cada sitio.
2. En cada paso, calcula cuántas personas nuevas sumaría cada sitio: solo las de barrios que aún no están cubiertos.
3. Elige el que más suma. Si empatan, el de menor número.
4. Si ninguno suma a nadie, detente y cuenta las bases que sobran.
5. Para el óptimo, prueba todos los grupos de sitios, empezando por los más chicos. Cambia solo si cubre a más personas.

<!-- ojo -->
Se cuentan personas, no barrios: uno solo puede valer más que tres.

<!-- pregunta -->
```quiz
question: Los barrios 0, 1 y 2 tienen 300, 500 y 200 personas, y el 1 ya está cubierto. ¿Cuánto suma un sitio que cubre el 1 y el 2?
options:
  - "200"
  - "500"
  - "700"
answer: 0
explain: "El barrio 1 no se cuenta dos veces: solo quedan las personas del 2."
```
