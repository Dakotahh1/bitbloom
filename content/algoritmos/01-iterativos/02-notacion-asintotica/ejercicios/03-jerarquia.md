---
title: Ordenar por crecimiento
difficulty: media
minutes: 12
tags:
  - órdenes de crecimiento
  - notación asintótica
summary: Agrupa funciones que crecen igual y ordénalas de la más lenta a la más rápida.
hints:
  - 'La constante a no cambia la clase. Lo que decide es, en este orden: la base r de la exponencial, después el exponente p y al final el exponente q del logaritmo.'
  - text: Usa como clave la tupla (r, p, q). Dos funciones están en la misma clase si sus claves son iguales. Lee p con `Fraction` o `float` para comparar valores como 0.5 y 1.5.
    after: 2
tests:
  - in: |-
      6
      A 3 2 0 1
      B 1 1 1 1
      C 1 0 0 2
      D 100 1 0 1
      E 1 2 0 1
      F 1 0.5 0 1
    out: |
      F
      D
      B
      A E
      C
  - in: |-
      4
      lento 5 0 0 1
      medio 1 0 2 1
      rapido 2 0 1 1
      otro 9 0 0 1
    out: |
      lento otro
      rapido
      medio
  - in: |-
      9
      P 1 2 1 1
      Q 7 2 0 1
      R 1 2.5 0 1
      S 1 0 3 1
      T 1 0.5 0 1
      U 4 0 0 3
      V 1 50 0 1
      W 1 0 0 2
      X 2 2 1 1
    hidden: true
    out: |
      S
      T
      Q
      P X
      R
      V
      W
      U
  - in: |-
      1
      sola 3 1 1 1
    hidden: true
    out: |
      sola
---

Cada función tiene la forma a · nᵖ · (log n)^q · rⁿ, con a > 0, p ≥ 0, q ≥ 0 y r ≥ 1 (si r = 1, no hay parte exponencial). Lee `m` y después `m` líneas, cada una con un nombre y los valores `a`, `p`, `q` y `r`. El exponente `p` puede tener decimales, como `0.5` para √n.

Agrupa las funciones que crecen igual (las que son Θ una de otra) y muestra un grupo por línea, del que crece más lento al que crece más rápido. Dentro de un grupo, los nombres van en el orden en que llegaron.

Con la entrada:

```
6
A 3 2 0 1
B 1 1 1 1
C 1 0 0 2
D 100 1 0 1
E 1 2 0 1
F 1 0.5 0 1
```

La salida es:

```output
F
D
B
A E
C
```

A es 3n² y E es n²: crecen igual, así que van juntas.

<!-- plantilla -->
```python
m = int(input())
for _ in range(m):
    nombre, a, p, q, r = input().split()
```

<!-- solucion -->
```python
from fractions import Fraction

m = int(input())
funciones = []
for _ in range(m):
    nombre, a, p, q, r = input().split()
    funciones.append(((int(r), Fraction(p), int(q)), nombre))

claves = sorted(set(clave for clave, _ in funciones))
for clave in claves:
    print(*[nombre for c, nombre in funciones if c == clave])
```

<!-- explicacion -->
Las tres reglas de la lección, aplicadas en orden: una exponencial con base mayor le gana a todo lo demás, entre potencias manda el exponente, y el logaritmo solo desempata funciones con la misma potencia. La constante a nunca decide, aunque sea 100: por eso D = 100n queda antes que B = n log n.

Usar una tupla como clave hace justamente esa comparación en orden. `Fraction` evita sorpresas con decimales: `Fraction("0.5")` es exactamente un medio.

<!-- pasos -->
1. El coeficiente a no cambia cómo crece la función. Déjalo fuera de la comparación.
2. Compara primero la parte exponencial, después la potencia y al final el logaritmo.
3. Dos funciones crecen igual si coinciden en las tres.
4. Junta las que coinciden, en el orden en que llegaron.
5. Muestra los grupos del que crece más lento al que crece más rápido.

<!-- ojo -->
Los nombres no dicen nada sobre el crecimiento. Solo cuentan los números.
