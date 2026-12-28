---
title: Una escalera con costos
difficulty: facil
minutes: 14
tags:
  - programación dinámica
  - recurrencias
summary: Sube una escalera de uno o dos escalones por paso pagando lo menos posible por los escalones que pisas.
hints:
  - Define costo(i) como lo mínimo que se paga para quedar parado en el escalón i. Para llegar a i, el paso anterior salió de i − 1 o de i − 2.
  - text: costo(i) = c[i] + mín(costo(i − 1), costo(i − 2)), con costo(0) = 0 en el suelo. La cima es el escalón n + 1 y no cuesta nada.
    after: 2
tests:
  - in: |-
      6
      3 8 2 9 4 1
    out: |
      Costo mínimo: 9
  - in: |-
      3
      5 5 5
    out: |
      Costo mínimo: 5
  - in: |-
      18
      3 2 5 2 8 8 8 7 4 2 8 1 7 7 1 8 5 4
    hidden: true
    out: |
      Costo mínimo: 35
  - in: |-
      22
      1 2 2 6 3 5 5 4 1 3 7 7 9 6 9 8 9 5 1 1 6 8
    hidden: true
    out: |
      Costo mínimo: 48
  - in: |-
      1
      7
    hidden: true
    out: |
      Costo mínimo: 0
  - in: |-
      8
      1 9 1 9 1 9 1 9
    hidden: true
    out: |
      Costo mínimo: 4
---

Una escalera tiene `n` escalones, y pisar el escalón `i` cuesta `c[i]`. Partes en el suelo y en cada paso subes uno o dos escalones, hasta llegar a la cima, que está justo después del escalón `n`. Ni el suelo ni la cima cuestan.

La entrada trae `n` y los costos de los escalones 1 a `n`. Muestra lo mínimo que se puede pagar. Con la entrada:

```
6
3 8 2 9 4 1
```

La salida es:

```output
Costo mínimo: 9
```

Pisando los escalones 1, 3, 5 y 6 se paga 3 + 2 + 4 + 1 = 10, pero hay una forma más barata. Las escaleras de las pruebas tienen a lo más 22 escalones, así que una función recursiva directa alcanza.

<!-- plantilla -->
```python
n = int(input())
c = [0] + list(map(int, input().split())) + [0]   # c[0] es el suelo y c[n + 1] la cima
```

<!-- solucion -->
```python
n = int(input())
c = [0] + list(map(int, input().split())) + [0]   # c[0] es el suelo y c[n + 1] la cima


def costo(i):
    """Lo mínimo que se paga para quedar parado en el escalón i."""
    if i == 0:
        return 0
    if i == 1:
        return c[1]
    return c[i] + min(costo(i - 1), costo(i - 2))


print("Costo mínimo:", costo(n + 1))
```

<!-- explicacion -->
La decisión es desde dónde se dio el último paso: desde el escalón anterior o desde dos más abajo. Cada alternativa deja el mismo problema con una escalera más corta, y la mejor forma de llegar a i combina la mejor forma de llegar a ese escalón previo con el costo de pisar i.

La cima no cuesta, así que costo(n + 1) es la respuesta. Escrita así, la recursión hace del orden de 1,6ⁿ llamadas, porque costo(i − 2) se calcula una vez directamente y otra dentro de costo(i − 1). Con 22 escalones todavía es rápido; con 60 ya no terminaría.

<!-- pasos -->
1. Define la función con palabras: lo mínimo que se paga para quedar parado en el escalón i.
2. A ese escalón se llega desde el anterior o desde dos más abajo. Elige el más barato y suma lo que cuesta pisarlo.
3. El suelo cuesta 0, y al primer escalón solo se llega desde el suelo.
4. La cima es como un escalón más, con costo 0.

<!-- ojo -->
A la cima también se puede llegar sin pisar el último escalón.
