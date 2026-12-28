---
title: Frases palíndromas
difficulty: media
minutes: 10
tags:
  - cadenas
  - cortes
summary: Revisa si una frase se lee igual al derecho y al revés, ignorando espacios y mayúsculas.
hints:
  - Primero arma un texto limpio, en minúscula y sin espacios.
  - text: Un texto se lee igual al revés si es igual a texto[::-1].
    after: 2
tests:
  - in: Anita lava la tina
    out: |
      Es palíndromo
  - in: Hola mundo
    out: |
      No es palíndromo
  - in: Oso
    hidden: true
    out: |
      Es palíndromo
  - in: Ana lleva al oso la avellana
    hidden: true
    out: |
      Es palíndromo
  - in: abca
    hidden: true
    out: |
      No es palíndromo
---

Una frase palíndroma se lee igual de izquierda a derecha que de derecha a izquierda si se ignoran los espacios y las mayúsculas, como "Anita lava la tina".

Lee una línea (solo letras sin tilde y espacios) y muestra `Es palíndromo` o `No es palíndromo`.

Con la entrada `Anita lava la tina`:

```output
Es palíndromo
```

<!-- plantilla -->
```python
frase = input()

```

<!-- solucion -->
```python
frase = input()
limpia = frase.lower().replace(" ", "")

if limpia == limpia[::-1]:
    print("Es palíndromo")
else:
    print("No es palíndromo")
```

<!-- explicacion -->
Los métodos encadenados dejan el texto normalizado en una línea, y el corte `[::-1]` lo invierte. Compara con la versión en C, donde había que copiar las letras una por una y comparar los extremos con un ciclo: la idea es la misma, pero Python ya trae las piezas hechas.

<!-- pasos -->
1. Pasa todo a minúsculas.
2. Quita los espacios.
3. Compara el resultado con el mismo texto al revés.

<!-- ojo -->
Ni las mayúsculas ni los espacios importan.

<!-- pregunta -->
```quiz
question: ¿Cuál de estas frases es un palíndromo?
options:
  - Hola mundo
  - Luz roja
  - Amor a Roma
answer: 2
explain: Sin espacios ni mayúsculas queda amoraroma, que se lee igual en los dos sentidos.
```
