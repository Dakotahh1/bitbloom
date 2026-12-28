---
title: Movimientos de una cuenta
difficulty: media
minutes: 10
tags:
  - while
  - centinela
summary: Procesa depósitos y giros hasta un 0, rechazando los giros que dejarían la cuenta en negativo.
hints:
  - Lee el primer movimiento antes del ciclo y el siguiente al final de cada vuelta, como en el patrón del centinela.
  - text: Un movimiento negativo es un giro. Se rechaza si su valor absoluto es mayor que el saldo; abs() te da ese valor.
    after: 2
  - text: Cuenta solo los movimientos que se aplicaron. Los rechazados no cambian ni el saldo ni el contador.
    after: 3
tests:
  - in: |-
      10000
      5000
      -3000
      -20000
      2000
      0
    out: |
      Giro rechazado: $20000
      Saldo final: $14000
      Movimientos aplicados: 3
  - in: |-
      0
      -1
      0
    out: |
      Giro rechazado: $1
      Saldo final: $0
      Movimientos aplicados: 0
  - in: |-
      500
      0
    hidden: true
    out: |
      Saldo final: $500
      Movimientos aplicados: 0
  - in: |-
      1000
      -1000
      -1
      1
      -1
      0
    hidden: true
    out: |
      Giro rechazado: $1
      Saldo final: $0
      Movimientos aplicados: 3
---

Lee el saldo inicial de una cuenta y después una serie de movimientos, uno por línea, hasta un 0. Un movimiento positivo es un depósito y uno negativo, un giro. Si un giro es mayor que el saldo, no se aplica y se muestra `Giro rechazado: $` con su monto. Al final, muestra el saldo y cuántos movimientos se aplicaron.

Con la entrada:

```
10000
5000
-3000
-20000
2000
0
```

La salida es:

```output
Giro rechazado: $20000
Saldo final: $14000
Movimientos aplicados: 3
```

<!-- plantilla -->
```python
saldo = int(input())
```

<!-- solucion -->
```python
saldo = int(input())
aplicados = 0
movimiento = int(input())
while movimiento != 0:
    if movimiento < 0 and abs(movimiento) > saldo:
        print(f"Giro rechazado: ${abs(movimiento)}")
    else:
        saldo += movimiento
        aplicados += 1
    movimiento = int(input())
print(f"Saldo final: ${saldo}")
print(f"Movimientos aplicados: {aplicados}")
```

<!-- explicacion -->
El 0 es el centinela: se lee un movimiento antes del ciclo y otro al final de cada vuelta, así el 0 nunca se procesa. Un depósito y un giro aceptado se aplican igual, sumando el movimiento al saldo, porque el giro ya viene con signo negativo. Solo hay que revisar aparte el giro que no alcanza, y ese no toca ni el saldo ni el contador.

<!-- pasos -->
1. Lee el saldo y el primer movimiento.
2. Repite mientras el movimiento no sea 0.
3. Si es un giro mayor que el saldo, avisa y no cambies nada.
4. Si no, aplícalo al saldo y cuéntalo.
5. Al final de la vuelta, lee el siguiente.

<!-- ojo -->
El monto del giro rechazado va sin el signo menos, y ese movimiento no se cuenta.
