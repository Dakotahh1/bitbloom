---
title: Primos gemelos
difficulty: media
minutes: 12
tags:
  - funciones
  - divisores
summary: Escribe una función es_primo y úsala para encontrar las parejas de primos gemelos hasta n.
hints:
  - es_primo(n) devuelve False si n es menor que 2, y también apenas encuentra un divisor entre 2 y la raíz de n.
  - text: En el programa principal, recorre p desde 2 hasta n - 2 y revisa si p y p + 2 son primos.
    after: 2
tests:
  - in: '50'
    out: |
      3 5
      5 7
      11 13
      17 19
      29 31
      41 43
      Parejas: 6
  - in: '4'
    out: |
      Parejas: 0
  - in: '5'
    hidden: true
    out: |
      3 5
      Parejas: 1
  - in: '150'
    hidden: true
    out: |
      3 5
      5 7
      11 13
      17 19
      29 31
      41 43
      59 61
      71 73
      101 103
      107 109
      137 139
      Parejas: 11
---

Dos números primos son **gemelos** si su diferencia es 2, como 11 y 13 o 17 y 19.

Define la función `es_primo(n)`, que devuelve `True` si `n` es primo y `False` si no. Úsala para mostrar todas las parejas de primos gemelos en las que ambos números son menores o iguales que `n`, una pareja por línea, y al final cuántas parejas hay.

Con la entrada `50`:

```output
3 5
5 7
11 13
17 19
29 31
41 43
Parejas: 6
```

<!-- plantilla -->
```python
def es_primo(n):
    pass


# programa principal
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


# programa principal
n = int(input())
parejas = 0
for p in range(2, n - 1):
    if es_primo(p) and es_primo(p + 2):
        print(p, p + 2)
        parejas += 1
print(f"Parejas: {parejas}")
```

<!-- explicacion -->
Con `es_primo` separada, el programa principal se lee casi como el enunciado: "si p es primo y p + 2 es primo, son gemelos". El `return False` dentro del ciclo termina la función apenas aparece un divisor; si el ciclo termina sin encontrar ninguno, el número es primo.

<!-- pasos -->
1. Escribe la función: busca un divisor desde el 2 y, si aparece alguno, responde que no es primo.
2. Recorre los números desde el 2, mirando cada uno y el que está dos más adelante.
3. Si los dos son primos, muestra la pareja y cuéntala.
4. Al final muestra la cantidad.

<!-- ojo -->
Los dos números de la pareja tienen que ser menores o iguales que el leído.
