---
title: El amigo de un número
difficulty: media
minutes: 12
tags:
  - def
  - divisores
summary: Usa una función que suma divisores para encontrar el número amigo de otro, si existe.
hints:
  - suma_divisores(n) recorre los números de 1 a n - 1 y suma los que dividen a n.
  - text: Calcula b = suma_divisores(a). a tiene amigo si suma_divisores(b) vuelve a dar a, y b es distinto de a.
    after: 2
tests:
  - in: '220'
    out: |
      El amigo de 220 es 284
  - in: '12'
    out: |
      12 no tiene amigo
  - in: '284'
    hidden: true
    out: |
      El amigo de 284 es 220
  - in: '1184'
    hidden: true
    out: |
      El amigo de 1184 es 1210
  - in: '6'
    hidden: true
    out: |
      6 no tiene amigo
  - in: '1'
    hidden: true
    out: |
      1 no tiene amigo
---

Dos números distintos son **amigos** si cada uno es igual a la suma de los divisores del otro, sin contar al número mismo. El ejemplo más famoso es la pareja 220 y 284: los divisores de 220 suman 284, y los de 284 suman 220.

Escribe la función `suma_divisores(n)` y úsala para buscar el amigo de un número que leas. Si no tiene, muestra que no tiene amigo.

Con la entrada `220`:

```output
El amigo de 220 es 284
```

Con la entrada `12`:

```output
12 no tiene amigo
```

<!-- plantilla -->
```python
def suma_divisores(n):
    pass


a = int(input())
```

<!-- solucion -->
```python
def suma_divisores(n):
    suma = 0
    for d in range(1, n):
        if n % d == 0:
            suma += d
    return suma


a = int(input())
b = suma_divisores(a)
if b != a and suma_divisores(b) == a:
    print(f"El amigo de {a} es {b}")
else:
    print(f"{a} no tiene amigo")
```

<!-- explicacion -->
La suma de los divisores de `a` es el único candidato posible a amigo, así que no hace falta buscar entre todos los números: basta calcular `b` y revisar si la relación se cumple también en la otra dirección. La condición `b != a` descarta a los números perfectos, como el 6, cuyos divisores suman el mismo número. La función se llama dos veces con datos distintos, que es justo lo que la hace útil.

<!-- pasos -->
1. Escribe la función que suma los divisores de un número, sin contarlo a él.
2. Úsala con el número leído: el resultado es el candidato.
3. Úsala con el candidato y mira si vuelves al primero.
4. Revisa que no sean el mismo número.

<!-- ojo -->
No basta con que la suma dé otro número: hay que revisar también la vuelta.

<!-- pregunta -->
```quiz
question: Los divisores de 6, sin contarlo, suman 6. ¿Qué se muestra?
options:
  - El amigo de 6 es 6
  - "6 no tiene amigo"
answer: 1
explain: Los amigos tienen que ser dos números distintos.
```
