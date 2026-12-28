---
allow:
  - import
title: Aproximar pi
difficulty: dificil
minutes: 15
tags:
  - for
  - series
summary: Aproxima el valor de pi sumando términos de la serie de Leibniz.
hints:
  - El término k (partiendo en 0) es 1 / (2k + 1), con signo positivo si k es par y negativo si es impar.
  - text: Suma los n términos en un acumulador y al final multiplica por 4.
    after: 2
  - text: Para el error, usa math.pi como valor real y abs() para que la diferencia sea positiva.
    after: 3
tests:
  - in: '1'
    out: |
      Aproximación: 4.000000
      Error: 0.858407
  - in: '10'
    out: |
      Aproximación: 3.041840
      Error: 0.099753
  - in: '1000'
    hidden: true
    out: |
      Aproximación: 3.140593
      Error: 0.001000
  - in: '100000'
    hidden: true
    out: |
      Aproximación: 3.141583
      Error: 0.000010
---

Pi se puede aproximar con la serie de Leibniz:

π = 4 × (1 - 1/3 + 1/5 - 1/7 + 1/9 - ...)

Cada término es 1 dividido por un número impar, y los signos se van alternando. Mientras más términos sumes, más se acerca el resultado a pi, aunque lentamente.

Lee la cantidad de términos `n` y muestra la aproximación con 6 decimales y el error (la diferencia con el valor real de pi, en valor absoluto) también con 6 decimales. Para el valor real usa `math.pi`, escribiendo `import math` al inicio del programa.

Con la entrada `10`:

```output
Aproximación: 3.041840
Error: 0.099753
```

<!-- plantilla -->
```python
import math

n = int(input())

```

<!-- solucion -->
```python
import math

n = int(input())
suma = 0
for k in range(n):
    termino = 1 / (2 * k + 1)
    if k % 2 == 0:
        suma += termino
    else:
        suma -= termino

aproximacion = 4 * suma
print(f"Aproximación: {aproximacion:.6f}")
print(f"Error: {abs(aproximacion - math.pi):.6f}")
```

<!-- explicacion -->
El denominador del término `k` es `2 * k + 1`: 1, 3, 5, 7... El signo depende de si `k` es par o impar. Con 100 mil términos el error todavía es de unos 0.00001, así que solo los primeros cuatro decimales son correctos: esta serie es famosa por ser hermosa, no por ser rápida.

<!-- pasos -->
1. Repite una vez por término, llevando una suma.
2. Cada término usa un número impar: 1, 3, 5, según la vuelta.
3. Súmalo o réstalo según si la vuelta es par o impar.
4. Multiplica la suma por 4.
5. Calcula la diferencia con pi, sin signo, y muestra las dos con 6 decimales.

<!-- ojo -->
El primer término se suma y el segundo se resta. El error nunca es negativo.
