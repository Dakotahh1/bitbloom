---
title: Mezclar dos listas ordenadas
difficulty: facil
minutes: 10
tags:
  - merge
  - divide y vencerás
summary: Escribe la mezcla de MergeSort y cuenta cuántas comparaciones hace.
forbid:
  - ordenar
  - heapq
hints:
  - Usa dos índices, uno por lista. Mientras queden elementos en ambas, compara los dos primeros sin usar y agrega el menor.
  - text: Cuando una lista se acaba, lo que queda de la otra ya está ordenado y va completo al final, sin más comparaciones.
    after: 2
tests:
  - in: |-
      4
      1 4 9 12
      5
      2 3 10 15 20
    out: |
      1 2 3 4 9 10 12 15 20
      Comparaciones: 7
  - in: |-
      3
      5 5 7
      2
      5 6
    out: |
      5 5 5 6 7
      Comparaciones: 4
  - in: |-
      0

      3
      1 2 3
    hidden: true
    out: |
      1 2 3
      Comparaciones: 0
  - in: |-
      150
      2 4 6 9 11 16 22 22 24 27 38 39 44 45 47 47 48 49 49 50 52 53 57 59 62 65 68 69 73 74 84 84 92 95 96 98 101 101 102 103 107 109 110 117 123 129 129 130 130 133 135 137 140 140 142 145 152 152 155 158 165 171 174 179 180 182 199 203 208 210 210 211 215 218 220 220 223 224 224 226 235 238 240 242 246 248 260 260 260 264 266 268 268 273 280 281 283 283 285 292 293 300 301 303 306 309 318 334 336 338 340 340 340 342 346 350 352 352 356 360 365 375 375 382 384 391 398 400 406 414 418 423 425 432 436 441 452 454 455 457 457 470 477 479 481 482 485 494 495 497
      120
      3 3 4 5 8 8 9 18 19 19 23 24 35 40 42 47 50 56 56 57 61 64 70 71 73 73 77 97 105 107 108 116 123 126 128 135 144 157 172 186 187 188 189 200 202 209 213 217 217 219 221 229 234 235 237 239 241 245 248 251 252 253 255 257 263 264 269 269 271 271 290 291 295 299 300 300 300 304 322 323 344 344 345 348 351 356 359 360 363 364 373 374 384 390 395 405 406 406 406 416 418 420 427 431 443 453 454 455 456 459 462 463 465 466 468 469 473 477 482 500
    hidden: true
    out: |
      2 3 3 4 4 5 6 8 8 9 9 11 16 18 19 19 22 22 23 24 24 27 35 38 39 40 42 44 45 47 47 47 48 49 49 50 50 52 53 56 56 57 57 59 61 62 64 65 68 69 70 71 73 73 73 74 77 84 84 92 95 96 97 98 101 101 102 103 105 107 107 108 109 110 116 117 123 123 126 128 129 129 130 130 133 135 135 137 140 140 142 144 145 152 152 155 157 158 165 171 172 174 179 180 182 186 187 188 189 199 200 202 203 208 209 210 210 211 213 215 217 217 218 219 220 220 221 223 224 224 226 229 234 235 235 237 238 239 240 241 242 245 246 248 248 251 252 253 255 257 260 260 260 263 264 264 266 268 268 269 269 271 271 273 280 281 283 283 285 290 291 292 293 295 299 300 300 300 300 301 303 304 306 309 318 322 323 334 336 338 340 340 340 342 344 344 345 346 348 350 351 352 352 356 356 359 360 360 363 364 365 373 374 375 375 382 384 384 390 391 395 398 400 405 406 406 406 406 414 416 418 418 420 423 425 427 431 432 436 441 443 452 453 454 454 455 455 456 457 457 459 462 463 465 466 468 469 470 473 477 477 479 481 482 482 485 494 495 497 500
      Comparaciones: 269
  - in: |-
      3
      10 20 30
      3
      1 2 3
    hidden: true
    out: |
      1 2 3 10 20 30
      Comparaciones: 3
---

Lee dos listas ordenadas de menor a mayor: primero `n` y la primera lista, después `m` y la segunda. Mézclalas en una sola lista ordenada recorriéndolas una vez, y muestra cuántas comparaciones entre elementos hiciste. Cuando los dos primeros son iguales, va primero el de la primera lista.

Con la entrada:

```
4
1 4 9 12
5
2 3 10 15 20
```

La salida es:

```output
1 2 3 4 9 10 12 15 20
Comparaciones: 7
```

Si una lista viene vacía, su línea está en blanco. La mezcla es el ejercicio: no se puede usar `sorted`, `sort` ni `heapq`.

<!-- plantilla -->
```python
n = int(input())
a = list(map(int, input().split()))
m = int(input())
b = list(map(int, input().split()))
```

<!-- solucion -->
```python
n = int(input())
a = list(map(int, input().split()))
m = int(input())
b = list(map(int, input().split()))

resultado = []
comparaciones = 0
i = j = 0
while i < n and j < m:
    comparaciones += 1
    if a[i] <= b[j]:
        resultado.append(a[i])
        i += 1
    else:
        resultado.append(b[j])
        j += 1
resultado.extend(a[i:])
resultado.extend(b[j:])

print(*resultado)
print("Comparaciones:", comparaciones)
```

<!-- explicacion -->
El invariante de la mezcla es: al comienzo de cada vuelta, `resultado` tiene los i + j elementos más pequeños de las dos listas, en orden. Se mantiene porque el menor de lo que queda está al principio de alguna de las dos listas, y esos son justo los que se comparan.

Cada comparación agrega un elemento, así que hay a lo más n + m − 1: la mezcla es O(n + m). Hay menos cuando una lista se acaba pronto, como en la última prueba, donde basta con 3 comparaciones. Que la combinación sea lineal es lo que hace a MergeSort O(n log n).

<!-- pasos -->
1. Lleva una posición en cada lista, las dos desde el comienzo.
2. Mientras queden elementos en las dos, compara los que tocan y suma una comparación.
3. Pasa el menor al resultado y avanza solo en su lista. Si son iguales, pasa el de la primera.
4. Cuando una se termina, agrega lo que queda de la otra, sin comparar.

<!-- ojo -->
Una de las listas puede venir vacía, con su línea en blanco.
