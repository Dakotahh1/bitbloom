---
title: Arregla la búsqueda
difficulty: media
minutes: 15
tags:
  - búsqueda binaria
  - invariantes
  - depuración
summary: Corrige una búsqueda binaria que a veces no termina y a veces no encuentra lo que está.
forbid:
  - bisect
  - buscar
hints:
  - Prueba la función con la lista [10, 20] y busca 20. Sigue los valores de lo, hi y medio en cada vuelta.
  - text: 'El intervalo es semiabierto: incluye lo pero no hi. Si a[medio] < x, ¿puede x estar en la posición medio? Si a[medio] > x, ¿qué posiciones siguen siendo posibles?'
    after: 2
  - text: 'Con a[medio] < x, el invariante se conserva con lo = medio + 1. Con a[medio] > x, con hi = medio: medio queda fuera porque hi no se incluye.'
    after: 3
tests:
  - in: |-
      5
      10 20 30 40 50
      6
      20 10 50 35 5 60
    out: |
      20: posición 2
      10: posición 1
      50: posición 5
      35: no está
      5: no está
      60: no está
  - in: |-
      2
      10 20
      2
      20 10
    out: |
      20: posición 2
      10: posición 1
  - in: |-
      60
      3 11 17 20 46 48 56 63 66 71 77 81 100 107 111 118 123 128 129 132 133 140 141 144 149 151 173 181 201 204 210 212 243 253 265 269 270 271 279 290 291 299 302 305 318 320 325 335 346 352 354 356 360 362 365 373 376 380 388 396
      36
      36 329 252 86 138 283 71 62 340 374 328 89 248 47 93 192 19 165 294 327 120 84 367 320 37 361 220 1 54 165 3 11 17 380 388 396
    hidden: true
    out: |
      36: no está
      329: no está
      252: no está
      86: no está
      138: no está
      283: no está
      71: posición 10
      62: no está
      340: no está
      374: no está
      328: no está
      89: no está
      248: no está
      47: no está
      93: no está
      192: no está
      19: no está
      165: no está
      294: no está
      327: no está
      120: no está
      84: no está
      367: no está
      320: posición 46
      37: no está
      361: no está
      220: no está
      1: no está
      54: no está
      165: no está
      3: posición 1
      11: posición 2
      17: posición 3
      380: posición 58
      388: posición 59
      396: posición 60
  - in: |-
      1
      7
      3
      7 6 8
    hidden: true
    out: |
      7: posición 1
      6: no está
      8: no está
---

La función `buscar` de la plantilla debería devolver la posición de `x` en una lista ordenada sin repetidos, o −1 si no está. Su autora pensó en este invariante:

> Si `x` está en la lista, está en `a[lo..hi−1]`.

Es decir, un intervalo que incluye `lo` pero no `hi`. Sin embargo, el programa a veces se queda dando vueltas para siempre y otras veces no encuentra valores que sí están. Corrige la función para que conserve el invariante en cada vuelta. El resto del programa está bien.

La entrada trae `n`, la lista, `q` y los valores a buscar. Con:

```
5
10 20 30 40 50
6
20 10 50 35 5 60
```

La salida correcta es:

```output
20: posición 2
10: posición 1
50: posición 5
35: no está
5: no está
60: no está
```

<!-- plantilla -->
```python
def buscar(a, x):
    lo, hi = 0, len(a)
    while lo < hi:
        medio = (lo + hi) // 2
        if a[medio] == x:
            return medio
        if a[medio] < x:
            lo = medio
        else:
            hi = medio - 1
    return -1


n = int(input())
a = list(map(int, input().split()))
q = int(input())
for x in map(int, input().split()):
    i = buscar(a, x)
    print(f"{x}: posición {i + 1}" if i != -1 else f"{x}: no está")
```

<!-- solucion -->
```python
def buscar(a, x):
    lo, hi = 0, len(a)
    # Invariante: si x está en a, está en a[lo..hi-1]
    while lo < hi:
        medio = (lo + hi) // 2
        if a[medio] == x:
            return medio
        if a[medio] < x:
            lo = medio + 1
        else:
            hi = medio
    return -1


n = int(input())
a = list(map(int, input().split()))
q = int(input())
for x in map(int, input().split()):
    i = buscar(a, x)
    print(f"{x}: posición {i + 1}" if i != -1 else f"{x}: no está")
```

<!-- explicacion -->
Había dos errores, uno por cada rama. Con `lo = medio`, si lo y hi son vecinos el medio es lo y el intervalo nunca cambia: un ciclo infinito. Como `a[medio] < x`, la posición medio ya no es candidata y lo correcto es `lo = medio + 1`.

Con `hi = medio - 1` el problema era el contrario: como hi no se incluye, esa línea descartaba la posición medio − 1 sin revisarla, y x podía estar justo ahí. Como `a[medio] > x` descarta medio y todo lo que está a su derecha, basta `hi = medio`. Ninguno de los dos errores se nota en todos los casos; el invariante es lo que permite encontrarlos sin probar a ciegas.

<!-- pasos -->
1. Lee el invariante: hi es la primera posición donde x ya no puede estar.
2. Revisa con qué valores parten lo y hi, para que el tramo sea la lista completa.
3. Revisa la condición del ciclo: tiene que seguir mientras quede al menos una posición.
4. Revisa las dos actualizaciones: cada una descarta el medio, sin perder otras posiciones posibles.
5. Prueba con una lista de un elemento y con un valor que no está.

<!-- ojo -->
Puede haber más de una línea con problemas.

<!-- pregunta -->
```quiz
question: lo vale 2 y hi vale 5. Según el invariante, ¿en qué posiciones puede estar x?
options:
  - "2, 3 y 4"
  - "2, 3, 4 y 5"
  - "3, 4 y 5"
answer: 0
explain: El tramo incluye a lo, pero no a hi.
```
