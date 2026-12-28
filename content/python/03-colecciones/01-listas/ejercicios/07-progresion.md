---
title: ¿Progresión aritmética?
difficulty: media
minutes: 12
tags:
  - listas
  - diferencias
summary: Calcula las diferencias entre términos seguidos y decide si una lista es una progresión aritmética.
hints:
  - La diferencia entre los términos i e i + 1 es lista[i + 1] - lista[i]. Hay una diferencia menos que términos.
  - text: Guarda las diferencias en otra lista. Es progresión aritmética si todas son iguales a la primera.
    after: 2
tests:
  - in: |-
      4
      2
      5
      8
      11
    out: |
      Progresión aritmética de diferencia 3
      Siguiente término: 14
  - in: |-
      4
      1
      2
      4
      8
    out: |
      No es una progresión aritmética
      Diferencias: [1, 2, 4]
  - in: |-
      2
      10
      7
    hidden: true
    out: |
      Progresión aritmética de diferencia -3
      Siguiente término: 4
  - in: |-
      3
      5
      5
      5
    hidden: true
    out: |
      Progresión aritmética de diferencia 0
      Siguiente término: 5
  - in: |-
      4
      1
      3
      5
      8
    hidden: true
    out: |
      No es una progresión aritmética
      Diferencias: [2, 2, 3]
---

En una progresión aritmética, cada término se obtiene sumando siempre la misma diferencia al anterior, como en 2, 5, 8, 11. Lee `n` (al menos 2) y después `n` enteros, uno por línea.

Si forman una progresión aritmética, muestra su diferencia y el término que seguiría. Si no, muestra la lista de diferencias entre términos seguidos.

Con la entrada:

```
4
2
5
8
11
```

La salida es:

```output
Progresión aritmética de diferencia 3
Siguiente término: 14
```

Con la entrada:

```
4
1
2
4
8
```

La salida es:

```output
No es una progresión aritmética
Diferencias: [1, 2, 4]
```

<!-- plantilla -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))
```

<!-- solucion -->
```python
n = int(input())
lista = []
for i in range(n):
    lista.append(int(input()))

diferencias = []
for i in range(n - 1):
    diferencias.append(lista[i + 1] - lista[i])

es_progresion = True
for d in diferencias:
    if d != diferencias[0]:
        es_progresion = False

if es_progresion:
    print(f"Progresión aritmética de diferencia {diferencias[0]}")
    print(f"Siguiente término: {lista[-1] + diferencias[0]}")
else:
    print("No es una progresión aritmética")
    print(f"Diferencias: {diferencias}")
```

<!-- explicacion -->
El ciclo de las diferencias llega hasta `n - 2`, porque cada vuelta usa el elemento siguiente: con `range(n)`, la última vuelta pediría `lista[n]` y daría `IndexError`. Comparar todas las diferencias con la primera basta para saber si son iguales entre sí. El término siguiente es el último, `lista[-1]`, más la diferencia.

<!-- pasos -->
1. Arma una lista con lo que hay entre cada número y el anterior.
2. Revisa si todas esas diferencias son iguales a la primera.
3. Si lo son, el término que sigue es el último más la diferencia.
4. Si no, muestra la lista de diferencias.

<!-- ojo -->
La diferencia puede ser negativa o cero.

<!-- pregunta -->
```quiz
question: Los números son 9, 6 y 3. ¿Qué término seguiría?
options:
  - "6"
  - "0"
  - "Ninguno: no es una progresión"
answer: 1
explain: La diferencia es -3, y 3 - 3 da 0.
```
