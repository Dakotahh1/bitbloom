---
title: La mochila
difficulty: media
minutes: 20
tags:
  - programación dinámica
  - mochila
summary: Elige qué objetos llevar para obtener el mayor valor sin pasar del peso máximo, y entre las mejores opciones, la más liviana.
hints:
  - 'Usa la recurrencia de la lección con estado (i, capacidad): para el objeto i, o no va, o va si cabe.'
  - text: 'Haz que la función devuelva una tupla (valor, −peso). Python compara las tuplas por su primer elemento y, si empatan, por el segundo: `max` elige el mayor valor y, entre iguales, el menor peso.'
    after: 2
tests:
  - in: |-
      3 8
      4 9
      5 9
      3 5
    out: |
      Valor máximo: 14
      Peso usado: 7
  - in: |-
      3 4
      2 4
      3 5
      4 7
    out: |
      Valor máximo: 7
      Peso usado: 4
  - in: |-
      4 8
      3 6
      4 7
      5 9
      2 4
    hidden: true
    out: |
      Valor máximo: 15
      Peso usado: 8
  - in: |-
      14 40
      10 9
      12 12
      12 27
      12 21
      9 1
      8 25
      4 21
      1 29
      3 4
      6 16
      4 13
      9 4
      10 8
      1 24
    hidden: true
    out: |
      Valor máximo: 159
      Peso usado: 39
  - in: |-
      16 30
      10 27
      2 16
      5 2
      1 5
      11 19
      8 25
      12 12
      6 25
      1 9
      8 26
      4 24
      7 30
      9 18
      11 4
      4 19
      9 23
    hidden: true
    out: |
      Valor máximo: 135
      Peso usado: 29
  - in: |-
      2 1
      2 5
      3 6
    hidden: true
    out: |
      Valor máximo: 0
      Peso usado: 0
  - in: |-
      5 10
      5 10
      5 10
      2 4
      3 6
      10 20
    hidden: true
    out: |
      Valor máximo: 20
      Peso usado: 10
---

La primera línea trae la cantidad de objetos `n` y el peso máximo que soporta la mochila; después viene una línea por objeto con su peso y su valor. Elige qué objetos llevar para que el valor total sea el mayor posible sin pasar del peso máximo.

Muestra el valor máximo y el peso de la mochila. Si varias elecciones logran el valor máximo, usa la más liviana. Con la entrada:

```
3 8
4 9
5 9
3 5
```

La salida es:

```output
Valor máximo: 14
Peso usado: 7
```

Los objetos 1 y 2 también suman 14, pero pesan 8. Hay a lo más 16 objetos.

<!-- plantilla -->
```python
n, W = map(int, input().split())
peso, valor = [], []
for _ in range(n):
    p, v = map(int, input().split())
    peso.append(p)
    valor.append(v)
```

<!-- solucion -->
```python
n, W = map(int, input().split())
peso, valor = [], []
for _ in range(n):
    p, v = map(int, input().split())
    peso.append(p)
    valor.append(v)


def mejor(i, capacidad):
    """(valor, -peso) de la mejor elección con los objetos i, ..., n - 1."""
    if i == n:
        return (0, 0)
    sin = mejor(i + 1, capacidad)
    if peso[i] > capacidad:
        return sin
    v, menos_p = mejor(i + 1, capacidad - peso[i])
    con = (v + valor[i], menos_p - peso[i])
    return max(sin, con)


v, menos_p = mejor(0, W)
print("Valor máximo:", v)
print("Peso usado:", -menos_p)
```

<!-- explicacion -->
Cada objeto es una decisión de sí o no, y cada respuesta deja una mochila con los objetos restantes y la capacidad que corresponda. La recursión explora el árbol completo de decisiones, hasta 2ⁿ hojas.

Comparar tuplas permite optimizar dos criterios en orden sin cambiar la recurrencia: primero el valor y, entre los empates, el peso. Funciona porque la subestructura óptima también vale para el par (valor, −peso): una elección óptima en ese orden se forma con elecciones óptimas, en el mismo orden, de los subproblemas.

<!-- pasos -->
1. Decide objeto por objeto: lo llevas o no lo llevas.
2. El estado es qué objeto toca y cuánta capacidad queda.
3. Si no cabe, hay una sola opción. Si cabe, prueba las dos y quédate con la mejor.
4. Para el desempate, haz que la función entregue dos datos: el valor y el peso usado.
5. Entre dos opciones con el mismo valor, gana la de menor peso.

<!-- ojo -->
El peso que se muestra es el de los objetos elegidos, no el que soporta la mochila.

<!-- pregunta -->
```quiz
question: "La mochila soporta 6. Los objetos son: peso 6 y valor 10, peso 2 y valor 4, peso 3 y valor 6. ¿Qué peso se muestra?"
options:
  - "5"
  - "6"
  - "11"
answer: 0
explain: El primero vale 10, y los otros dos juntos también, pero pesan menos.
```
