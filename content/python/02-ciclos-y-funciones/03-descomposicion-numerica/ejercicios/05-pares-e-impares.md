---
title: Dígitos pares e impares
difficulty: facil
minutes: 6
tags:
  - dígitos
  - while
summary: Cuenta cuántos dígitos pares e impares tiene un número.
hints:
  - Saca los dígitos de derecha a izquierda con % 10 y // 10.
  - text: Un dígito es par si el resto de dividirlo por 2 es 0. El 0 también es par.
    after: 2
tests:
  - in: '4725'
    out: |
      Dígitos pares: 2
      Dígitos impares: 2
  - in: '13579'
    out: |
      Dígitos pares: 0
      Dígitos impares: 5
  - in: '2468'
    hidden: true
    out: |
      Dígitos pares: 4
      Dígitos impares: 0
  - in: '1000'
    hidden: true
    out: |
      Dígitos pares: 3
      Dígitos impares: 1
  - in: '7'
    hidden: true
    out: |
      Dígitos pares: 0
      Dígitos impares: 1
---

Lee un entero positivo y muestra cuántos de sus dígitos son pares y cuántos impares, usando solo operaciones aritméticas.

Con la entrada `4725`:

```output
Dígitos pares: 2
Dígitos impares: 2
```

<!-- plantilla -->
```python
n = int(input())
```

<!-- solucion -->
```python
n = int(input())
pares = 0
impares = 0
while n > 0:
    digito = n % 10
    if digito % 2 == 0:
        pares += 1
    else:
        impares += 1
    n //= 10
print(f"Dígitos pares: {pares}")
print(f"Dígitos impares: {impares}")
```

<!-- explicacion -->
Es el esqueleto de siempre: `n % 10` entrega el último dígito y `n //= 10` lo quita, hasta que no queda nada. Lo único nuevo es qué se hace con cada dígito, que aquí es preguntar por su paridad. Los ceros de 1000 cuentan como pares, porque el resto de dividir 0 por 2 es 0.

<!-- pasos -->
1. Saca el último dígito.
2. Revisa si es par o impar y cuéntalo donde corresponde.
3. Quítalo y repite hasta que no queden.

<!-- ojo -->
El 0 es un dígito par.
