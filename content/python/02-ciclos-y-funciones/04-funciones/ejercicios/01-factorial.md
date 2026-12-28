---
title: Factorial con una función
difficulty: facil
minutes: 6
tags:
  - funciones
  - for
summary: Define una función que calcule el factorial y úsala desde el programa principal.
hints:
  - Dentro de la función, parte con resultado = 1 y multiplica por cada número de 1 a n.
  - text: El factorial de 0 es 1. Si el ciclo no da vueltas, el resultado queda en 1, que es justo lo correcto.
    after: 2
tests:
  - in: '5'
    out: |
      5! = 120
  - in: '0'
    out: |
      0! = 1
  - in: '10'
    hidden: true
    out: |
      10! = 3628800
  - in: '20'
    hidden: true
    out: |
      20! = 2432902008176640000
---

Define la función `factorial(n)`, que calcula y devuelve el factorial de un entero no negativo `n`. Recuerda que n! = 1 × 2 × 3 × ... × n, y que 0! = 1.

En el programa principal, lee `n`, llama a la función y muestra el resultado.

Con la entrada `5`:

```output
5! = 120
```

<!-- plantilla -->
```python
def factorial(n):
    pass


# programa principal
n = int(input())

```

<!-- solucion -->
```python
def factorial(n):
    resultado = 1
    for i in range(1, n + 1):
        resultado *= i
    return resultado


# programa principal
n = int(input())
print(f"{n}! = {factorial(n)}")
```

<!-- explicacion -->
El cálculo queda encapsulado en la función, y el programa principal solo se ocupa de leer y mostrar. A diferencia de C, en Python los enteros no tienen límite de tamaño, así que 20! se calcula sin problemas. `pass` en la plantilla es una instrucción que no hace nada: sirve para dejar un bloque vacío mientras no lo escribes.

<!-- pasos -->
1. Dentro de la función, parte con un resultado igual a 1.
2. Multiplícalo por cada número del 1 al recibido.
3. Devuelve el resultado.
4. En el programa principal, llama a la función y muestra lo que entrega.

<!-- ojo -->
La función devuelve el valor. Quien lo muestra es el programa principal.
