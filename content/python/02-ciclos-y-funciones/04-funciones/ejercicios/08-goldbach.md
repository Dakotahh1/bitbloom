---
title: La conjetura de Goldbach
difficulty: dificil
minutes: 15
tags:
  - def
  - primos
summary: Muestra todas las formas de escribir un número par como suma de dos primos.
hints:
  - Escribe primero es_primo(n). Recuerda que el 1 no es primo y que basta probar divisores mientras d * d <= n.
  - text: Para cada primo p desde 2 hasta la mitad de n, revisa si n - p también es primo.
    after: 2
  - text: Detenerse en la mitad evita mostrar la misma suma dos veces, como 5 + 23 y 23 + 5.
    after: 3
tests:
  - in: '28'
    out: |
      28 = 5 + 23
      28 = 11 + 17
      Formas: 2
  - in: '7'
    out: |
      Debe ser un número par mayor que 2
  - in: '4'
    hidden: true
    out: |
      4 = 2 + 2
      Formas: 1
  - in: '100'
    hidden: true
    out: |
      100 = 3 + 97
      100 = 11 + 89
      100 = 17 + 83
      100 = 29 + 71
      100 = 41 + 59
      100 = 47 + 53
      Formas: 6
  - in: '2'
    hidden: true
    out: |
      Debe ser un número par mayor que 2
  - in: '10'
    hidden: true
    out: |
      10 = 3 + 7
      10 = 5 + 5
      Formas: 2
---

La conjetura de Goldbach dice que todo número par mayor que 2 se puede escribir como la suma de dos primos. Nadie la ha demostrado, pero se ha comprobado para números enormes.

Escribe la función `es_primo(n)` y úsala para mostrar todas las formas de escribir un par `n` como `p + q`, con `p` y `q` primos y `p <= q`, de menor a mayor `p`. Al final muestra cuántas formas hay. Si `n` no es par o no es mayor que 2, muestra `Debe ser un número par mayor que 2`.

Con la entrada `28`:

```output
28 = 5 + 23
28 = 11 + 17
Formas: 2
```

<!-- plantilla -->
```python
def es_primo(n):
    pass


n = int(input())
```

<!-- solucion -->
```python
def es_primo(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


n = int(input())
if n % 2 != 0 or n <= 2:
    print("Debe ser un número par mayor que 2")
else:
    formas = 0
    for p in range(2, n // 2 + 1):
        if es_primo(p) and es_primo(n - p):
            print(f"{n} = {p} + {n - p}")
            formas += 1
    print(f"Formas: {formas}")
```

<!-- explicacion -->
Con `es_primo` lista, el resto del programa se lee casi como el enunciado: para cada `p` hasta la mitad, ¿son primos `p` y `n - p`? El `range` llega hasta `n // 2` inclusive para no perder casos como `4 = 2 + 2`, donde los dos sumandos son iguales. Probar divisores solo mientras `d * d <= n` basta, porque si `n` tuviera un divisor mayor que su raíz, también tendría uno menor.

<!-- pasos -->
1. Revisa primero si el número sirve: par y mayor que 2.
2. Recorre el primer sumando desde el 2 hasta la mitad.
3. El otro sumando es lo que falta. Si los dos son primos, muestra la suma y cuéntala.
4. Al final muestra cuántas formas hubo.

<!-- ojo -->
El primer sumando nunca es mayor que el segundo, pero pueden ser iguales.

<!-- pregunta -->
```quiz
question: ¿Cuántas formas tiene el 10?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: Son 3 + 7 y 5 + 5. La suma 7 + 3 es la primera al revés.
```
