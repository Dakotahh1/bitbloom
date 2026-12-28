---
title: Tres multiplicaciones en vez de cuatro
difficulty: media
minutes: 20
tags:
  - karatsuba
  - divide y vencerás
  - polinomios
summary: Multiplica polinomios con la idea de Karatsuba y cuenta las multiplicaciones de coeficientes.
hints:
  - 'Parte cada polinomio en su mitad baja y su mitad alta: A = A0 + xᵐ·A1, con m = n/2. Entonces A·B = A0B0 + xᵐ(A0B1 + A1B0) + x²ᵐ·A1B1.'
  - text: Calcula P1 = A0·B0, P2 = A1·B1 y P3 = (A0 + A1)·(B0 + B1). El término del medio es P3 − P1 − P2, así que bastan tres llamadas recursivas.
    after: 2
  - text: Para combinar, crea una lista de 2n − 1 ceros y suma P1 desde la posición 0, el término del medio desde la m y P2 desde la 2m.
    after: 3
tests:
  - in: |-
      2
      1 2
      3 4
    out: |
      3 10 8
      Multiplicaciones: 3
  - in: |-
      4
      1 0 -1 2
      2 1 0 3
    out: |
      2 1 -2 6 2 -3 6
      Multiplicaciones: 9
  - in: |-
      1
      7
      -3
    hidden: true
    out: |
      -21
      Multiplicaciones: 1
  - in: |-
      256
      6 7 0 -5 -1 -1 -5 9 7 -7 -4 -1 9 -2 -3 1 -5 -7 -4 9 2 8 -6 2 -8 -4 6 5 1 9 7 5 -9 0 -7 -1 8 4 1 9 -5 4 0 -9 -1 -6 9 8 8 4 4 7 2 -5 -5 6 -3 -5 6 -7 -6 -7 -8 -2 6 -4 -5 1 5 -1 -6 6 9 4 7 -9 -2 0 6 -5 -2 -6 2 1 -4 -1 -9 -1 3 -6 9 5 -4 3 -4 -3 -9 -1 8 2 -7 -4 6 9 -5 -9 -3 6 -9 7 0 -1 7 -1 -2 0 -8 -4 -2 -7 -6 0 7 -8 -3 -8 0 6 -9 7 -6 5 0 0 -9 -2 0 7 -3 -7 6 1 9 5 -4 5 -3 2 -6 -1 5 1 7 -8 3 -4 3 1 6 4 4 -2 2 -1 4 -2 2 -4 8 0 -9 7 -7 -7 -8 -8 -8 2 7 7 6 -1 4 -8 6 5 1 -8 -8 4 -8 6 8 9 5 2 -7 9 2 -6 5 -6 5 -3 8 -9 -3 3 3 -2 5 7 9 8 -3 -5 -5 -6 0 -2 -1 7 -7 1 -4 -4 1 1 -3 -3 0 4 1 -9 9 3 7 0 -2 -1 7 4 8 -8 -7 4 -6 -9 -7 1 -6 -3 6 -7 -9 8
      -5 7 -1 -2 2 0 3 5 -6 -3 -4 -3 7 -4 -3 6 3 -5 -8 7 3 -3 -4 -9 7 7 7 4 0 -6 -6 0 5 0 -7 8 0 4 8 1 4 8 -4 6 -2 6 -6 9 -9 2 6 2 4 5 5 7 2 5 -9 9 -7 1 1 4 -4 8 -8 6 8 3 9 -7 0 5 -6 3 -6 5 -3 -9 -9 8 -6 0 0 -9 -5 -2 7 1 -6 4 -2 9 -2 -6 -1 -6 -6 1 4 1 7 -9 -8 -2 5 -2 1 -3 -6 -1 -4 -2 4 -2 -5 -1 6 -3 5 7 0 -9 -6 6 7 9 1 1 -2 4 -5 -5 7 7 3 -8 0 -7 -9 1 1 0 -1 -1 7 -5 8 5 -1 8 -9 4 8 -8 -3 -5 -9 7 -2 -4 9 1 8 2 -3 2 -1 8 -5 -8 -4 7 -3 -7 1 8 5 0 2 9 -3 7 0 7 3 4 -4 8 -4 -7 -8 5 -9 -5 -5 4 3 -3 4 1 0 9 -9 1 -9 7 -2 5 4 -6 -4 3 -3 5 9 9 -2 1 -9 8 5 0 -5 6 1 0 -7 2 2 -3 6 -2 -3 8 -5 2 7 9 1 6 -3 -9 -6 -7 -7 3 4 1 6 3 -9 3 6 3
    hidden: true
    out: |
      -30 7 43 6 -32 17 47 -36 32 8 -137 -36 2 124 58 -82 37 -19 -161 61 139 -141 -10 -80 83 -64 159 370 18 -404 -312 55 277 132 70 -5 -40 -117 58 58 177 -285 -8 151 -265 425 9 14 10 -381 -112 154 97 209 175 109 20 -25 -158 -254 -362 104 331 74 146 -99 279 -69 22 -306 242 65 -75 73 437 142 180 37 -67 -132 262 -498 288 247 311 -260 -103 -479 520 512 -59 133 51 270 -93 -134 520 -469 278 -71 189 -160 -105 269 197 -172 -185 51 -96 297 -139 -389 -342 -218 825 -332 -443 47 185 447 -474 -97 -62 333 -936 67 -223 148 597 -56 -296 -662 -459 137 -189 -66 -275 109 -40 419 -525 574 64 -361 -158 -571 296 421 273 -219 -149 -788 -245 -65 -280 294 132 529 -416 -711 -314 49 113 -369 334 207 413 -23 -431 -55 -508 32 362 -425 459 -330 249 -120 -72 -195 257 -170 111 237 508 286 -378 -573 -755 -496 1019 -604 689 -115 -70 78 177 145 306 1123 30 21 -704 250 729 405 -16 -961 283 582 277 -442 22 -170 -4 402 -240 952 318 429 270 -905 -64 -50 607 -502 -464 -148 634 305 -528 -76 26 1110 -212 -185 1316 97 373 -187 -818 -183 -904 -806 -166 -118 -211 920 -93 370 -495 545 525 -22 119 -268 586 285 190 -574 54 842 209 -17 -848 9 53 689 265 -750 -264 578 -100 -683 -288 -74 319 794 -499 -109 661 225 -1426 -228 -506 567 738 -221 340 -577 391 342 -1109 367 -766 182 174 -1026 -567 499 -41 -1090 -291 -631 534 391 445 -103 -764 417 10 -9 832 -149 339 -295 -1054 -829 -163 392 553 -1120 391 -224 -124 419 -361 542 1047 547 341 -167 93 317 -699 -636 -378 -542 513 111 132 11 21 105 94 328 -71 86 744 -638 -722 -333 -212 -198 -115 -690 16 662 -14 215 -218 775 612 30 -277 -265 671 370 -449 228 -185 91 -51 -445 -399 222 68 522 -65 -425 625 170 30 -136 -183 107 -281 243 -479 -54 330 236 -710 474 134 0 154 -287 22 35 308 270 -600 -91 -167 -129 -195 143 -225 282 94 -42 -370 -210 306 -53 40 224 476 896 11 347 -406 -25 -218 -85 -248 -184 15 266 -249 -463 88 181 91 -27 -291 -257 -78 289 -316 -19 403 41 8 263 -344 -3 356 12 118 219 294 62 -524 -147 -353 43 250 66 -68 222 149 -265 -225 -137 87 94 5 -138 -166 116 -17 -47 261 -34 -60 156 -109 -176 -10 102 -89 -260 14 -184 -268 37 -151 98 389 60 -8 113 -26 55 206 -96 -112 115 -14 -243 -4 -7 -163 66 111 -123 -51 21 24
      Multiplicaciones: 6561
  - in: |-
      8
      1 1 1 1 1 1 1 1
      1 -1 1 -1 1 -1 1 -1
    hidden: true
    out: |
      1 0 1 0 1 0 1 0 -1 0 -1 0 -1 0 -1
      Multiplicaciones: 27
---

Un polinomio de grado menor que `n` se representa con sus `n` coeficientes, desde el término constante: `1 2` es 1 + 2x. Lee `n`, que es una potencia de 2 hasta 256, y los coeficientes de dos polinomios A y B. Multiplícalos con Karatsuba:

- Si `n = 1`, el producto es una sola multiplicación de coeficientes.
- Si no, con m = n/2, parte cada polinomio en su mitad baja y su mitad alta, calcula P1 = A0·B0, P2 = A1·B1 y P3 = (A0 + A1)·(B0 + B1) recursivamente, y arma el producto con P1, P2 y P3 − P1 − P2.

Muestra los 2n − 1 coeficientes del producto y cuántas multiplicaciones de coeficientes se hicieron en total. Con la entrada:

```
2
1 2
3 4
```

La salida es:

```output
3 10 8
Multiplicaciones: 3
```

(1 + 2x)(3 + 4x) = 3 + 10x + 8x², con 3 multiplicaciones en vez de 4.

<!-- plantilla -->
```python
def karatsuba(a, b, cuenta):
    """Producto de dos polinomios de n coeficientes; suma en cuenta[0] las multiplicaciones."""
    n = len(a)
    if n == 1:
        cuenta[0] += 1
        return [a[0] * b[0]]
    # Divide, llama tres veces y combina.


n = int(input())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
cuenta = [0]
producto = karatsuba(a, b, cuenta)
print(*producto)
print("Multiplicaciones:", cuenta[0])
```

<!-- solucion -->
```python
def karatsuba(a, b, cuenta):
    """Producto de dos polinomios de n coeficientes; suma en cuenta[0] las multiplicaciones."""
    n = len(a)
    if n == 1:
        cuenta[0] += 1
        return [a[0] * b[0]]
    m = n // 2
    a0, a1 = a[:m], a[m:]
    b0, b1 = b[:m], b[m:]
    p1 = karatsuba(a0, b0, cuenta)
    p2 = karatsuba(a1, b1, cuenta)
    p3 = karatsuba([x + y for x, y in zip(a0, a1)], [x + y for x, y in zip(b0, b1)], cuenta)
    medio = [p3[i] - p1[i] - p2[i] for i in range(len(p3))]
    producto = [0] * (2 * n - 1)
    for i in range(len(p1)):
        producto[i] += p1[i]
        producto[i + m] += medio[i]
        producto[i + 2 * m] += p2[i]
    return producto


n = int(input())
a = list(map(int, input().split()))
b = list(map(int, input().split()))
cuenta = [0]
producto = karatsuba(a, b, cuenta)
print(*producto)
print("Multiplicaciones:", cuenta[0])
```

<!-- explicacion -->
Cada nivel de la recursión triplica la cantidad de subproblemas y parte su tamaño por la mitad. Después de log₂ n niveles quedan 3^(log₂ n) = n^(log₂ 3) ≈ n^1,585 multiplicaciones de coeficientes: con n = 256 son 6561, contra las 65 536 del método escolar.

Las sumas y restas de la combinación cuestan O(n) por llamada, y no cambian la clase. Si hubieras calculado los cuatro productos A0B0, A0B1, A1B0 y A1B1, serían 4^(log₂ n) = n² multiplicaciones: ahorrar una sola llamada por nivel es lo que hace la diferencia.

<!-- pasos -->
1. Si hay un solo coeficiente, multiplícalo y cuenta una multiplicación.
2. Parte cada polinomio en su mitad baja y su mitad alta.
3. Con la misma función, calcula tres productos: el de las bajas, el de las altas y el de las sumas.
4. El término del medio es el tercero menos los otros dos.
5. Arma el resultado: el de las bajas va desde la posición 0, el del medio desde m, y el de las altas desde 2m. Donde se topan, se suman.

<!-- ojo -->
Los coeficientes parten en el término constante, así que la mitad baja es la primera.

<!-- pregunta -->
```quiz
question: ¿Cuántas multiplicaciones de coeficientes se hacen con n = 4?
options:
  - "6"
  - "9"
  - "16"
answer: 1
explain: Son 3 productos de tamaño 2, y cada uno hace 3 multiplicaciones.
```
