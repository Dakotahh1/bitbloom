---
title: Las torres de Hanói
difficulty: facil
minutes: 15
tags:
  - recurrencias
  - recursión
summary: Mueve una torre de discos con recursión y calcula cuántos movimientos necesita una torre gigante.
hints:
  - 'Para mover n discos de A a C: mueve los n − 1 de arriba de A a B (usando C de apoyo), mueve el disco n de A a C, y mueve los n − 1 de B a C (usando A de apoyo).'
  - text: La cantidad de movimientos cumple T(n) = 2T(n − 1) + 1 con T(1) = 1, y eso da T(n) = 2ⁿ − 1. Para n hasta 10^18 usa una potencia rápida módulo 10⁹ + 7.
    after: 2
tests:
  - in: |-
      3
      2
      10
      64
    out: |
      Mover disco 1 de A a C
      Mover disco 2 de A a B
      Mover disco 1 de C a B
      Mover disco 3 de A a C
      Mover disco 1 de B a A
      Mover disco 2 de B a C
      Mover disco 1 de A a C
      10 discos: 1023 movimientos
      64 discos: 582344007 movimientos
  - in: |-
      1
      1
      1
    out: |
      Mover disco 1 de A a C
      1 discos: 1 movimientos
  - in: |-
      4
      2
      1000000000000000000
      500000003
    hidden: true
    out: |
      Mover disco 1 de A a B
      Mover disco 2 de A a C
      Mover disco 1 de B a C
      Mover disco 3 de A a B
      Mover disco 1 de C a A
      Mover disco 2 de C a B
      Mover disco 1 de A a B
      Mover disco 4 de A a C
      Mover disco 1 de B a C
      Mover disco 2 de B a A
      Mover disco 1 de C a A
      Mover disco 3 de B a C
      Mover disco 1 de A a B
      Mover disco 2 de A a C
      Mover disco 1 de B a C
      1000000000000000000 discos: 719476259 movimientos
      500000003 discos: 0 movimientos
  - in: |-
      2
      1
      2
    hidden: true
    out: |
      Mover disco 1 de A a B
      Mover disco 2 de A a C
      Mover disco 1 de B a C
      2 discos: 3 movimientos
---

Hay tres postes, A, B y C. En A hay `n` discos de tamaños distintos, del más grande abajo al más chico arriba. Hay que pasarlos todos a C moviendo un disco a la vez y sin poner nunca un disco sobre uno más chico. Los discos se numeran del 1 (el más chico) al `n`.

La primera línea trae `n`, entre 1 y 6: muestra los movimientos para resolver esa torre, uno por línea. Después viene `q` y `q` valores `m` de hasta 10¹⁸: para cada uno, muestra cuántos movimientos necesita una torre de `m` discos, módulo 1 000 000 007.

Con la entrada:

```
3
2
10
64
```

La salida es:

```output
Mover disco 1 de A a C
Mover disco 2 de A a B
Mover disco 1 de C a B
Mover disco 3 de A a C
Mover disco 1 de B a A
Mover disco 2 de B a C
Mover disco 1 de A a C
10 discos: 1023 movimientos
64 discos: 582344007 movimientos
```

<!-- plantilla -->
```python
MOD = 1_000_000_007


def hanoi(n, origen, destino, apoyo):
    # Muestra los movimientos para llevar n discos de origen a destino.
    pass


n = int(input())
hanoi(n, "A", "C", "B")
q = int(input())
for _ in range(q):
    m = int(input())
```

<!-- solucion -->
```python
MOD = 1_000_000_007


def hanoi(n, origen, destino, apoyo):
    if n == 0:
        return
    hanoi(n - 1, origen, apoyo, destino)
    print(f"Mover disco {n} de {origen} a {destino}")
    hanoi(n - 1, apoyo, destino, origen)


n = int(input())
hanoi(n, "A", "C", "B")
q = int(input())
for _ in range(q):
    m = int(input())
    print(f"{m} discos: {(pow(2, m, MOD) - 1) % MOD} movimientos")
```

<!-- explicacion -->
El disco más grande solo se puede mover cuando los n − 1 de arriba están todos en el poste de apoyo. Eso da la recurrencia T(n) = 2T(n − 1) + 1: dos torres de n − 1 discos y un movimiento. No es del tipo del teorema maestro, porque el tamaño baja de a uno.

Por sustitución, si T(n − 1) = 2ⁿ⁻¹ − 1, entonces T(n) = 2(2ⁿ⁻¹ − 1) + 1 = 2ⁿ − 1. Una torre de 64 discos necesita más de 18 trillones de movimientos: a uno por segundo, cientos de miles de millones de años. Las recurrencias con dos llamadas de tamaño n − 1 son exponenciales.

<!-- pasos -->
1. Para mover n discos, primero pasa los n - 1 de arriba al poste que sobra.
2. Después mueve el más grande a su destino y muéstralo.
3. Por último, pasa los n - 1 desde el poste que sobra al destino.
4. Con 0 discos no hay nada que hacer.
5. Cada disco nuevo hace dos veces lo anterior, más un movimiento. Busca la fórmula: con m tan grande no se puede contar de a uno.

<!-- ojo -->
En cada llamada, los tres postes cambian de papel.

<!-- pregunta -->
```quiz
question: Hay que pasar 2 discos de A a C. ¿Cuál es el primer movimiento?
options:
  - Mover el disco 1 de A a B
  - Mover el disco 1 de A a C
  - Mover el disco 2 de A a C
answer: 0
explain: El disco 2 tiene que llegar a C, así que el 1 lo espera en B.
```
