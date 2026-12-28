---
title: La conjetura de Collatz
difficulty: dificil
minutes: 12
tags:
  - while
  - secuencias
summary: Genera la secuencia de Collatz de un número y cuenta cuántos pasos tarda en llegar a 1.
hints:
  - 'Repite mientras n sea distinto de 1: si n es par, n = n // 2; si es impar, n = 3 * n + 1.'
  - text: Muestra los números en una línea con print(n, end=" ") y cuida que no quede un espacio al final.
    after: 2
  - text: Para el máximo, compara cada nuevo valor de n con el mayor visto hasta ahora.
    after: 3
tests:
  - in: '6'
    out: |
      6 3 10 5 16 8 4 2 1
      Pasos: 8
      Máximo: 16
  - in: '1'
    out: |
      1
      Pasos: 0
      Máximo: 1
  - in: '27'
    hidden: true
    out: |
      27 82 41 124 62 31 94 47 142 71 214 107 322 161 484 242 121 364 182 91 274 137 412 206 103 310 155 466 233 700 350 175 526 263 790 395 1186 593 1780 890 445 1336 668 334 167 502 251 754 377 1132 566 283 850 425 1276 638 319 958 479 1438 719 2158 1079 3238 1619 4858 2429 7288 3644 1822 911 2734 1367 4102 2051 6154 3077 9232 4616 2308 1154 577 1732 866 433 1300 650 325 976 488 244 122 61 184 92 46 23 70 35 106 53 160 80 40 20 10 5 16 8 4 2 1
      Pasos: 111
      Máximo: 9232
  - in: '16'
    hidden: true
    out: |
      16 8 4 2 1
      Pasos: 4
      Máximo: 16
---

Toma cualquier entero positivo `n`. Si es par, divídelo por 2; si es impar, multiplícalo por 3 y súmale 1. Repite con el resultado. La conjetura de Collatz dice que, partiendo de cualquier número, siempre se termina llegando a 1. Nadie lo ha demostrado, pero tampoco se ha encontrado un número que no cumpla.

Lee `n` y muestra la secuencia completa en una línea, separada por espacios. Después muestra cuántos pasos se necesitaron para llegar a 1 y el mayor valor alcanzado.

Con la entrada `6`:

```output
6 3 10 5 16 8 4 2 1
Pasos: 8
Máximo: 16
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
pasos = 0
maximo = n
secuencia = str(n)

while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    pasos += 1
    if n > maximo:
        maximo = n
    secuencia += " " + str(n)

print(secuencia)
print(f"Pasos: {pasos}")
print(f"Máximo: {maximo}")
```

<!-- explicacion -->
Es un `while` porque no hay forma de saber de antemano cuántos pasos tomará. La secuencia se va armando como texto, agregando un espacio antes de cada número nuevo, así no queda un espacio sobrante al final. Partiendo de 27, la secuencia tiene 111 pasos y sube hasta 9232 antes de bajar.

<!-- pasos -->
1. Parte con la secuencia en el número leído, cero pasos y ese mismo número como máximo.
2. Mientras no llegues a 1, calcula el siguiente según el actual sea par o impar.
3. Suma un paso, revisa si es un nuevo máximo y agrégalo a la secuencia.
4. Muestra la secuencia, los pasos y el máximo.

<!-- ojo -->
Los pasos son los cambios, no la cantidad de números que se muestran.
