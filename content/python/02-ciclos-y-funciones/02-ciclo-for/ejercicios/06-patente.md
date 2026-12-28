---
title: ¿Patente válida?
difficulty: media
minutes: 10
tags:
  - for
  - recorrer textos
summary: Revisa el formato de una patente recorriendo sus caracteres y contando en qué posición va cada uno.
hints:
  - Recorre la patente con for c in patente y lleva un contador para saber en qué posición va cada carácter.
  - text: Una variable que parte en True y pasa a False al primer problema permite revisar todo el texto sin perder el resultado.
    after: 2
  - text: Para saber si un carácter es una letra mayúscula, pregunta si está en "ABCDEFGHIJKLMNOPQRSTUVWXYZ".
    after: 3
tests:
  - in: BCDF12
    out: |
      Patente válida
  - in: BC1234
    out: |
      Patente inválida
  - in: bcdf12
    hidden: true
    out: |
      Patente inválida
  - in: BCDF123
    hidden: true
    out: |
      Patente inválida
  - in: BCD12
    hidden: true
    out: |
      Patente inválida
  - in: ZZZZ00
    hidden: true
    out: |
      Patente válida
  - in: BCDF1A
    hidden: true
    out: |
      Patente inválida
---

En un registro de vehículos, una patente tiene seis caracteres: cuatro letras mayúsculas seguidas de dos dígitos, como `BCDF12`. Lee una patente y muestra `Patente válida` o `Patente inválida`.

Con la entrada `BC1234`:

```output
Patente inválida
```

<!-- plantilla -->
```python
patente = input()
```

<!-- solucion -->
```python
patente = input()
posicion = 0
valida = True
for c in patente:
    posicion += 1
    if posicion <= 4:
        if c not in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
            valida = False
    elif c not in "0123456789":
        valida = False
if posicion != 6:
    valida = False

if valida:
    print("Patente válida")
else:
    print("Patente inválida")
```

<!-- explicacion -->
El `for` entrega los caracteres uno por uno, pero no su posición; el contador `posicion` la lleva a mano. Las primeras cuatro posiciones tienen que ser letras y el resto, dígitos. Al terminar, el mismo contador dice cuántos caracteres tenía la patente, lo que descarta las de largo distinto de 6. La variable `valida` empieza suponiendo que todo está bien y cualquier problema la cambia a `False`.

<!-- pasos -->
1. Recorre los caracteres llevando la cuenta de la posición.
2. Los primeros cuatro tienen que ser letras mayúsculas.
3. Los que siguen tienen que ser dígitos.
4. Al terminar, revisa que hayan sido seis.

<!-- ojo -->
Puede llegar una patente más corta o más larga.

<!-- pregunta -->
```quiz
question: ¿Cuál de estas patentes es válida?
options:
  - BCDF1
  - bcdf12
  - XKPQ07
answer: 2
explain: A la primera le falta un dígito, y la segunda está en minúsculas.
```
