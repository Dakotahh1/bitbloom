---
title: Repartir en partes iguales
difficulty: media
minutes: 18
tags:
  - programación dinámica
  - recurrencias
  - partición
summary: Reparte una lista de pesos entre dos grupos para que sus sumas queden lo más parecidas posible.
hints:
  - Cada número va a un grupo o al otro. Lleva como estado el índice del número que toca y la diferencia acumulada entre los dos grupos.
  - text: g(i, dif) = mín(g(i + 1, dif + x[i]), g(i + 1, dif − x[i])), y cuando ya no quedan números, g vale |dif|.
    after: 2
  - text: Si la diferencia mínima es d y la suma total es S, los grupos suman (S + d) / 2 y (S − d) / 2.
    after: 3
tests:
  - in: |-
      6
      8 3 5 9 4 7
    out: |
      Diferencia mínima: 0
      Cargas: 18 y 18
  - in: |-
      3
      10 1 1
    out: |
      Diferencia mínima: 8
      Cargas: 10 y 2
  - in: |-
      15
      21 10 26 42 4 5 53 35 7 24 38 4 59 33 14
    hidden: true
    out: |
      Diferencia mínima: 1
      Cargas: 188 y 187
  - in: |-
      16
      59 95 97 33 50 181 12 22 36 64 130 54 103 165 8 118
    hidden: true
    out: |
      Diferencia mínima: 1
      Cargas: 614 y 613
  - in: |-
      1
      5
    hidden: true
    out: |
      Diferencia mínima: 5
      Cargas: 5 y 0
  - in: |-
      4
      6 6 6 6
    hidden: true
    out: |
      Diferencia mínima: 0
      Cargas: 12 y 12
---

Dos personas se reparten `n` cajas de distintos pesos, y quieren que las dos carguen lo más parecido posible. La entrada trae `n` y los pesos.

Muestra la menor diferencia posible entre lo que carga cada una y cuánto carga cada una, primero la que lleva más. Con la entrada:

```
6
8 3 5 9 4 7
```

La salida es:

```output
Diferencia mínima: 0
Cargas: 18 y 18
```

Hay a lo más 16 cajas.

<!-- plantilla -->
```python
n = int(input())
x = list(map(int, input().split()))
```

<!-- solucion -->
```python
n = int(input())
x = list(map(int, input().split()))


def g(i, dif):
    """Menor diferencia final repartiendo x[i:], si la diferencia actual es dif."""
    if i == n:
        return abs(dif)
    return min(g(i + 1, dif + x[i]), g(i + 1, dif - x[i]))


d = g(0, 0)
total = sum(x)
print("Diferencia mínima:", d)
print("Cargas:", (total + d) // 2, "y", (total - d) // 2)
```

<!-- explicacion -->
El estado (i, dif) resume todo lo que importa de las decisiones ya tomadas: no hace falta saber qué cajas fueron a cada lado, solo cuánto más carga una persona que la otra. Esa es la idea de estado de la lección: la información mínima que identifica un subproblema.

La recursión prueba los 2ⁿ repartos. Pero los valores de dif están acotados por la suma total, así que hay a lo más n · (2S + 1) estados distintos: con pesos chicos, guardar las respuestas vuelve el problema mucho más barato, aunque con pesos enormes sigue siendo difícil.

<!-- pasos -->
1. Decide caja por caja: va para una persona o para la otra.
2. El estado es qué caja toca y cuánta diferencia hay hasta ahora entre las dos.
3. Si la caja va para una, la diferencia sube. Si va para la otra, baja.
4. Cuando no quedan cajas, el resultado es la diferencia sin signo. Quédate con la menor.
5. Con la suma de todos los pesos y la diferencia se despeja cuánto carga cada una.

<!-- ojo -->
Solo importa el peso: las dos pueden llevar distinta cantidad de cajas.
