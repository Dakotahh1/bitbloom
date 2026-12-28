---
title: Que calcule Python
difficulty: facil
minutes: 5
tags:
  - print
  - operaciones
summary: Muestra tres operaciones con su resultado, dejando que Python haga las cuentas.
hints:
  - Los números van sin comillas. Si escribes una operación, print muestra su resultado.
  - text: 'Separa con comas los números, los signos (como texto) y la operación: print(125, "+", 38, "=", 125 + 38).'
    after: 2
tests:
  - in: ''
    out: |
      125 + 38 = 163
      12 * 15 = 180
      1000 - 456 = 544
---

Muestra estas tres líneas, pero **sin escribir los resultados tú**: en cada `print`, pon la operación y deja que Python la calcule.

```output
125 + 38 = 163
12 * 15 = 180
1000 - 456 = 544
```

<!-- plantilla -->
```python
# Los resultados los tiene que calcular Python
```

<!-- solucion -->
```python
print(125, "+", 38, "=", 125 + 38)
print(12, "*", 15, "=", 12 * 15)
print(1000, "-", 456, "=", 1000 - 456)
```

<!-- explicacion -->
Dentro de `print` se mezclan textos y números separados por comas, y cada coma se convierte en un espacio. El signo `"+"` va entre comillas porque se quiere mostrar tal cual; en cambio `125 + 38`, sin comillas, es una operación que Python calcula antes de mostrar. Si cambias uno de los números, el resultado se corrige solo.

<!-- pasos -->
1. En cada línea, separa con comas lo que es número y lo que es texto.
2. El signo de la operación y el igual van como textos, entre comillas.
3. Al final pon la operación sin comillas, para que Python la calcule.

<!-- ojo -->
Los resultados no se escriben a mano.

<!-- pregunta -->
```quiz
question: ¿Qué muestra print("2 + 3 =", 2 + 3)?
options:
  - "2 + 3 = 2 + 3"
  - "2 + 3 = 5"
  - "5 = 5"
answer: 1
explain: Lo que va entre comillas sale tal cual. Lo que va sin comillas se calcula.
```
