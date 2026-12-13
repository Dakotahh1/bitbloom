---
title: Pares contra impares
difficulty: facil
minutes: 15
tags:
  - while
  - centinela
summary: Lee números hasta un 0 y compara la suma de los pares con la de los impares.
tests:
  - in: |-
      4
      7
      10
      3
      0
    out: |
      Pares: 14
      Impares: 10
      Ganan los pares
  - in: '0'
    out: |
      Pares: 0
      Impares: 0
      Empate
  - in: |-
      5
      -3
      8
      0
    hidden: true
    out: |
      Pares: 8
      Impares: 2
      Ganan los pares
  - in: |-
      2
      2
      4
      0
    hidden: true
    out: |
      Pares: 8
      Impares: 0
      Ganan los pares
---

Lee enteros, uno por línea, hasta que llegue un `0` (que no cuenta). Muestra la suma de los pares, la suma de los impares y cuál de las dos es mayor: `Ganan los pares`, `Ganan los impares` o `Empate`.

Con la entrada:

```
4
7
10
3
0
```

La salida es:

```output
Pares: 14
Impares: 10
Ganan los pares
```

<!-- plantilla -->
```python
numero = int(input())

```

<!-- solucion -->
```python
pares = 0
impares = 0
numero = int(input())
while numero != 0:
    if numero % 2 == 0:
        pares += numero
    else:
        impares += numero
    numero = int(input())

print(f"Pares: {pares}")
print(f"Impares: {impares}")
if pares > impares:
    print("Ganan los pares")
elif impares > pares:
    print("Ganan los impares")
else:
    print("Empate")
```

<!-- explicacion -->
Es el esquema de centinela con dos acumuladores. En Python, `numero % 2` da 0 o 1 también para negativos (`-3 % 2` es 1), así que la paridad funciona con cualquier entero.
