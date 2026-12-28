---
title: Llenar la bolsa a granel
difficulty: facil
minutes: 14
tags:
  - greedy
  - mochila fraccionaria
summary: Llena una bolsa con productos que se pueden partir, eligiendo siempre el de mayor valor por kilo.
hints:
  - Ordena los productos de mayor a menor valor por kilo. Con la clave `(-valor / kilos, i)` el empate queda resuelto por el número del producto.
  - text: Recorre los productos llevando `min(kilos, capacidad restante)`. Solo el último que tomas puede quedar a medias; cuando la capacidad llega a 0, detente.
    after: 2
tests:
  - in: |-
      4 10
      4 20
      6 42
      3 12
      5 31
    out: |
      Producto 1: 6 kg, todo el stock
      Producto 3: 4 de 5 kg
      Valor total: 66.80
  - in: |-
      2 20
      3 9
      5 10
    out: |
      Producto 0: 3 kg, todo el stock
      Producto 1: 5 kg, todo el stock
      Espacio libre: 12 kg
      Valor total: 19.00
  - in: |-
      40 300
      9 75
      22 176
      26 48
      21 60
      22 38
      28 58
      21 188
      6 34
      3 137
      28 55
      24 76
      1 111
      5 176
      20 4
      9 38
      3 68
      27 116
      24 112
      5 66
      12 60
      16 194
      18 145
      14 172
      12 111
      21 81
      21 31
      12 153
      26 163
      9 177
      15 142
      20 192
      5 113
      22 187
      15 138
      6 76
      7 46
      17 92
      9 96
      15 68
      20 72
    hidden: true
    out: |
      Producto 11: 1 kg, todo el stock
      Producto 8: 3 kg, todo el stock
      Producto 12: 5 kg, todo el stock
      Producto 15: 3 kg, todo el stock
      Producto 31: 5 kg, todo el stock
      Producto 28: 9 kg, todo el stock
      Producto 18: 5 kg, todo el stock
      Producto 26: 12 kg, todo el stock
      Producto 34: 6 kg, todo el stock
      Producto 22: 14 kg, todo el stock
      Producto 20: 16 kg, todo el stock
      Producto 37: 9 kg, todo el stock
      Producto 30: 20 kg, todo el stock
      Producto 29: 15 kg, todo el stock
      Producto 23: 12 kg, todo el stock
      Producto 33: 15 kg, todo el stock
      Producto 6: 21 kg, todo el stock
      Producto 32: 22 kg, todo el stock
      Producto 0: 9 kg, todo el stock
      Producto 21: 18 kg, todo el stock
      Producto 1: 22 kg, todo el stock
      Producto 35: 7 kg, todo el stock
      Producto 27: 26 kg, todo el stock
      Producto 7: 6 kg, todo el stock
      Producto 36: 17 kg, todo el stock
      Producto 19: 2 de 12 kg
      Valor total: 3238.00
  - in: |-
      5 9
      2 6
      3 9
      4 8
      1 3
      6 12
    hidden: true
    out: |
      Producto 0: 2 kg, todo el stock
      Producto 1: 3 kg, todo el stock
      Producto 3: 1 kg, todo el stock
      Producto 2: 3 de 4 kg
      Valor total: 24.00
  - in: |-
      1 7
      10 33
    hidden: true
    out: |
      Producto 0: 7 de 10 kg
      Valor total: 23.10
  - in: |-
      3 10
      5 10
      5 20
      4 4
    hidden: true
    out: |
      Producto 1: 5 kg, todo el stock
      Producto 0: 5 kg, todo el stock
      Valor total: 30.00
  - in: |-
      200 2000
      26 138
      37 507
      36 246
      37 246
      57 204
      45 380
      9 80
      28 671
      41 479
      25 7
      47 439
      60 893
      3 235
      10 514
      52 719
      54 460
      41 264
      11 755
      27 758
      56 262
      57 783
      52 364
      13 727
      55 650
      24 537
      46 677
      9 725
      39 248
      47 513
      14 887
      40 48
      38 723
      38 44
      23 602
      47 588
      22 191
      19 202
      11 811
      44 573
      8 235
      11 75
      28 663
      39 574
      52 561
      45 44
      29 850
      22 665
      6 544
      1 134
      20 129
      27 313
      59 280
      37 616
      45 84
      31 539
      24 877
      54 41
      1 332
      22 163
      32 578
      35 534
      53 490
      15 690
      14 308
      52 37
      25 518
      46 165
      48 154
      17 440
      44 848
      55 225
      17 440
      38 246
      23 796
      16 611
      19 443
      14 661
      23 440
      3 329
      26 476
      6 75
      49 51
      39 9
      42 797
      20 199
      29 497
      36 404
      22 67
      19 545
      28 145
      10 889
      4 119
      24 848
      11 228
      20 315
      39 402
      19 39
      23 136
      7 374
      32 457
      38 602
      28 49
      23 552
      19 137
      52 55
      21 175
      58 563
      48 133
      58 10
      58 259
      59 893
      44 158
      6 495
      60 385
      5 358
      17 826
      53 223
      4 740
      16 687
      53 249
      34 810
      59 786
      29 204
      37 407
      40 60
      54 565
      58 58
      8 633
      9 551
      49 836
      24 551
      26 311
      10 563
      20 272
      6 386
      4 36
      11 749
      1 114
      34 738
      18 892
      6 346
      52 647
      28 169
      40 858
      44 738
      45 302
      59 785
      3 117
      7 320
      26 401
      31 404
      18 159
      51 158
      29 313
      1 543
      2 549
      17 287
      22 236
      60 258
      55 879
      24 431
      11 861
      49 825
      31 424
      17 163
      30 597
      58 554
      30 203
      50 389
      46 492
      54 200
      2 591
      58 40
      31 845
      33 188
      9 110
      1 608
      9 319
      6 513
      37 538
      47 859
      4 224
      46 768
      59 669
      45 443
      2 549
      2 800
      56 702
      10 310
      54 639
      10 670
      4 754
      33 443
      60 773
      17 236
      32 27
      39 101
      16 328
      34 521
      1 590
    hidden: true
    out: |
      Producto 176: 1 kg, todo el stock
      Producto 199: 1 kg, todo el stock
      Producto 154: 1 kg, todo el stock
      Producto 186: 2 kg, todo el stock
      Producto 57: 1 kg, todo el stock
      Producto 171: 2 kg, todo el stock
      Producto 155: 2 kg, todo el stock
      Producto 185: 2 kg, todo el stock
      Producto 191: 4 kg, todo el stock
      Producto 117: 4 kg, todo el stock
      Producto 48: 1 kg, todo el stock
      Producto 137: 1 kg, todo el stock
      Producto 78: 3 kg, todo el stock
      Producto 47: 6 kg, todo el stock
      Producto 90: 10 kg, todo el stock
      Producto 178: 6 kg, todo el stock
      Producto 112: 6 kg, todo el stock
      Producto 26: 9 kg, todo el stock
      Producto 127: 8 kg, todo el stock
      Producto 12: 3 kg, todo el stock
      Producto 161: 11 kg, todo el stock
      Producto 37: 11 kg, todo el stock
      Producto 114: 5 kg, todo el stock
      Producto 17: 11 kg, todo el stock
      Producto 136: 11 kg, todo el stock
      Producto 190: 10 kg, todo el stock
      Producto 134: 6 kg, todo el stock
      Producto 29: 14 kg, todo el stock
      Producto 128: 9 kg, todo el stock
      Producto 140: 6 kg, todo el stock
      Producto 132: 10 kg, todo el stock
      Producto 181: 4 kg, todo el stock
      Producto 22: 13 kg, todo el stock
      Producto 98: 7 kg, todo el stock
      Producto 13: 10 kg, todo el stock
      Producto 139: 18 kg, todo el stock
      Producto 115: 17 kg, todo el stock
      Producto 76: 14 kg, todo el stock
      Producto 62: 15 kg, todo el stock
      Producto 148: 7 kg, todo el stock
      Producto 118: 16 kg, todo el stock
      Producto 147: 3 kg, todo el stock
      Producto 74: 16 kg, todo el stock
      Producto 55: 24 kg, todo el stock
      Producto 177: 9 kg, todo el stock
      Producto 92: 24 kg, todo el stock
      Producto 73: 23 kg, todo el stock
      Producto 188: 10 kg, todo el stock
      Producto 46: 22 kg, todo el stock
      Producto 91: 4 kg, todo el stock
      Producto 39: 8 kg, todo el stock
      Producto 45: 29 kg, todo el stock
      Producto 88: 19 kg, todo el stock
      Producto 18: 27 kg, todo el stock
      Producto 173: 31 kg, todo el stock
      Producto 33: 23 kg, todo el stock
      Producto 68: 17 kg, todo el stock
      Producto 71: 17 kg, todo el stock
      Producto 102: 23 kg, todo el stock
      Producto 7: 28 kg, todo el stock
      Producto 120: 34 kg, todo el stock
      Producto 41: 28 kg, todo el stock
      Producto 75: 19 kg, todo el stock
      Producto 130: 24 kg, todo el stock
      Producto 24: 24 kg, todo el stock
      Producto 63: 14 kg, todo el stock
      Producto 138: 34 kg, todo el stock
      Producto 143: 40 kg, todo el stock
      Producto 93: 11 kg, todo el stock
      Producto 65: 25 kg, todo el stock
      Producto 197: 16 kg, todo el stock
      Producto 165: 30 kg, todo el stock
      Producto 69: 44 kg, todo el stock
      Producto 77: 23 kg, todo el stock
      Producto 31: 38 kg, todo el stock
      Producto 83: 42 kg, todo el stock
      Producto 79: 26 kg, todo el stock
      Producto 180: 47 kg, todo el stock
      Producto 59: 32 kg, todo el stock
      Producto 160: 24 kg, todo el stock
      Producto 54: 31 kg, todo el stock
      Producto 85: 29 kg, todo el stock
      Producto 129: 49 kg, todo el stock
      Producto 156: 17 kg, todo el stock
      Producto 162: 49 kg, todo el stock
      Producto 144: 44 kg, todo el stock
      Producto 182: 46 kg, todo el stock
      Producto 52: 37 kg, todo el stock
      Producto 159: 55 kg, todo el stock
      Producto 100: 38 kg, todo el stock
      Producto 94: 20 kg, todo el stock
      Producto 149: 26 kg, todo el stock
      Producto 198: 34 kg, todo el stock
      Producto 60: 35 kg, todo el stock
      Producto 110: 59 kg, todo el stock
      Producto 11: 60 kg, todo el stock
      Producto 42: 39 kg, todo el stock
      Producto 25: 46 kg, todo el stock
      Producto 179: 37 kg, todo el stock
      Producto 99: 19 de 32 kg
      Valor total: 58054.34
---

En una tienda a granel, cada producto tiene una cantidad de kilos disponible y un valor por todo ese stock, y se puede comprar cualquier fracción de él. Tu bolsa resiste `W` kilos: llénala con el mayor valor posible.

La primera línea trae `n` y `W`, y cada una de las `n` líneas siguientes, los kilos y el valor de un producto, numerados desde 0. Elige los productos de mayor a menor valor por kilo; si dos empatan, primero el de menor número. Por cada producto que lleves, muestra cuánto tomaste. Si al final sobra capacidad, muéstrala, y termina con el valor total con dos decimales. Con la entrada:

```
4 10
4 20
6 42
3 12
5 31
```

La salida es:

```output
Producto 1: 6 kg, todo el stock
Producto 3: 4 de 5 kg
Valor total: 66.80
```

Si los productos no alcanzan a llenar la bolsa, se llevan todos y, antes del valor total, se muestra el espacio que sobra, como en `Espacio libre: 3 kg`.

<!-- plantilla -->
```python
n, W = map(int, input().split())
productos = []
for i in range(n):
    kilos, valor = map(int, input().split())
    productos.append((kilos, valor, i))
```

<!-- solucion -->
```python
n, W = map(int, input().split())
productos = []
for i in range(n):
    kilos, valor = map(int, input().split())
    productos.append((kilos, valor, i))

productos.sort(key=lambda p: (-p[1] / p[0], p[2]))
total = 0
for kilos, valor, i in productos:
    if W == 0:
        break
    toma = min(kilos, W)
    total += valor * toma / kilos
    W -= toma
    if toma == kilos:
        print(f"Producto {i}: {kilos} kg, todo el stock")
    else:
        print(f"Producto {i}: {toma} de {kilos} kg")
if W > 0:
    print(f"Espacio libre: {W} kg")
print(f"Valor total: {total:.2f}")
```

<!-- explicacion -->
Este voraz es óptimo para la mochila fraccionaria. Si una solución lleva menos de lo posible del producto con mejor valor por kilo y algo de uno peor, cambiar kilos del peor por kilos del mejor no baja el valor; repitiendo el cambio se llega a la solución voraz. Ordenar cuesta O(n log n) y el recorrido, O(n).

Solo el último producto queda a medias: todos los anteriores caben completos. Si los productos no se pudieran partir, este mismo criterio dejaría de ser óptimo, como verás en el ejercicio «Cuando falla el voraz».

<!-- pasos -->
1. Calcula el valor por kilo de cada producto y ordénalos de mayor a menor. Si empatan, va primero el de menor número.
2. Recórrelos en ese orden y toma lo más que puedas: todo el stock, o el espacio que queda.
3. Suma la parte del valor que corresponde a lo que tomaste.
4. Muestra cada producto según si lo llevaste entero o en parte, y descuenta el espacio.
5. Cuando la bolsa se llene, detente. Si sobró espacio, muéstralo antes del total.

<!-- ojo -->
El valor que trae la entrada es por todo el stock, no por kilo.

<!-- pregunta -->
```quiz
question: La bolsa resiste 5 kilos. Hay 4 kilos que valen 20 y 3 kilos que valen 18. ¿Cuál es el valor total?
options:
  - "26.00"
  - "28.00"
  - "38.00"
answer: 1
explain: Van los 3 kilos que valen 6 cada uno, y después 2 de los que valen 5.
```
