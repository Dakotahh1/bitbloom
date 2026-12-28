---
title: La propina
difficulty: facil
minutes: 5
tags:
  - input
  - división entera
summary: Calcula la propina sugerida del 10% sin decimales y el total a pagar.
hints:
  - El 10% de un número es lo mismo que dividirlo por 10.
  - text: Con // la división entrega solo la parte entera, sin decimales.
    after: 2
tests:
  - in: '12500'
    out: |
      Propina sugerida: $1250
      Total a pagar: $13750
  - in: '8990'
    out: |
      Propina sugerida: $899
      Total a pagar: $9889
  - in: '7'
    hidden: true
    out: |
      Propina sugerida: $0
      Total a pagar: $7
  - in: '45678'
    hidden: true
    out: |
      Propina sugerida: $4567
      Total a pagar: $50245
---

Lee el total de la cuenta de un restorán, un número entero. La propina sugerida es el 10% de la cuenta, sin decimales: si no da exacto, se redondea hacia abajo. Muestra la propina y el total a pagar.

Con la entrada `8990`:

```output
Propina sugerida: $899
Total a pagar: $9889
```

<!-- plantilla -->
```python
cuenta = int(input())
```

<!-- solucion -->
```python
cuenta = int(input())
propina = cuenta // 10
total = cuenta + propina
print(f"Propina sugerida: ${propina}")
print(f"Total a pagar: ${total}")
```

<!-- explicacion -->
`cuenta // 10` es la división entera: 8990 // 10 da 899, sin decimales. Con `cuenta * 0.1` el resultado sería un `float`, `899.0`, y además se mostraría con el punto y el cero. En la f-string, el primer `$` es un carácter más del texto y `{propina}` se reemplaza por el valor.

<!-- pasos -->
1. Lee la cuenta como entero.
2. Calcula el 10% con una división que no deje decimales.
3. Suma la propina a la cuenta y muestra las dos líneas.

<!-- ojo -->
El signo $ va pegado al número, y la propina va sin decimales.

<!-- pregunta -->
```quiz
question: La cuenta es 12345. ¿Cuál es la propina?
options:
  - "$1234.5"
  - "$1234"
  - "$1235"
answer: 1
explain: El 10% es 1234.5, y se redondea hacia abajo.
```
