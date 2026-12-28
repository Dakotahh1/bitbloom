---
title: Repara la cuenta compartida
difficulty: facil
minutes: 6
tags:
  - errores
  - ZeroDivisionError
summary: Corrige un programa que divide una cuenta entre varias personas y se cae cuando no hay nadie.
hints:
  - Dentro de un if, para comparar se usa ==. Un solo = es para asignar.
  - text: Si la división se hace antes del if, se ejecuta aunque personas valga 0. Muévela a donde ya sabes que no es 0.
    after: 2
tests:
  - in: |-
      25000
      4
    out: |
      Cada uno paga $6250.00
  - in: |-
      5000
      0
    out: |
      No hay con quién dividir
  - in: |-
      10000
      3
    hidden: true
    out: |
      Cada uno paga $3333.33
  - in: |-
      999
      1
    hidden: true
    out: |
      Cada uno paga $999.00
---

El programa lee el total de una cuenta y entre cuántas personas se divide, y muestra cuánto paga cada una con dos decimales. Si son 0 personas, debe mostrar `No hay con quién dividir`. Tiene dos errores; corrígelo.

Con la entrada:

```
25000
4
```

La salida es:

```output
Cada uno paga $6250.00
```

Y con la entrada:

```
5000
0
```

La salida es:

```output
No hay con quién dividir
```

<!-- plantilla -->
```python
total = int(input())
personas = int(input())
por_persona = total / personas
if personas = 0:
    print("No hay con quién dividir")
else:
    print(f"Cada uno paga ${por_persona:.2f}")
```

<!-- solucion -->
```python
total = int(input())
personas = int(input())
if personas == 0:
    print("No hay con quién dividir")
else:
    por_persona = total / personas
    print(f"Cada uno paga ${por_persona:.2f}")
```

<!-- explicacion -->
El primer error es de sintaxis: `if personas = 0:` intenta asignar en vez de comparar. Al corregirlo aparece el segundo, un `ZeroDivisionError` con 0 personas, porque la división se hacía antes de preguntar. Revisar un caso peligroso no sirve de nada si la operación ya se ejecutó: la división tiene que ir dentro del `else`.

<!-- pasos -->
1. Prueba con 0 personas y mira qué error aparece.
2. Revisa cómo se compara dentro de la condición.
3. Fíjate en qué momento se hace la división: solo tiene sentido cuando hay alguien.

<!-- ojo -->
Uno de los errores es de orden: la línea está bien escrita, pero en mal lugar.

<!-- pregunta -->
```quiz
question: ¿Qué error da Python al dividir por cero?
options:
  - ValueError
  - ZeroDivisionError
  - SyntaxError
answer: 1
explain: El programa se detiene justo en la división, aunque más abajo se pregunte por el 0.
```
