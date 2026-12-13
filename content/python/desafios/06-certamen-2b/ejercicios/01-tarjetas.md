---
title: Tarjetas válidas
difficulty: dificil
minutes: 30
tags:
  - descomposición
  - funciones
  - while
summary: Valida números con el algoritmo de Luhn y encuentra el dígito de control que corresponde.
tests:
  - in: |-
      79927398713
      79927398710
      0
    out: |
      79927398713: válido
      79927398710: inválido, debería terminar en 3
  - in: |-
      4111111111111111
      4111111111111112
      0
    out: |
      4111111111111111: válido
      4111111111111112: inválido, debería terminar en 1
  - in: |-
      18
      59
      0
    hidden: true
    out: |
      18: válido
      59: válido
  - in: |-
      1
      0
    hidden: true
    out: |
      1: inválido, debería terminar en 0
  - in: |-
      6011000990139424
      6011000990139425
      0
    hidden: true
    out: |
      6011000990139424: válido
      6011000990139425: inválido, debería terminar en 4
  - in: |-
      1234567812345678
      1234567812345670
      0
    hidden: true
    out: |
      1234567812345678: inválido, debería terminar en 0
      1234567812345670: válido
  - in: |-
      5555555555554444
      378282246310005
      0
    hidden: true
    out: |
      5555555555554444: válido
      378282246310005: válido
---

Los números de las tarjetas de crédito terminan en un dígito de control, calculado con el algoritmo de Luhn para detectar errores al copiarlos. Se recorren los dígitos de derecha a izquierda, contando desde el último:

- los que están en posición impar (el último, el antepenúltimo...) se suman tal cual;
- los que están en posición par se multiplican por 2 y, si el resultado pasa de 9, se le resta 9 antes de sumarlo.

El número es válido si la suma es múltiplo de 10. Por ejemplo, la suma de 79927398713 es 70, así que es válido.

Define:

- `suma_luhn(n)`, que devuelve la suma de Luhn de `n`;
- `es_valido(n)`, que usa `suma_luhn`;
- `digito_control(n)`, que devuelve el dígito que, agregado al final de `n`, forma un número válido.

Lee números hasta que llegue un 0. Para cada uno, muestra si es válido y, si no lo es, con qué dígito debería terminar para serlo (cambiando solo el último).

Con la entrada:

```
79927398713
79927398710
0
```

La salida es:

```output
79927398713: válido
79927398710: inválido, debería terminar en 3
```

<!-- plantilla -->
```python
def suma_luhn(n):
    pass


def es_valido(n):
    pass


def digito_control(n):
    pass


# programa principal
numero = int(input())

```

<!-- solucion -->
```python
def suma_luhn(n):
    suma = 0
    posicion = 1
    while n > 0:
        digito = n % 10
        if posicion % 2 == 0:
            digito = digito * 2
            if digito > 9:
                digito -= 9
        suma += digito
        n //= 10
        posicion += 1
    return suma


def es_valido(n):
    return suma_luhn(n) % 10 == 0


def digito_control(n):
    for d in range(10):
        if es_valido(n * 10 + d):
            return d


# programa principal
numero = int(input())
while numero != 0:
    if es_valido(numero):
        print(f"{numero}: válido")
    else:
        print(f"{numero}: inválido, debería terminar en {digito_control(numero // 10)}")
    numero = int(input())
```

<!-- explicacion -->
La descomposición numérica entrega los dígitos de derecha a izquierda, justo en el orden que pide Luhn, y un contador de posición dice cuáles se duplican. Para el dígito de control basta probar los diez posibles al final de `n`: siempre hay exactamente uno que funciona. Al número inválido se le quita su último dígito con `// 10` antes de buscar el correcto.
