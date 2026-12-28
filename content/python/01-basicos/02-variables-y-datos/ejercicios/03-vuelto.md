---
title: El vuelto en billetes y monedas
difficulty: dificil
minutes: 15
tags:
  - división entera
  - módulo
summary: Calcula el vuelto y cuántos billetes y monedas de cada valor hay que entregar.
hints:
  - El vuelto es pago - total. Para cada valor, de mayor a menor, la cantidad es vuelto // valor.
  - text: Después de cada valor, quédate con lo que falta usando vuelto = vuelto % valor.
    after: 2
tests:
  - in: |-
      2650
      10000
    out: |
      Vuelto: 7350
      10000: 0
      5000: 1
      2000: 1
      1000: 0
      500: 0
      100: 3
      50: 1
      10: 0
  - in: |-
      1990
      2000
    out: |
      Vuelto: 10
      10000: 0
      5000: 0
      2000: 0
      1000: 0
      500: 0
      100: 0
      50: 0
      10: 1
  - in: |-
      500
      500
    hidden: true
    out: |
      Vuelto: 0
      10000: 0
      5000: 0
      2000: 0
      1000: 0
      500: 0
      100: 0
      50: 0
      10: 0
  - in: |-
      12340
      30000
    hidden: true
    out: |
      Vuelto: 17660
      10000: 1
      5000: 1
      2000: 1
      1000: 0
      500: 1
      100: 1
      50: 1
      10: 1
---

Lee el total de una compra y el monto con que paga el cliente (dos enteros en líneas distintas, múltiplos de 10, y el pago nunca es menor que el total). Muestra el vuelto y cuántos billetes o monedas de cada valor hay que entregar, de mayor a menor, usando siempre la mayor cantidad posible del valor más alto.

Los valores son 10000, 5000, 2000, 1000, 500, 100, 50 y 10.

Con la entrada:

```
2650
10000
```

La salida es:

```output
Vuelto: 7350
10000: 0
5000: 1
2000: 1
1000: 0
500: 0
100: 3
50: 1
10: 0
```

<!-- plantilla -->
```python
total = int(input())
pago = int(input())

```

<!-- solucion -->
```python
total = int(input())
pago = int(input())

vuelto = pago - total
print(f"Vuelto: {vuelto}")

print(f"10000: {vuelto // 10000}")
vuelto = vuelto % 10000
print(f"5000: {vuelto // 5000}")
vuelto = vuelto % 5000
print(f"2000: {vuelto // 2000}")
vuelto = vuelto % 2000
print(f"1000: {vuelto // 1000}")
vuelto = vuelto % 1000
print(f"500: {vuelto // 500}")
vuelto = vuelto % 500
print(f"100: {vuelto // 100}")
vuelto = vuelto % 100
print(f"50: {vuelto // 50}")
vuelto = vuelto % 50
print(f"10: {vuelto // 10}")
```

<!-- explicacion -->
Para cada valor, `//` dice cuántas unidades caben y `%` deja lo que falta por entregar. El mismo par de líneas se repite de mayor a menor. Cuando conozcas los ciclos y las listas, vas a poder recorrer los valores con un `for` y escribirlo en cuatro líneas.

<!-- pasos -->
1. Calcula el vuelto restando.
2. Averigua cuántos billetes de 10000 caben en él y muéstralo.
3. Quédate con lo que sobra y repite con el valor siguiente.
4. Sigue así hasta llegar a las monedas de 10.

<!-- ojo -->
Los valores que no se usan también se muestran, con un 0.

<!-- pregunta -->
```quiz
question: El vuelto es 8200 y ya entregaste un billete de 5000. ¿Con cuánto sigues?
options:
  - "8200"
  - "3200"
  - "5000"
answer: 1
explain: "Cada paso trabaja con lo que sobró del anterior: 8200 - 5000."
```
