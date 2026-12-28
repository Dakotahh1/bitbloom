---
title: La raíz cuadrada de Newton
difficulty: dificil
minutes: 15
tags:
  - while
  - aproximación
summary: Aproxima una raíz cuadrada con el método de Newton y se detiene cuando las aproximaciones dejan de cambiar.
hints:
  - Necesitas dos variables, la aproximación actual y la nueva, para poder medir cuánto cambió.
  - text: Con while True y un break, puedes calcular y mostrar la aproximación nueva antes de decidir si seguir.
    after: 2
  - text: 'La condición para terminar: abs(nueva - actual) < 0.000001.'
    after: 3
tests:
  - in: '9'
    out: |
      Paso 1: 5.000000
      Paso 2: 3.400000
      Paso 3: 3.023529
      Paso 4: 3.000092
      Paso 5: 3.000000
      Paso 6: 3.000000
  - in: '2'
    out: |
      Paso 1: 1.500000
      Paso 2: 1.416667
      Paso 3: 1.414216
      Paso 4: 1.414214
      Paso 5: 1.414214
  - in: '1'
    hidden: true
    out: |
      Paso 1: 1.000000
  - in: '0.25'
    hidden: true
    out: |
      Paso 1: 0.625000
      Paso 2: 0.512500
      Paso 3: 0.500152
      Paso 4: 0.500000
      Paso 5: 0.500000
  - in: '1000000'
    hidden: true
    out: |
      Paso 1: 500000.500000
      Paso 2: 250001.249999
      Paso 3: 125002.624990
      Paso 4: 62505.312411
      Paso 5: 31260.655525
      Paso 6: 15646.322309
      Paso 7: 7855.117546
      Paso 8: 3991.211544
      Paso 9: 2120.881016
      Paso 10: 1296.191593
      Paso 11: 1033.841239
      Paso 12: 1000.553871
      Paso 13: 1000.000153
      Paso 14: 1000.000000
      Paso 15: 1000.000000
---

El método de Newton aproxima la raíz cuadrada de un número `n` con una regla muy simple: si `x` es una aproximación, `(x + n / x) / 2` es una mejor.

Lee un número `n` mayor que 0, que puede tener decimales. Parte con `x = n` y aplica la regla una y otra vez, mostrando cada aproximación nueva con 6 decimales. Detente cuando una aproximación nueva se diferencie de la anterior en menos de 0.000001.

Con la entrada `9`:

```output
Paso 1: 5.000000
Paso 2: 3.400000
Paso 3: 3.023529
Paso 4: 3.000092
Paso 5: 3.000000
Paso 6: 3.000000
```

En el paso 6 la aproximación cambió tan poco que el método termina.

<!-- plantilla -->
```python
n = float(input())
x = n
```

<!-- solucion -->
```python
n = float(input())
x = n
paso = 0
while True:
    nueva = (x + n / x) / 2
    paso += 1
    print(f"Paso {paso}: {nueva:.6f}")
    if abs(nueva - x) < 0.000001:
        break
    x = nueva
```

<!-- explicacion -->
No se sabe de antemano cuántos pasos harán falta, así que el ciclo depende de lo que pasa adentro: por eso `while True` con un `break`. La aproximación nueva se calcula y se muestra antes de compararla con la anterior; si casi no cambió, se termina, y si no, pasa a ser la actual. El paso 5 ya se ve como 3.000000, pero se diferencia del paso 4 en casi una diezmilésima, más que el límite, así que hace falta un paso más. En el paso 6 el cambio es de apenas unas milmillonésimas, y ahí el método termina.

<!-- pasos -->
1. Calcula la aproximación nueva a partir de la que tienes.
2. Cuenta el paso y muéstrala con 6 decimales.
3. Si casi no cambió respecto de la anterior, termina.
4. Si cambió, la nueva pasa a ser la actual y repites.

<!-- ojo -->
Compara la nueva con la anterior antes de reemplazarla. La diferencia se mira sin signo.

<!-- pregunta -->
```quiz
question: n es 4 y partes con x en 4. ¿Cuál es la primera aproximación?
options:
  - "2"
  - "2.5"
  - "4"
answer: 1
explain: La regla da (4 + 4 / 4) / 2, que es 5 / 2.
```
