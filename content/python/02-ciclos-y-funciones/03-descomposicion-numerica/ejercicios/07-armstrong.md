---
title: Números de Armstrong
difficulty: media
minutes: 12
tags:
  - dígitos
  - potencias
summary: Revisa si un número es igual a la suma de sus dígitos elevados a la cantidad de dígitos.
hints:
  - Necesitas dos recorridos. El primero cuenta los dígitos y el segundo suma las potencias.
  - text: Los dos recorridos destruyen el número. Trabaja sobre copias y guarda el original para compararlo al final.
    after: 2
tests:
  - in: '153'
    out: |
      153 es un número de Armstrong
  - in: '154'
    out: |
      154 no es un número de Armstrong
  - in: '9474'
    hidden: true
    out: |
      9474 es un número de Armstrong
  - in: '9'
    hidden: true
    out: |
      9 es un número de Armstrong
  - in: '10'
    hidden: true
    out: |
      10 no es un número de Armstrong
  - in: '370'
    hidden: true
    out: |
      370 es un número de Armstrong
---

Un número de Armstrong es igual a la suma de sus dígitos, cada uno elevado a la cantidad de dígitos del número. Por ejemplo, 153 tiene tres dígitos y `1³ + 5³ + 3³ = 1 + 125 + 27 = 153`.

Lee un entero positivo y muestra si es un número de Armstrong.

Con la entrada `153`:

```output
153 es un número de Armstrong
```

Con la entrada `154`:

```output
154 no es un número de Armstrong
```

<!-- plantilla -->
```python
n = int(input())
```

<!-- solucion -->
```python
n = int(input())

cantidad = 0
copia = n
while copia > 0:
    cantidad += 1
    copia //= 10

suma = 0
copia = n
while copia > 0:
    suma += (copia % 10) ** cantidad
    copia //= 10

if suma == n:
    print(f"{n} es un número de Armstrong")
else:
    print(f"{n} no es un número de Armstrong")
```

<!-- explicacion -->
El exponente depende de cuántos dígitos tiene el número, y eso no se sabe hasta recorrerlo entero. Por eso hay un primer ciclo solo para contar y un segundo para sumar. Cada ciclo trabaja sobre `copia`, que se reinicia con el valor de `n`; así el original queda intacto para la comparación final. Todos los números de un dígito cumplen, porque `d¹ = d`.

<!-- pasos -->
1. Cuenta cuántos dígitos tiene, usando una copia.
2. Con otra copia, saca cada dígito y elévalo a esa cantidad.
3. Suma los resultados.
4. Compara la suma con el número leído.

<!-- ojo -->
El exponente depende del número: no siempre es 3.

<!-- pregunta -->
```quiz
question: ¿Es 9 un número de Armstrong?
options:
  - Sí
  - No, porque 9³ es 729
  - No, porque tiene un solo dígito
answer: 0
explain: Tiene un dígito, así que se eleva a 1, y 9 elevado a 1 es 9.
```
