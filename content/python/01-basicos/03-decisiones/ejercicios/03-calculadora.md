---
title: Calculadora de bolsillo
difficulty: media
minutes: 10
tags:
  - if
  - elif
summary: Lee dos números y un operador y muestra el resultado de la operación.
hints:
  - El operador se lee como texto, así que compáralo con "+", "-", "*" o "/".
  - text: En la división, revisa antes si el segundo número es 0.
    after: 2
tests:
  - in: |-
      8
      *
      3
    out: |
      24
  - in: |-
      7
      /
      2
    out: |
      3.50
  - in: |-
      5
      /
      0
    out: |
      Error: división por cero
  - in: |-
      10
      -
      25
    hidden: true
    out: |
      -15
  - in: |-
      4
      %
      3
    hidden: true
    out: |
      Operador no válido
  - in: |-
      12
      +
      30
    hidden: true
    out: |
      42
---

Lee un entero, un operador y otro entero, cada uno en una línea. El operador puede ser `+`, `-`, `*` o `/`. Muestra el resultado de la operación.

- La división muestra el resultado con dos decimales.
- Si se intenta dividir por cero, muestra `Error: división por cero`.
- Si el operador no es ninguno de los cuatro, muestra `Operador no válido`.

Con la entrada:

```
8
*
3
```

La salida es:

```output
24
```

<!-- plantilla -->
```python
a = int(input())
op = input()
b = int(input())

```

<!-- solucion -->
```python
a = int(input())
op = input()
b = int(input())

if op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    if b == 0:
        print("Error: división por cero")
    else:
        print(f"{a / b:.2f}")
else:
    print("Operador no válido")
```

<!-- explicacion -->
El operador queda como texto porque no se convierte. En Python no hace falta convertir para que la división tenga decimales: `/` siempre devuelve un `float`. Revisar el cero antes de dividir evita un `ZeroDivisionError`.

<!-- pasos -->
1. Lee el primer número, el operador como texto y el segundo número.
2. Pregunta por cada uno de los cuatro operadores.
3. En la división, revisa antes si el segundo número es cero.
4. Si el operador no es ninguno de ellos, muestra el aviso.

<!-- ojo -->
Solo la división lleva decimales.
