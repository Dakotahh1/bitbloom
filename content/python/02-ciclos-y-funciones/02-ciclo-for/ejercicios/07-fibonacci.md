---
title: La sucesión de Fibonacci
difficulty: media
minutes: 10
tags:
  - for
  - sucesiones
summary: Muestra los primeros n términos de la sucesión de Fibonacci y su suma.
hints:
  - Guarda los dos últimos términos en dos variables. El siguiente es la suma de ambos.
  - text: Para avanzar, calcula el siguiente en una variable auxiliar antes de mover los valores, o perderás uno de ellos.
    after: 2
  - text: Para dejar todos los términos en una línea, usa print(termino, end=" ") y un print() al final.
    after: 3
tests:
  - in: '10'
    out: |
      0 1 1 2 3 5 8 13 21 34
      Suma: 88
  - in: '1'
    out: |
      0
      Suma: 0
  - in: '2'
    hidden: true
    out: |
      0 1
      Suma: 1
  - in: '20'
    hidden: true
    out: |
      0 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 987 1597 2584 4181
      Suma: 10945
---

La sucesión de Fibonacci empieza con 0 y 1, y cada término siguiente es la suma de los dos anteriores: 0, 1, 1, 2, 3, 5, 8, ... Lee un entero `n` mayor o igual a 1 y muestra los primeros `n` términos en una línea, separados por espacios. En la línea siguiente muestra su suma.

Con la entrada `10`:

```output
0 1 1 2 3 5 8 13 21 34
Suma: 88
```

<!-- plantilla -->
```python
n = int(input())
```

<!-- solucion -->
```python
n = int(input())
a = 0
b = 1
suma = 0
for i in range(n):
    print(a, end=" ")
    suma += a
    siguiente = a + b
    a = b
    b = siguiente
print()
print(f"Suma: {suma}")
```

<!-- explicacion -->
`a` siempre es el término que toca mostrar y `b` el que viene después. Para avanzar, primero se calcula `siguiente = a + b`; si se hiciera `a = b` antes, el valor viejo de `a` se perdería y la suma saldría mal. El espacio que queda al final de la línea no importa, y el `print()` vacío termina la línea antes de mostrar la suma.

<!-- pasos -->
1. Guarda los dos primeros términos en dos variables.
2. Repite una vez por término: muestra el actual y súmalo.
3. Calcula el siguiente y corre los dos valores un lugar.
4. Termina la línea y muestra la suma.

<!-- ojo -->
Fíjate cuál es el primer término. La suma va en otra línea.

<!-- pregunta -->
```quiz
question: Si n es 4, ¿qué suma se muestra?
options:
  - "3"
  - "4"
  - "7"
answer: 1
explain: Los cuatro primeros son 0, 1, 1 y 2.
```
