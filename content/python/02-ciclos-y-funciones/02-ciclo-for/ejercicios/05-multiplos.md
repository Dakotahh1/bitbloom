---
title: Múltiplos de 3 o de 5
difficulty: facil
minutes: 6
tags:
  - for
  - range
summary: Cuenta y suma los números del 1 al n que son múltiplos de 3 o de 5.
hints:
  - Un número es múltiplo de 3 si el resto de dividirlo por 3 es 0.
  - text: Recorre del 1 al n con range(1, n + 1) y usa or para aceptar los múltiplos de cualquiera de los dos.
    after: 2
tests:
  - in: '10'
    out: |
      Cantidad: 5
      Suma: 33
  - in: '15'
    out: |
      Cantidad: 7
      Suma: 60
  - in: '1'
    hidden: true
    out: |
      Cantidad: 0
      Suma: 0
  - in: '100'
    hidden: true
    out: |
      Cantidad: 47
      Suma: 2418
---

Lee un entero `n` y muestra cuántos números del 1 al `n` son múltiplos de 3 o de 5, y cuánto suman. Un número que es múltiplo de los dos, como el 15, se cuenta una sola vez.

Con la entrada `10`:

```output
Cantidad: 5
Suma: 33
```

Son el 3, 5, 6, 9 y 10.

<!-- plantilla -->
```python
n = int(input())
```

<!-- solucion -->
```python
n = int(input())
cantidad = 0
suma = 0
for i in range(1, n + 1):
    if i % 3 == 0 or i % 5 == 0:
        cantidad += 1
        suma += i
print(f"Cantidad: {cantidad}")
print(f"Suma: {suma}")
```

<!-- explicacion -->
`range(1, n + 1)` llega hasta `n` porque el último número nunca se incluye. Con `or`, el 15 cumple las dos condiciones, pero el `if` se evalúa una sola vez por número, así que se cuenta una sola vez. Si en cambio se usaran dos `if` separados, uno para el 3 y otro para el 5, los múltiplos de 15 se contarían dos veces.

<!-- pasos -->
1. Recorre los números del 1 al leído, incluido.
2. Si alguno se divide exacto por 3 o por 5, cuéntalo y súmalo.
3. Muestra las dos cantidades.

<!-- ojo -->
Un múltiplo de los dos se cuenta una sola vez, y el número leído también se revisa.
