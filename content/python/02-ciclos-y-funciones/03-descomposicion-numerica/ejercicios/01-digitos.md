---
title: Cuenta y suma de dígitos
difficulty: facil
minutes: 8
tags:
  - descomposición numérica
  - while
summary: Cuenta cuántos dígitos tiene un número y cuánto suman, usando solo operaciones aritméticas.
hints:
  - Repite mientras n sea mayor que 0. En cada vuelta, n % 10 es el último dígito y n // 10 lo quita.
  - text: El 0 tiene un dígito que suma 0. Puedes tratarlo como caso especial.
    after: 2
tests:
  - in: '90817'
    out: |
      Dígitos: 5
      Suma: 25
  - in: '5'
    out: |
      Dígitos: 1
      Suma: 5
  - in: '0'
    hidden: true
    out: |
      Dígitos: 1
      Suma: 0
  - in: '1000000'
    hidden: true
    out: |
      Dígitos: 7
      Suma: 1
---

Lee un entero no negativo y muestra cuántos dígitos tiene y cuánto suman. No conviertas el número a texto: usa `//` y `%`.

Con la entrada `90817`:

```output
Dígitos: 5
Suma: 25
```

<!-- plantilla -->
```python
n = int(input())

```

<!-- solucion -->
```python
n = int(input())
cantidad = 0
suma = 0

if n == 0:
    cantidad = 1
while n > 0:
    suma += n % 10
    cantidad += 1
    n //= 10

print(f"Dígitos: {cantidad}")
print(f"Suma: {suma}")
```

<!-- explicacion -->
Cada vuelta del ciclo procesa un dígito: lo suma, lo cuenta y lo quita. El 0 es el único caso en que el ciclo no se ejecuta, así que se resuelve aparte antes del ciclo.

<!-- pasos -->
1. Parte con la cantidad y la suma en cero.
2. Mientras quede número, saca su último dígito, súmalo y cuéntalo.
3. Quita ese dígito y repite.
4. Revisa qué pasa con el 0.

<!-- ojo -->
No se puede convertir el número a texto.

<!-- pregunta -->
```quiz
question: ¿Qué se muestra con la entrada 0?
options:
  - "Dígitos: 0 y Suma: 0"
  - "Dígitos: 1 y Suma: 0"
  - Nada
answer: 1
explain: El 0 se escribe con un dígito, aunque el ciclo no alcance a dar ninguna vuelta.
```
