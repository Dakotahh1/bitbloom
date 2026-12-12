---
title: Cambios de paridad
difficulty: media
minutes: 30
tags:
  - descomposición numérica
  - funciones
summary: Cuenta cuántas veces cambia la paridad entre dígitos vecinos de un número.
tests:
  - in: '2749'
    out: |
      Cambios de paridad: 3
  - in: '2468'
    out: |
      Cambios de paridad: 0
  - in: '5'
    hidden: true
    out: |
      Cambios de paridad: 0
  - in: '1212121'
    hidden: true
    out: |
      Cambios de paridad: 6
  - in: '13502'
    hidden: true
    out: |
      Cambios de paridad: 1
---

En un número, hay un **cambio de paridad** cada vez que dos dígitos vecinos son uno par y el otro impar. Por ejemplo, en 2749 los pares de vecinos son (2, 7), (7, 4) y (4, 9), y los tres cambian de paridad. En 2468 no hay ningún cambio.

Se dispone del siguiente programa principal, que **no debe modificarse**:

```python
numero = int(input())
cambios = contar_cambios(numero)
print(f"Cambios de paridad: {cambios}")
```

Define la función `contar_cambios(numero)`, que recibe un entero positivo y devuelve la cantidad de cambios de paridad. Trabaja con descomposición numérica, sin usar listas, tuplas ni cadenas.

Con la entrada `2749`:

```output
Cambios de paridad: 3
```

<!-- plantilla -->
```python
def contar_cambios(numero):
    pass


numero = int(input())
cambios = contar_cambios(numero)
print(f"Cambios de paridad: {cambios}")
```

<!-- solucion -->
```python
def contar_cambios(numero):
    cambios = 0
    anterior = numero % 10
    numero = numero // 10
    while numero > 0:
        actual = numero % 10
        if actual % 2 != anterior % 2:
            cambios += 1
        anterior = actual
        numero = numero // 10
    return cambios


numero = int(input())
cambios = contar_cambios(numero)
print(f"Cambios de paridad: {cambios}")
```

<!-- explicacion -->
Se guarda el último dígito como `anterior` y se recorre el resto comparando la paridad de cada dígito con la del que acaba de quedar atrás. Un número de un dígito no tiene vecinos y devuelve 0.
