---
title: Números capicúa
difficulty: media
minutes: 10
tags:
  - descomposición numérica
summary: Invierte un número con operaciones aritméticas y revisa si es capicúa.
hints:
  - Guarda una copia del número original antes de recorrerlo.
  - text: 'Para invertir: invertido = invertido * 10 + n % 10, y después n //= 10.'
    after: 2
tests:
  - in: '12321'
    out: |
      Invertido: 12321
      Es capicúa
  - in: '1230'
    out: |
      Invertido: 321
      No es capicúa
  - in: '7'
    hidden: true
    out: |
      Invertido: 7
      Es capicúa
  - in: '45654'
    hidden: true
    out: |
      Invertido: 45654
      Es capicúa
  - in: '1001'
    hidden: true
    out: |
      Invertido: 1001
      Es capicúa
---

Un número es capicúa si se lee igual de izquierda a derecha que de derecha a izquierda, como 12321 o 7.

Lee un entero positivo y muestra su número invertido y si es capicúa. No uses textos: resuélvelo con descomposición numérica.

Con la entrada `12321`:

```output
Invertido: 12321
Es capicúa
```

Con la entrada `1230`:

```output
Invertido: 321
No es capicúa
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
original = n
invertido = 0

while n > 0:
    invertido = invertido * 10 + n % 10
    n //= 10

print(f"Invertido: {invertido}")
if invertido == original:
    print("Es capicúa")
else:
    print("No es capicúa")
```

<!-- explicacion -->
El ciclo deja `n` en 0, por eso hay que guardar `original` antes de empezar. Un número que termina en 0 nunca es capicúa (salvo el 0), porque su invertido pierde ese cero: 1230 se convierte en 321.

<!-- pasos -->
1. Guarda una copia del número, porque el ciclo lo va a gastar.
2. Saca cada dígito y agrégalo a la derecha del invertido.
3. Compara el invertido con la copia.

<!-- ojo -->
Se muestra el invertido siempre, sea capicúa o no.

<!-- pregunta -->
```quiz
question: ¿Cuál es el invertido de 500?
options:
  - "005"
  - "5"
  - "500"
answer: 1
explain: Es un número, y los ceros a la izquierda no se escriben.
```
