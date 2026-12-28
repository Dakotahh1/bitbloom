---
title: El peor par para Euclides
difficulty: media
minutes: 15
tags:
  - euclides
  - peor caso
  - fibonacci
summary: Encuentra el par más pequeño que obliga a Euclides a dar exactamente k pasos.
forbid:
  - mcd
hints:
  - 'Con k pequeño puedes buscar por fuerza bruta: prueba a = 2, 3, 4… y, para cada uno, todos los b menores. Mira las respuestas para k = 1, 2, 3, 4, 5. ¿Las reconoces?'
  - text: Las respuestas son números de Fibonacci consecutivos. Con k hasta 85 la fuerza bruta no termina, pero generar la sucesión sí.
    after: 2
tests:
  - in: |-
      3
      1
      2
      5
    out: |
      k = 1: 2 1
      k = 2: 3 2
      k = 5: 13 8
  - in: |-
      2
      10
      4
    out: |
      k = 10: 144 89
      k = 4: 8 5
  - in: |-
      3
      85
      50
      3
    hidden: true
    out: |
      k = 85: 679891637638612258 420196140727489673
      k = 50: 32951280099 20365011074
      k = 3: 5 3
  - in: |-
      2
      20
      60
    hidden: true
    out: |
      k = 20: 17711 10946
      k = 60: 4052739537881 2504730781961
---

Cuenta los pasos de Euclides como en «Euclides paso a paso»: una división por cada vuelta, hasta que `b` llega a 0. Para cada `k`, encuentra el par `a > b ≥ 1` que necesita exactamente `k` pasos y tiene el menor `a` posible. Si hubiera varios con ese `a`, vale el de menor `b`.

Lee cuántos valores vienen y después cada `k`, con `k` entre 1 y 85. Con la entrada:

```
3
1
2
5
```

La salida es:

```output
k = 1: 2 1
k = 2: 3 2
k = 5: 13 8
```

Para k = 85 los números tienen 18 cifras, así que probar pares uno por uno no termina nunca.

<!-- plantilla -->
```python
q = int(input())
for _ in range(q):
    k = int(input())
```

<!-- solucion -->
```python
fib = [0, 1]
while len(fib) < 90:
    fib.append(fib[-1] + fib[-2])

q = int(input())
for _ in range(q):
    k = int(input())
    print(f"k = {k}: {fib[k + 2]} {fib[k + 1]}")
```

<!-- explicacion -->
Euclides avanza lo menos posible cuando todos los cocientes son 1, porque cada paso le resta b a a una sola vez. Recorriendo los pasos al revés, desde el final (1, 0), cada par sale de sumar los dos números del siguiente: exactamente la regla de Fibonacci. Así se llega a que el par más chico con k pasos es (F(k+2), F(k+1)).

Lo inverso es el teorema de Lamé: si Euclides da k pasos, entonces b ≥ F(k+1). Como F(k) crece como 1,618ᵏ, la cantidad de pasos es a lo más proporcional a log b. El peor caso de Euclides es O(log b), y estos pares lo alcanzan.

<!-- pasos -->
1. Resuelve a mano los k más chicos y anota los pares. Busca la regla que los une.
2. Cada par sale del anterior: el mayor pasa a ser el menor, y el nuevo mayor es la suma de los dos.
3. Calcula una sola vez todos los números que puedes necesitar, hasta k = 85.
4. En cada consulta, muestra los dos que corresponden.

<!-- ojo -->
Con k = 1 el par es 2 1, y no 1 1: a tiene que ser mayor que b.
